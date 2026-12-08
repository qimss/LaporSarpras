import crypto from 'crypto';

const AUTH_COOKIE_NAME = 'laporsarpras_auth';
const TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 1 Hari

function getSecret() {
  return process.env.SESSION_SECRET || 'laporsarpras_umy_secret_key_2026';
}

function signPayload(payloadBase64) {
  return crypto
    .createHmac('sha256', getSecret())
    .update(payloadBase64)
    .digest('base64url');
}

export function createAuthToken(userData) {
  const payload = {
    ...userData,
    exp: Date.now() + TOKEN_TTL_MS,
  };
  const payloadBase64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = signPayload(payloadBase64);
  return `${payloadBase64}.${signature}`;
}

export function verifyAuthToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return null;
  }

  const [payloadBase64, signature] = token.split('.');
  if (!payloadBase64 || !signature) return null;

  const expectedSig = signPayload(payloadBase64);
  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSig);

  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payloadBase64, 'base64url').toString('utf8'));
    if (!parsed.exp || parsed.exp < Date.now()) {
      return null;
    }
    const { exp, ...userData } = parsed;
    return userData;
  } catch {
    return null;
  }
}

export function parseCookies(cookieHeader = '') {
  const cookies = {};
  if (!cookieHeader) return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    cookies[key] = val;
  }
  return cookies;
}

export function isHttpsRequest(req) {
  return Boolean(
    req.secure ||
      req.headers['x-forwarded-proto'] === 'https' ||
      process.env.VERCEL
  );
}

export function setAuthCookie(req, res, userData) {
  const token = createAuthToken(userData);
  res.cookie(AUTH_COOKIE_NAME, token, {
    maxAge: TOKEN_TTL_MS,
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttpsRequest(req),
    path: '/',
  });
}

export function clearAuthCookie(req, res) {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttpsRequest(req),
    path: '/',
  });
}

export function restoreSessionFromCookie(req, res, next) {
  if (!req.session?.user) {
    const cookies = parseCookies(req.headers.cookie);
    const token = cookies[AUTH_COOKIE_NAME];
    const userData = verifyAuthToken(token);
    if (userData) {
      if (!req.session) req.session = {};
      req.session.user = userData;
    }
  }
  next();
}
