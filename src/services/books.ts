import { supabase } from '../utils/supabaseClient';
import { Book } from '../types';

const TABLE = 'books';

export async function listBooks(): Promise<Book[]> {
  const { data, error } = await supabase
    .from(TABLE)
    .select('*')
    .order('title', { ascending: true });
  if (error) throw error;
  return (data as any[]).map(rowToBook);
}

export async function createBook(book: Book): Promise<Book> {
  const payload = bookToRow(book);
  const { data, error } = await supabase
    .from(TABLE)
    .insert(payload)
    .select()
    .single();
  if (error) throw error;
  return rowToBook(data as any);
}

export async function updateBook(book: Book): Promise<Book> {
  const payload = bookToRow(book);
  const { data, error } = await supabase
    .from(TABLE)
    .update(payload)
    .eq('id', book.id)
    .select()
    .single();
  if (error) throw error;
  return rowToBook(data as any);
}

export async function deleteBook(id: string): Promise<void> {
  const { error } = await supabase
    .from(TABLE)
    .delete()
    .eq('id', id);
  if (error) throw error;
}

function rowToBook(row: any): Book {
  return {
    id: row.id,
    title: row.title,
    author: row.author,
    cover: row.cover ?? undefined,
    status: row.status,
    progress: row.progress,
    tags: Array.isArray(row.tags) ? row.tags : (row.tags ? String(row.tags).split(',').map((t: string) => t.trim()) : []),
  };
}

function bookToRow(book: Book) {
  return {
    id: book.id,
    title: book.title,
    author: book.author,
    cover: book.cover ?? null,
    status: book.status,
    progress: book.progress,
    tags: book.tags,
  };
}


