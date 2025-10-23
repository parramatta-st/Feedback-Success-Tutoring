
import { NextResponse } from 'next/server';

function hash(s) {
  try {
    let h = 2166136261 >>> 0;
    const str = String(s || '');
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return String(h >>> 0);
  } catch { return ''; }
}

function getCookie(req, name) {
  try {
    const v = req.cookies?.get?.(name);
    if (typeof v === 'string') return v;
    if (v && typeof v === 'object' && 'value' in v) return v.value || '';
  } catch {}
  return '';
}

export function middleware(req) {
  try {
    const url = req.nextUrl.clone();
    const pathname = url.pathname || '/';

    const allow = ['/login','/api/','/_next/','/favicon','/logo.svg','/logo.png','/favicon.png','/styles.css'];
    if (allow.some(p => pathname.startsWith(p))) return NextResponse.next();

    const campusKey = getCookie(req, 'campusKey');
    const auth = getCookie(req, 'auth');

    let expectedPlain = '';
    const mapJson = process.env.TUTOR_PASSWORDS_JSON || '';
    if (mapJson) { try { const map = JSON.parse(mapJson); if (campusKey && map && typeof map === 'object' && map[campusKey]) expectedPlain = String(map[campusKey]); } catch {} }
    if (!expectedPlain) expectedPlain = process.env.TUTOR_PASSWORD || '';

    if (!expectedPlain) return NextResponse.next();

    const expectedHash = hash(expectedPlain);
    if (!auth || auth !== expectedHash) { url.pathname = '/login'; return NextResponse.redirect(url); }
    return NextResponse.next();
  } catch { return NextResponse.next(); }
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };
