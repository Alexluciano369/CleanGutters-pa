/*
# Add app settings table for lead notification email

1. New Tables
- `app_settings`
  - `key` (text, primary key): setting name, e.g. "lead_notify_email"
  - `value` (text, not null): setting value, e.g. the notification email address
  - `updated_at` (timestamptz, not null, default now())
2. Security
- RLS enabled on `app_settings`.
- No anon/authenticated policies: the table is intentionally private and readable only by server-side code (edge function with service role).
- Grant SELECT, UPDATE to service_role only.
3. Data
- Seeds "lead_notify_email" = "cleangutters2008@gmail.com" so all future lead notification emails go to that address.
*/

CREATE TABLE IF NOT EXISTS app_settings (
  key text PRIMARY KEY,
  value text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE app_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT, UPDATE ON app_settings TO service_role;

INSERT INTO app_settings (key, value)
VALUES ('lead_notify_email', 'cleangutters2008@gmail.com')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();
