import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

const allowedGames = new Set(['symbols','sequence','twentyone','cards','dice','reaction']);
function db() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function GET() {
  const supabase = db();
  if (!supabase) return NextResponse.json({ scores: [], configured: false });
  const { data, error } = await supabase.from('nova_scores')
    .select('nickname, game, points, created_at')
    .order('points', { ascending: false }).limit(10);
  if (error) return NextResponse.json({ error: 'Leaderboard belum tersedia.' }, { status: 503 });
  return NextResponse.json({ scores: data, configured: true });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const nickname = String(body.nickname || 'Player').trim().slice(0, 18);
    const game = String(body.game || '');
    const points = Number(body.points);
    if (!allowedGames.has(game) || !Number.isInteger(points) || points < 0 || points > 1000) {
      return NextResponse.json({ error: 'Data skor tidak valid.' }, { status: 400 });
    }
    const supabase = db();
    if (!supabase) return NextResponse.json({ saved: false, message: 'Skor disimpan lokal.' });
    const { error } = await supabase.from('nova_scores').insert({ nickname: nickname || 'Player', game, points });
    if (error) return NextResponse.json({ error: 'Gagal menyimpan skor.' }, { status: 503 });
    return NextResponse.json({ saved: true });
  } catch {
    return NextResponse.json({ error: 'Permintaan tidak valid.' }, { status: 400 });
  }
      }
