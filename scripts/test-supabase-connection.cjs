// Load env vars from .env.local
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

// Polyfill fetch/Headers for older Node
try {
  const { fetch, Headers, Request, Response } = require('undici');
  if (!global.fetch) global.fetch = fetch;
  if (!global.Headers) global.Headers = Headers;
  if (!global.Request) global.Request = Request;
  if (!global.Response) global.Response = Response;
} catch (_) {}

const { createClient } = require('@supabase/supabase-js');

const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  dotenv.config({ path: envPath });
} else {
  console.error('Missing .env.local at project root');
  process.exit(1);
}

const url = process.env.REACT_APP_SUPABASE_URL;
const key = process.env.REACT_APP_SUPABASE_ANON_KEY;
if (!url || !key) {
  console.error('Env variables not found: REACT_APP_SUPABASE_URL or REACT_APP_SUPABASE_ANON_KEY');
  process.exit(1);
}

const supabase = createClient(url, key);

(async () => {
  try {
    const { data, error, count } = await supabase
      .from('books')
      .select('*', { count: 'exact', head: true });
    if (error) throw error;
    console.log('Supabase connection OK. books count:', count);
    process.exit(0);
  } catch (e) {
    console.error('Supabase test failed:', e.message || e);
    process.exit(2);
  }
})();
