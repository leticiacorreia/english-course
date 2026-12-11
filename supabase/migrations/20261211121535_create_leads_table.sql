/*
# Create leads table for course signups

1. New Tables
- `leads` — interested students who submit the landing page form
  - `id` (uuid, primary key)
  - `name` (text, not null) — student name
  - `email` (text, not null) — contact email
  - `whatsapp` (text, not null) — phone with country code
  - `plan` (text, not null) — plan of interest: mensal | trimestral | anual
  - `level` (text, nullable) — self-reported English level
  - `created_at` (timestamp)

2. Security
- Enable RLS on `leads`.
- Grant INSERT to `anon` + `authenticated` (public landing page form, no sign-in).
- Allow anon + authenticated INSERT only — leads are write-only for the public;
  nobody can read other visitors' submissions through the Data API.
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  plan text NOT NULL CHECK (plan IN ('mensal', 'trimestral', 'anual')),
  level text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, whatsapp, plan, level) ON leads TO anon, authenticated;

DROP POLICY IF EXISTS "anyone_can_submit_lead" ON leads;
CREATE POLICY "anyone_can_submit_lead"
ON leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);
