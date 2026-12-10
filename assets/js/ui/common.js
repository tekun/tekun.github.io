
import {             formatMoney, parseMoney } from '../core/money.js';
export const $id =                                      (id        ) => document.getElementById(id)     ;
export function money(c       )         {
  return formatMoney(c, 'USD', { cents: true, locale: 'en-US' });
}
export function wholeMoney(c       )         {
  return formatMoney(c, 'USD', { cents: false, locale: 'en-US' });
}
export function readMoney(id        , nullable = false)               {
  const v = ($id                  (id)?.value ?? '').trim();
  if (!v) return nullable ? null : 0;
  return parseMoney(v) ?? (nullable ? null : 0);
}
export function readNum(id        )         {
  const n = Number(($id                  (id)?.value ?? '').replace(/[^0-9.\-]/g, ''));
  return Number.isFinite(n) ? n : 0;
}
export function esc(s        )         {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] );
}
export function download(filename        , text        , mime        )       {
  const url = URL.createObjectURL(new Blob([text], { type: mime }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function persist(form                 , key        )       {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '{}')                                    ;
    for (const el of Array.from(form.elements)                      ) {
      if (!el.name || !(el.name in saved)) continue;
      if (el.type === 'checkbox') el.checked = !!saved[el.name];
      else el.value = String(saved[el.name]);
    }
  } catch {  }
  form.addEventListener('input', () => {
    const out                                   = {};
    for (const el of Array.from(form.elements)                      ) {
      if (!el.name || el.type === 'file') continue;
      out[el.name] = el.type === 'checkbox' ? el.checked : el.value;
    }
    try { localStorage.setItem(key, JSON.stringify(out)); } catch {  }
  });
}
export async function copyText(text        , btn             )                {
  try {
    await navigator.clipboard.writeText(text);
    const old = btn.textContent;
    btn.textContent = 'Copied';
    setTimeout(() => (btn.textContent = old), 1500);
  } catch {
    window.prompt('Copy this:', text);
  }
}
export const pctFmt = (x        , d = 1) => `${(x * 100).toFixed(d).replace(/\.0+$/, '')}%`;
