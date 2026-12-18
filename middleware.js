// Password gate for the whole site. Set DASH_PASSWORD in the Vercel project's environment variables.
export const config = { matcher: '/((?!_vercel/).*)' };

const COOKIE = 'oat_season';
const OPEN = new Set(['/login.html', '/login', '/favicon.svg']);

async function token(pw) {
  const bytes = new TextEncoder().encode('oat-season:' + pw);
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const next = () => new Response(null, { headers: { 'x-middleware-next': '1' } });
const go = (to, extra = {}) => new Response(null, { status: 303, headers: { Location: to, ...extra } });

export default async function middleware(request) {
  const pw = process.env.DASH_PASSWORD;
  if (!pw) return new Response('DASH_PASSWORD is not set for this project.', { status: 503 });

  const url = new URL(request.url);
  const good = await token(pw);

  if (url.pathname === '/auth') {
    if (request.method !== 'POST') return go('/login.html');
    let given = '';
    try { given = String((await request.formData()).get('password') || ''); } catch (e) {}
    if (given === pw) {
      return go('/', { 'Set-Cookie': `${COOKIE}=${good}; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax` });
    }
    return go('/login.html?e=1');
  }

  const cookies = request.headers.get('cookie') || '';
  const has = cookies.split(';').some((c) => c.trim() === `${COOKIE}=${good}`);
  if (has || OPEN.has(url.pathname)) return next();
  return go('/login.html');
}
