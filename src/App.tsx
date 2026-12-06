import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BadgeCheck, Bot, Building2, Check, Copy, FileText, GraduationCap, Landmark, Loader2, Mic,
  MicOff, RotateCcw, ShieldCheck, Sparkles, Wallet, Wheat, Briefcase, Award,
} from 'lucide-react';
import { findOpportunities } from '@/services/pollinations';
import { useVoiceToText } from '@/hooks/useVoiceToText';
import { INCOME_BRACKETS, t } from '@/i18n';
import { supabase } from '@/lib/supabase';
import type { CheckRecord, CitizenProfile, DisplayOpportunity, Language, Persona } from '@/types';

type FilterTab = 'all' | 'Government' | 'Private CSR';

const PERSONAS: Persona[] = [
  {
    id: 'pune-student',
    labelKey: 'personaStudent',
    icon: 'graduation',
    profile: { age: 19, gender: 'male', state: 'Maharashtra', category: 'general', income: 300000, occupation: 'engineering-student' },
  },
  {
    id: 'mh-farmer',
    labelKey: 'personaFarmer',
    icon: 'wheat',
    profile: { age: 42, gender: 'male', state: 'Maharashtra', category: 'obc', income: 100000, occupation: 'farmer' },
  },
  {
    id: 'woman-entrepreneur',
    labelKey: 'personaEntrepreneur',
    icon: 'briefcase',
    profile: { age: 34, gender: 'female', state: 'Maharashtra', category: 'general', income: 300000, occupation: 'small-business' },
  },
];

const LANGUAGES: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिंदी' },
  { id: 'mr', label: 'मराठी' },
];

const STATES = [
  'Maharashtra', 'Delhi', 'Karnataka', 'Uttar Pradesh', 'Gujarat', 'Rajasthan',
  'Tamil Nadu', 'Telangana', 'West Bengal', 'Madhya Pradesh', 'Bihar', 'Kerala',
];

const PERSONA_ICONS = { graduation: GraduationCap, wheat: Wheat, briefcase: Briefcase };

const DEFAULT_PROFILE: CitizenProfile = {
  age: 28,
  gender: 'male',
  state: 'Maharashtra',
  category: 'general',
  income: 300000,
  occupation: 'engineering-student',
  specificNeed: '',
};

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [profile, setProfile] = useState<CitizenProfile>(DEFAULT_PROFILE);
  const [opportunities, setOpportunities] = useState<DisplayOpportunity[] | null>(null);
  const [source, setSource] = useState<'live' | 'fallback'>('fallback');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterTab>('all');
  const [checkedDocs, setCheckedDocs] = useState<Record<string, Set<string>>>({});
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [recent, setRecent] = useState<CheckRecord[]>([]);
  const [activePersona, setActivePersona] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const voice = useVoiceToText(lang);

  useEffect(() => {
    (async () => {
      const { data } = await supabase
        .from('eligibility_checks')
        .select('id, profile, top_scheme, source, created_at')
        .order('created_at', { ascending: false })
        .limit(5);
      if (data) setRecent(data as CheckRecord[]);
    })();
  }, []);

  const applyPersona = (persona: Persona) => {
    setProfile((p) => ({ ...p, ...persona.profile }));
    setActivePersona(persona.id);
  };

  const update = <K extends keyof CitizenProfile>(key: K, value: CitizenProfile[K]) => {
    setProfile((p) => ({ ...p, [key]: value }));
    setActivePersona(null);
  };

  const runEngine = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await findOpportunities(profile, lang);
      setOpportunities(result.opportunities);
      setSource(result.source);
      setFilter('all');
      setCheckedDocs({});
      const top = result.opportunities[0]?.name ?? '—';
      const { error: insErr } = await supabase
        .from('eligibility_checks')
        .insert({ profile, top_scheme: top, source: result.source });
      if (!insErr) {
        setRecent((r) => [
          { id: crypto.randomUUID(), profile, top_scheme: top, source: result.source, created_at: new Date().toISOString() },
          ...r.slice(0, 4),
        ]);
      }
      setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch {
      setError(t('errorGeneric', lang));
    } finally {
      setLoading(false);
    }
  }, [profile, lang]);

  const toggleDoc = (name: string, doc: string) => {
    setCheckedDocs((prev) => {
      const set = new Set(prev[name] ?? []);
      if (set.has(doc)) set.delete(doc);
      else set.add(doc);
      return { ...prev, [name]: set };
    });
  };

  const readiness = (o: DisplayOpportunity) => {
    const done = checkedDocs[o.name]?.size ?? 0;
    return { done, total: o.requiredDocuments.length, pct: Math.round((done / Math.max(1, o.requiredDocuments.length)) * 100) };
  };

  const copyPlan = async (o: DisplayOpportunity) => {
    const r = readiness(o);
    const docs = o.requiredDocuments.map((d) => `  [${checkedDocs[o.name]?.has(d) ? 'x' : ' '}] ${d}`).join('\n');
    const steps = o.howToApply.map((s, i) => `  ${i + 1}. ${s}`).join('\n');
    const text = [
      `SARALSETU ACTION PLAN`,
      `Opportunity: ${o.name}`,
      `Type: ${o.type} | Provider: ${o.provider}`,
      `Match: ${o.matchScore}`,
      ``,
      `WHY YOU QUALIFY:`,
      o.whyYouQualify,
      ``,
      `BENEFIT: ${o.benefitAmount}`,
      ``,
      `DOCUMENT CHECKLIST (${r.done}/${r.total} ready):`,
      docs,
      ``,
      `HOW TO APPLY:`,
      steps,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedName(o.name);
      setTimeout(() => setCopiedName(null), 2000);
    } catch {
      setError(t('errorGeneric', lang));
    }
  };

  const onVoiceClick = () => (voice.isListening ? voice.stop() : voice.start());

  const shown = opportunities?.filter((o) => filter === 'all' || o.type === filter) ?? [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-emerald-400/30">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 h-[420px] w-[720px] max-w-full rounded-full bg-emerald-500/10 blur-[140px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[380px] w-[520px] rounded-full bg-amber-500/10 blur-[140px]" />
      </div>

      <Navbar lang={lang} setLang={setLang} source={source} hasRun={opportunities !== null} />

      <main className="relative mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        {/* Hero */}
        <section className="pt-14 pb-10 text-center sm:pt-20">
          <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-xs font-medium tracking-wide text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            {t('poweredBy', lang)}
          </div>
          <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-[1.15] tracking-tight sm:text-6xl">
            {t('heroTitle1', lang)}{' '}
            <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-amber-300 bg-clip-text text-transparent">
              {t('heroTitle2', lang)}
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">{t('heroSub', lang)}</p>

          <div className="mt-10">
            <p className="mb-4 text-sm font-medium text-slate-400">{t('choosePersona', lang)}</p>
            <div className="flex flex-wrap justify-center gap-3">
              {PERSONAS.map((p) => {
                const Icon = PERSONA_ICONS[p.icon];
                const active = activePersona === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => applyPersona(p)}
                    className={`group inline-flex items-center gap-2.5 rounded-xl border px-5 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 ${
                      active
                        ? 'border-emerald-400/60 bg-emerald-400/15 text-emerald-300 shadow-lg shadow-emerald-500/10'
                        : 'border-slate-700/70 bg-slate-900/60 text-slate-300 hover:border-emerald-400/40 hover:text-emerald-300'
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${active ? 'text-emerald-300' : 'text-emerald-400/70 group-hover:text-emerald-300'}`} />
                    {t(p.labelKey, lang)}
                    {active && <Check className="h-4 w-4" />}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Profile form */}
        <section className="rounded-3xl border border-slate-700/50 bg-slate-900/50 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              {t('citizenProfile', lang)}
            </h2>
            <button
              onClick={() => { setProfile(DEFAULT_PROFILE); setOpportunities(null); setActivePersona(null); voice.clear(); }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-400 transition hover:border-slate-500 hover:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" /> {t('reset', lang)}
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <Field label={t('age', lang)}>
              <input
                type="number" min={1} max={120} value={profile.age}
                onChange={(e) => update('age', Math.max(1, Math.min(120, Number(e.target.value) || 1)))}
                className={inputCls}
              />
            </Field>
            <Field label={t('gender', lang)}>
              <select value={profile.gender} onChange={(e) => update('gender', e.target.value as CitizenProfile['gender'])} className={inputCls}>
                {(['male', 'female', 'other'] as const).map((g) => <option key={g} value={g}>{t(g, lang)}</option>)}
              </select>
            </Field>
            <Field label={t('state', lang)}>
              <select value={profile.state} onChange={(e) => update('state', e.target.value)} className={inputCls}>
                {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </Field>
            <Field label={t('category', lang)}>
              <select value={profile.category} onChange={(e) => update('category', e.target.value as CitizenProfile['category'])} className={inputCls}>
                {(['general', 'obc', 'sc', 'st', 'ews'] as const).map((c) => <option key={c} value={c}>{t(c, lang)}</option>)}
              </select>
            </Field>
            <Field label={t('occupation', lang)}>
              <select value={profile.occupation} onChange={(e) => update('occupation', e.target.value as CitizenProfile['occupation'])} className={inputCls}>
                {(['engineering-student', 'twelfth-pass', 'farmer', 'small-business', 'salaried', 'unemployed', 'senior'] as const).map((o) => (
                  <option key={o} value={o}>{t(o, lang)}</option>
                ))}
              </select>
            </Field>
            <Field label={t('income', lang)}>
              <select
                value={profile.income}
                onChange={(e) => update('income', Number(e.target.value))}
                className={inputCls}
              >
                {INCOME_BRACKETS.map((b) => (
                  <option key={b.id} value={b.value}>{t(b.labelKey, lang)}</option>
                ))}
              </select>
            </Field>
          </div>

          {/* Specific need + voice */}
          <div className="mt-6">
            <Field label={t('specificNeed', lang)}>
              <textarea
                rows={3}
                value={profile.specificNeed}
                onChange={(e) => update('specificNeed', e.target.value)}
                placeholder={t('specificNeedPlaceholder', lang)}
                className={`${inputCls} resize-none`}
              />
            </Field>
            <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-slate-700/50 bg-slate-950/40 p-4 sm:flex-row sm:items-center">
              <button
                onClick={onVoiceClick}
                disabled={!voice.supported}
                title={voice.supported ? t('speakNeed', lang) : t('voiceUnsupported', lang)}
                className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                  voice.isListening
                    ? 'animate-pulse bg-rose-500 text-white shadow-lg shadow-rose-500/30'
                    : voice.supported
                      ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
                      : 'cursor-not-allowed bg-slate-800 text-slate-500'
                }`}
              >
                {voice.isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                {voice.isListening ? t('listening', lang) : t('speakNeed', lang)}
              </button>
              {voice.isListening && (
                <span className="flex h-5 items-center gap-1">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-rose-400" style={{ animationDelay: `${i * 0.12}s` }} />
                  ))}
                </span>
              )}
              {!voice.isListening && !voice.supported && (
                <p className="text-sm text-slate-500">{t('voiceUnsupported', lang)}</p>
              )}
            </div>
            {voice.transcript && (
              <p className="mt-2 rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-sm text-emerald-200">
                “{voice.transcript}”
                <button
                  onClick={() => update('specificNeed', `${profile.specificNeed ? profile.specificNeed + ' ' : ''}${voice.transcript}`.trim())}
                  className="ml-2 text-xs font-semibold text-emerald-400 underline underline-offset-2 hover:text-emerald-300"
                >
                  + {t('specificNeed', lang).split(' ')[0]}
                </button>
              </p>
            )}
          </div>

          <button
            onClick={runEngine}
            disabled={loading}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 px-6 py-4 text-base font-bold text-slate-950 shadow-xl shadow-emerald-500/20 transition-all hover:bg-emerald-300 hover:shadow-emerald-400/30 disabled:cursor-wait disabled:opacity-70"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Bot className="h-5 w-5" />}
            {loading ? t('analyzing', lang) : t('analyze', lang)}
          </button>
          {error && <p className="mt-3 text-center text-sm text-rose-400">{error}</p>}
        </section>

        {/* Results */}
        <section ref={resultsRef} className="mt-14 scroll-mt-24">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold">{t('topMatches', lang)}</h2>
            {opportunities && (
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
                source === 'live' ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
              }`}>
                <Bot className="h-3.5 w-3.5" />
                {source === 'live' ? t('aiLive', lang) : t('aiOffline', lang)}
              </span>
            )}
          </div>

          {/* Filter tabs */}
          {opportunities && (
            <div className="mb-6 flex flex-wrap gap-2">
              {(['all', 'Government', 'Private CSR'] as const).map((f) => {
                const active = filter === f;
                const count = opportunities.filter((o) => f === 'all' || o.type === f).length;
                const label = f === 'all' ? t('filterAll', lang) : f === 'Government' ? `🏛️ ${t('filterGovt', lang)}` : `🏢 ${t('filterPrivate', lang)}`;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    disabled={count === 0 && f !== 'all'}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                      active
                        ? f === 'Private CSR'
                          ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                          : 'border-emerald-400/60 bg-emerald-400/15 text-emerald-300'
                        : 'border-slate-700/70 bg-slate-900/50 text-slate-400 hover:border-slate-500 hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-40'
                    }`}
                  >
                    {label}
                    <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${active ? 'bg-slate-950/40 text-slate-100' : 'bg-slate-800 text-slate-400'}`}>{count}</span>
                  </button>
                );
              })}
            </div>
          )}

          {!opportunities && !loading && (
            <p className="rounded-2xl border border-dashed border-slate-700/60 p-10 text-center text-slate-500">{t('noResults', lang)}</p>
          )}
          {loading && (
            <div className="grid gap-5 lg:grid-cols-2">
              {[0, 1, 2, 3].map((i) => <div key={i} className="h-80 animate-pulse rounded-3xl border border-slate-700/50 bg-slate-900/40" />)}
            </div>
          )}

          {opportunities && !loading && shown.length === 0 && (
            <p className="rounded-2xl border border-dashed border-slate-700/60 p-10 text-center text-slate-500">{t('noFilterResults', lang)}</p>
          )}

          {opportunities && !loading && shown.length > 0 && (
            <div className="grid gap-5 lg:grid-cols-2">
              {shown.map((o, idx) => <OpportunityCard
                key={`${o.name}-${idx}`}
                o={o}
                lang={lang}
                readiness={readiness(o)}
                checked={checkedDocs[o.name] ?? new Set()}
                onToggle={(doc) => toggleDoc(o.name, doc)}
                onCopy={() => copyPlan(o)}
                copied={copiedName === o.name}
              />)}
            </div>
          )}
        </section>

        {recent.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-400">
              <BadgeCheck className="h-4 w-4 text-emerald-400" /> {t('recentChecks', lang)}
            </h2>
            <div className="flex flex-wrap gap-2">
              {recent.map((r) => (
                <span key={r.id} className="rounded-full border border-slate-700/60 bg-slate-900/50 px-3.5 py-1.5 text-xs text-slate-400">
                  {r.top_scheme} · <span className={r.source === 'live' ? 'text-emerald-300' : 'text-amber-300'}>{r.source}</span>
                </span>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="relative border-t border-slate-800/60 py-8 text-center text-xs text-slate-500">
        SaralSetu · {t('brandTagline', lang)} · {t('poweredBy', lang)}
      </footer>
    </div>
  );
}

const inputCls =
  'w-full rounded-xl border border-slate-700/70 bg-slate-950/60 px-4 py-2.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-emerald-400/60 focus:ring-2 focus:ring-emerald-400/20';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-slate-400">{label}</span>
      {children}
    </label>
  );
}

const TYPE_STYLES = {
  Government: {
    chip: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    ring: 'hover:border-emerald-400/30',
    iconBg: 'bg-emerald-400/10 text-emerald-300',
    benefit: 'border-emerald-400/15 bg-emerald-400/5',
    benefitText: 'text-emerald-300',
    bar: 'from-emerald-500 to-teal-400',
  },
  'Private CSR': {
    chip: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    ring: 'hover:border-amber-400/30',
    iconBg: 'bg-amber-400/10 text-amber-300',
    benefit: 'border-amber-400/15 bg-amber-400/5',
    benefitText: 'text-amber-300',
    bar: 'from-amber-500 to-violet-400',
  },
} as const;

function OpportunityCard({
  o, lang, readiness, checked, onToggle, onCopy, copied,
}: {
  o: DisplayOpportunity;
  lang: Language;
  readiness: { done: number; total: number; pct: number };
  checked: Set<string>;
  onToggle: (doc: string) => void;
  onCopy: () => void;
  copied: boolean;
}) {
  const style = TYPE_STYLES[o.type];
  const scoreNum = parseInt(o.matchScore, 10) || 0;
  return (
    <article className={`flex flex-col rounded-3xl border border-slate-700/50 bg-slate-900/50 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl transition ${style.ring}`}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex flex-col gap-2">
          <span className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${style.chip}`}>
            <Award className="h-3 w-3" />
            {o.type === 'Government' ? t('typeGovt', lang) : t('typePrivate', lang)}
          </span>
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBg}`}>
            {o.type === 'Government' ? <Landmark className="h-5 w-5" /> : <Building2 className="h-5 w-5" />}
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          <svg className="h-14 w-14 -rotate-90" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="3" className="text-slate-700/60" />
            <circle
              cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
              className={o.type === 'Government' ? 'text-emerald-400' : 'text-amber-400'}
              strokeDasharray={`${(scoreNum / 100) * 97.4} 97.4`}
            />
          </svg>
          <span className={`absolute text-[10px] font-bold ${o.type === 'Government' ? 'text-emerald-300' : 'text-amber-300'}`}>{scoreNum}%</span>
        </div>
      </div>

      <h3 className="text-base font-semibold leading-snug text-slate-50">{o.name}</h3>
      <p className="mt-1.5 flex items-start gap-1.5 text-xs text-slate-400">
        <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500" /> {o.provider}
      </p>
      <p className="mt-2 text-xs font-semibold text-slate-300">{o.matchScore}</p>

      <div className={`mt-4 rounded-xl border p-3 ${style.benefit}`}>
        <p className={`flex items-center gap-1.5 text-xs font-medium ${style.benefitText}`}>
          <Wallet className="h-3.5 w-3.5" /> {t('benefit', lang)}
        </p>
        <p className="mt-1 text-sm font-semibold text-slate-100">{o.benefitAmount}</p>
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t('whyQualify', lang)}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{o.whyYouQualify}</p>
      </div>

      {/* Readiness tracker */}
      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <FileText className="h-3.5 w-3.5" /> {t('requiredDocs', lang)}
          </p>
          <span className={`text-xs font-bold ${readiness.pct === 100 ? 'text-emerald-300' : 'text-slate-300'}`}>
            {readiness.done}/{readiness.total} · {readiness.pct}% {t('readyLabel', lang)}
          </span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-700/60">
          <div
            className={`h-full rounded-full bg-gradient-to-r transition-all duration-500 ${style.bar}`}
            style={{ width: `${readiness.pct}%` }}
          />
        </div>
        <ul className="mt-3 space-y-1.5">
          {o.requiredDocuments.map((doc) => {
            const done = checked.has(doc);
            return (
              <li key={doc}>
                <button
                  onClick={() => onToggle(doc)}
                  className={`flex w-full items-center gap-2.5 rounded-lg border px-3 py-2 text-left text-xs transition ${
                    done
                      ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200'
                      : 'border-slate-700/60 bg-slate-950/30 text-slate-300 hover:border-emerald-400/30'
                  }`}
                >
                  <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${done ? 'border-emerald-400 bg-emerald-400' : 'border-slate-600'}`}>
                    {done && <Check className="h-3 w-3 text-slate-950" strokeWidth={3.5} />}
                  </span>
                  <span className={done ? 'line-through opacity-80' : ''}>{doc}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{t('howToApply', lang)}</p>
        <ol className="mt-1.5 space-y-1.5">
          {o.howToApply.map((step, i) => (
            <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-300">
              <span className={`shrink-0 font-bold ${o.type === 'Government' ? 'text-emerald-400' : 'text-amber-400'}`}>{i + 1}.</span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <button
        onClick={onCopy}
        className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
          copied
            ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-300'
            : 'border-slate-600 bg-slate-800/60 text-slate-200 hover:border-emerald-400/40 hover:text-emerald-300'
        }`}
      >
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        {copied ? t('copied', lang) : t('copyPlan', lang)}
      </button>
    </article>
  );
}

function Navbar({
  lang, setLang, source, hasRun,
}: {
  lang: Language;
  setLang: (l: Language) => void;
  source: 'live' | 'fallback';
  hasRun: boolean;
}) {
  const online = !hasRun || source === 'live';
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/25">
            <Landmark className="h-5 w-5" />
          </div>
          <div>
            <p className="text-base font-bold leading-tight tracking-tight">
              Saral<span className="text-emerald-400">Setu</span>
            </p>
            <p className="hidden max-w-[280px] truncate text-[10px] text-slate-500 sm:block">{t('brandTagline', lang)}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium ${
              online ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300' : 'border-amber-400/30 bg-amber-400/10 text-amber-300'
            }`}
            title={online ? 'Pollinations cloud AI reachable' : 'Using the built-in offline engine'}
          >
            <span className="relative flex h-2 w-2">
              <span className={`absolute inline-flex h-full w-full rounded-full opacity-60 ${online ? 'animate-ping bg-emerald-400' : 'bg-amber-400'}`} />
              <span className={`relative inline-flex h-2 w-2 rounded-full ${online ? 'bg-emerald-400' : 'bg-amber-400'}`} />
            </span>
            <span className="hidden md:inline">{online ? t('aiOnline', lang) : t('aiOffline', lang)}</span>
            <span className="md:hidden">{online ? 'AI' : 'OFF'}</span>
          </span>

          <div className="flex overflow-hidden rounded-lg border border-slate-700/70">
            {LANGUAGES.map((l) => (
              <button
                key={l.id}
                onClick={() => setLang(l.id)}
                className={`px-2.5 py-1.5 text-xs font-medium transition ${
                  lang === l.id ? 'bg-emerald-400 text-slate-950' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
