// Seed random books into Supabase `books` table
const path = require('path');
const fs = require('fs');
const dotenv = require('dotenv');

// Enable fetch/Headers under old Node versions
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

const TITLES = [
  'The Silent Patient',
  'Atomic Habits',
  'The Pragmatic Programmer',
  'Clean Code',
  'Project Hail Mary',
  'The Midnight Library',
  'Educated',
  'Where the Crawdads Sing',
  'Klara and the Sun',
  'Deep Work'
];

const AUTHORS = [
  'Alex Michaelides',
  'James Clear',
  'Andy Hunt',
  'Robert C. Martin',
  'Andy Weir',
  'Matt Haig',
  'Tara Westover',
  'Delia Owens',
  'Kazuo Ishiguro',
  'Cal Newport'
];

const TAG_POOL = ['小说', '科幻', '技术', '经典', '心理', '职场', '成长', '传记', '文学', '效率'];

const STATUS = ['READING', 'FINISHED', 'WISHLIST'];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(arr) { return arr[randomInt(0, arr.length - 1)]; }

function pickTags() {
  const count = randomInt(1, 3);
  const shuffled = [...TAG_POOL].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function buildBook() {
  const title = pick(TITLES);
  const author = pick(AUTHORS);
  const status = pick(STATUS);
  const progress = status === 'READING' ? randomInt(1, 99) : (status === 'FINISHED' ? 100 : 0);
  const covers = [
    'https://images.unsplash.com/photo-1512820790803-83ca734da794',
    'https://images.unsplash.com/photo-1528208079121-0ad3c0bf5f66',
    'https://images.unsplash.com/photo-1519681393784-d120267933ba',
    '',
  ];
  const cover = pick(covers);
  return {
    id: generateId(),
    title,
    author,
    cover: cover || null,
    status,
    progress,
    tags: pickTags(),
  };
}

(async () => {
  try {
    const howMany = Number(process.argv[2]) || 10;
    const rows = Array.from({ length: howMany }, buildBook);
    const { error } = await supabase.from('books').insert(rows);
    if (error) throw error;
    console.log(`Seeded ${howMany} book(s) into Supabase.`);
    process.exit(0);
  } catch (e) {
    console.error('Seeding failed:', e.message || e);
    process.exit(2);
  }
})();


