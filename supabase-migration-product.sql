-- Run this in Supabase SQL Editor if notify_signups already exists without a product column

ALTER TABLE notify_signups ADD COLUMN IF NOT EXISTS product TEXT;

UPDATE notify_signups SET product = 'all' WHERE product IS NULL;

ALTER TABLE notify_signups ALTER COLUMN product SET NOT NULL;
ALTER TABLE notify_signups ALTER COLUMN product SET DEFAULT 'all';

ALTER TABLE notify_signups DROP CONSTRAINT IF EXISTS notify_signups_email_key;
ALTER TABLE notify_signups DROP CONSTRAINT IF EXISTS notify_signups_email_product_key;
ALTER TABLE notify_signups
  ADD CONSTRAINT notify_signups_email_product_key UNIQUE (email, product);
