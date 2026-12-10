
export function toCents(value        )        {
  return Math.round(value * 100);
}
export function fromCents(c       )         {
  return c / 100;
}
export function pct(c       , rate        )        {
  return Math.round(c * rate + (c >= 0 ? 1e-9 : -1e-9));
}
export function parseMoney(input        )               {
  let s = String(input ?? '').trim();
  if (!s) return null;
  let negative = false;
  if (/^\(.*\)$/.test(s)) {
    negative = true;
    s = s.slice(1, -1);
  }
  if (s.includes('-')) negative = true;
  s = s.replace(/[^0-9.,]/g, '');
  if (!/[0-9]/.test(s)) return null;
  const lastDot = s.lastIndexOf('.');
  const lastComma = s.lastIndexOf(',');
  if (lastComma > lastDot) {
    const tail = s.slice(lastComma + 1);
    if (tail.length > 0 && tail.length <= 2) {
      s = s.slice(0, lastComma).replace(/[.,]/g, '') + '.' + tail;
    } else {
      s = s.replace(/,/g, '');
    }
  } else {
    s = s.replace(/,/g, '');
    if ((s.match(/\./g) ?? []).length > 1) s = s.replace(/\./g, '');
  }
  const n = Number(s);
  if (!Number.isFinite(n)) return null;
  return toCents(negative ? -n : n);
}
const formatters = new Map                           ();
export function formatMoney(c       , currency = 'USD', opts                                       = {})         {
  const showCents = opts.cents ?? Math.abs(c) < 100_000; // hide cents >= 1,000
  const key = `${opts.locale ?? ''}|${currency}|${showCents}`;
  let f = formatters.get(key);
  if (!f) {
    try {
      f = new Intl.NumberFormat(opts.locale, {
        style: 'currency',
        currency,
        minimumFractionDigits: showCents ? 2 : 0,
        maximumFractionDigits: showCents ? 2 : 0,
      });
    } catch {
      f = new Intl.NumberFormat(opts.locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    }
    formatters.set(key, f);
  }
  return f.format(c / 100);
}
export function floorTo(c       , step        = 5_000)        {
  if (c <= 0) return 0;
  return Math.floor(c / step) * step;
}
export function sum(values                 )        {
  let t = 0;
  for (const v of values) t += v;
  return t;
}
