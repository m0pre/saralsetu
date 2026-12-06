import { buildOpportunityPrompt, matchOpportunities } from '@/data/schemes';
import type { CitizenProfile, DisplayOpportunity, Language, OpportunityType } from '@/types';

const POLLINATIONS_ENDPOINT = 'https://text.pollinations.ai/';
const TIMEOUT_MS = 25000;

function isValidType(v: unknown): v is OpportunityType {
  return v === 'Government' || v === 'Private CSR';
}

function coerceOpportunity(raw: unknown): DisplayOpportunity | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const o = raw as Record<string, unknown>;
  if (typeof o.name !== 'string' || typeof o.provider !== 'string') return null;
  const docs = Array.isArray(o.requiredDocuments) ? o.requiredDocuments.filter((d): d is string => typeof d === 'string') : [];
  const steps = Array.isArray(o.howToApply) ? o.howToApply.filter((s): s is string => typeof s === 'string') : [];
  if (docs.length === 0 || steps.length === 0) return null;
  return {
    name: o.name,
    type: isValidType(o.type) ? o.type : 'Government',
    provider: o.provider,
    matchScore: typeof o.matchScore === 'string' ? o.matchScore : `${Number(o.matchScore) || 80}% Match`,
    whyYouQualify: typeof o.whyYouQualify === 'string' ? o.whyYouQualify : '',
    benefitAmount: typeof o.benefitAmount === 'string' ? o.benefitAmount : '',
    requiredDocuments: docs,
    howToApply: steps,
  };
}

function extractOpportunities(raw: string): DisplayOpportunity[] {
  const cleaned = raw.replace(/```json|```/g, '').trim();
  let candidate: unknown = null;
  const start = cleaned.indexOf('[');
  const end = cleaned.lastIndexOf(']');
  if (start !== -1 && end > start) {
    try {
      candidate = JSON.parse(cleaned.slice(start, end + 1));
    } catch {
      /* try wrapped object below */
    }
  }
  if (!candidate) {
    try {
      const obj = JSON.parse(cleaned);
      candidate = Array.isArray(obj?.opportunities) ? obj.opportunities : null;
    } catch {
      return [];
    }
  }
  if (!Array.isArray(candidate)) return [];
  return candidate.map(coerceOpportunity).filter((o): o is DisplayOpportunity => o !== null);
}

export type EngineSource = 'live' | 'fallback';

export interface EngineResult {
  opportunities: DisplayOpportunity[];
  source: EngineSource;
}

export async function findOpportunities(profile: CitizenProfile, lang: Language): Promise<EngineResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(POLLINATIONS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'user', content: buildOpportunityPrompt(profile, lang) }],
        model: 'openai',
        jsonMode: true,
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const text = await res.text();
      const parsed = extractOpportunities(text);
      if (parsed.length > 0) return { opportunities: parsed.slice(0, 4), source: 'live' };
    }
  } catch {
    clearTimeout(timer);
  }
  return { opportunities: matchOpportunities(profile, lang, 4), source: 'fallback' };
}
