/* 极简 JWT（HS256），零依赖 */
'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
let secret = process.env.JWT_SECRET;
if (!secret) {
  const envPath = path.join(ROOT, '.env');
  try {
    const line = fs.readFileSync(envPath, 'utf8').split(/\r?\n/).filter(function (l) { return /^JWT_SECRET=/.test(l); })[0];
    if (line) secret = line.slice('JWT_SECRET='.length).trim();
  } catch (e) { }
}
if (!secret || secret.length < 32) secret = crypto.randomBytes(32).toString('hex');
const b64 = function (o) { return Buffer.from(JSON.stringify(o)).toString('base64url'); };
function sign(payload, ttlSec) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const body = Object.assign({}, payload, { iat: now, exp: now + (ttlSec || 8 * 3600) });
  const data = b64(header) + '.' + b64(body);
  const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  return data + '.' + sig;
}
function verify(token) {
  try {
    const parts = String(token || '').split('.');
    if (parts.length !== 3) return null;
    const data = parts[0] + '.' + parts[1];
    const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
    const a = Buffer.from(sig), b = Buffer.from(parts[2]);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const body = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    if (body.exp && body.exp < Math.floor(Date.now() / 1000)) return null;
    return body;
  } catch (e) { return null; }
}
function passHash(p) { return crypto.createHash('sha256').update('wb1:' + String(p)).digest('hex'); }
module.exports = { sign: sign, verify: verify, passHash: passHash, secret: secret };
