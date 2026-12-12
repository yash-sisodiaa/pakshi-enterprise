const SENSITIVE_KEYS = ['password', 'secret', 'token', 'key', 'authorization', 'cookie'];

function redact(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  if (Array.isArray(obj)) return obj.map(redact);
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    if (SENSITIVE_KEYS.some((s) => k.toLowerCase().includes(s))) {
      out[k] = '[REDACTED]';
    } else if (typeof v === 'object' && v !== null) {
      out[k] = redact(v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

export const logger = {
  info(message, meta = {}) {
    console.log(JSON.stringify({ level: 'info', time: new Date().toISOString(), message, ...redact(meta) }));
  },
  warn(message, meta = {}) {
    console.warn(JSON.stringify({ level: 'warn', time: new Date().toISOString(), message, ...redact(meta) }));
  },
  error(message, meta = {}) {
    console.error(JSON.stringify({ level: 'error', time: new Date().toISOString(), message, ...redact(meta) }));
  },
};
