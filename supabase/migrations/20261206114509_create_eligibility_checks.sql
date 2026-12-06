/*
# Create eligibility_checks table (single-tenant, no auth)

1. Plain-English explanation
SaralSetu lets citizens check which government schemes they qualify for. Each time a citizen
runs an eligibility check, we save an anonymous record of the profile and the top matching
scheme so the app can show recent activity. There is no sign-in, so rows are shared and anonymous.

2. New Tables
- `eligibility_checks`
  - `id` (uuid, primary key)
  - `profile` (jsonb, not null) — the citizen profile submitted (age, gender, state, category, income, occupation)
  - `top_scheme` (text, not null) — name of the top matching scheme
  - `source` (text, not null, default 'fallback') — 'groq' if the AI engine produced it, 'fallback' for the built-in engine
  - `created_at` (timestamp)

3. Security
- Enable RLS on `eligibility_checks`.
- Grant SELECT + INSERT to `anon` and `authenticated` (no-auth app; data is intentionally public and anonymous).
- Policies allow anon/authenticated SELECT and INSERT only (no update/delete needed).

4. Notes
- No user_id: single-tenant, anonymous civic tool. Do not add auth-scoped policies later without a migration.
*/

CREATE TABLE IF NOT EXISTS eligibility_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile jsonb NOT NULL,
  top_scheme text NOT NULL,
  source text NOT NULL DEFAULT 'fallback',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE eligibility_checks ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON eligibility_checks TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_eligibility_checks" ON eligibility_checks;
CREATE POLICY "anon_select_eligibility_checks" ON eligibility_checks
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_eligibility_checks" ON eligibility_checks;
CREATE POLICY "anon_insert_eligibility_checks" ON eligibility_checks
FOR INSERT TO anon, authenticated WITH CHECK (true);
