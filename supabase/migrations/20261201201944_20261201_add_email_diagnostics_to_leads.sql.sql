/*
# Add email delivery diagnostics to leads

1. Modified Tables
- `leads`
  - `email_error` (text, nullable): stores the reason the notification email was rejected or failed, so missed leads can be diagnosed after the fact.
  - `email_attempts` (integer, not null, default 0): how many times the notification email was attempted.
2. Security
- No changes: RLS, policies, and grants are unchanged. These columns are written only by the lead edge function using the service role.
*/

ALTER TABLE leads ADD COLUMN IF NOT EXISTS email_error text;
ALTER TABLE leads ADD COLUMN IF NOT EXISTS email_attempts integer NOT NULL DEFAULT 0;
