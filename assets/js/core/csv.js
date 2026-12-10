
export function detectDelimiter(text        )         {
  const firstLine = text.split(/\r?\n/, 1)[0] ?? '';
  const counts = [',', ';', '\t'].map((d) => [d, firstLine.split(d).length - 1]         );
  counts.sort((a, b) => b[1] - a[1]);
  return counts[0] [1] > 0 ? counts[0] [0] : ',';
}
export function parseCSV(text        , delimiter = detectDelimiter(text))             {
  const rows             = [];
  let row           = [];
  let field = '';
  let inQuotes = false;
  const s = text.replace(/^﻿/, '');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i] ;
    if (inQuotes) {
      if (ch === '"') {
        if (s[i + 1] === '"') {
          field += '"';
          i++;
        } else inQuotes = false;
      } else field += ch;
    } else if (ch === '"') inQuotes = true;
    else if (ch === delimiter) {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && s[i + 1] === '\n') i++;
      row.push(field);
      field = '';
      if (row.some((f) => f.trim() !== '')) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((f) => f.trim() !== '')) rows.push(row);
  return rows;
}
function cell(v         )         {
  let s = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s) && !/^-?\d/.test(s)) s = "'" + s;
  return /[",\n\r;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
export function toCSV(header          , rows             )         {
  return [header, ...rows].map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
}
export function guessColumns(header          )              {
  const h = header.map((x) => x.trim().toLowerCase());
  const find = (...names          ) => {
    for (const re of names) {
      const i = h.findIndex((x) => re.test(x));
      if (i >= 0) return i;
    }
    return -1;
  };
  return {
    date: find(/^date$/, /posted|posting|transaction date|^date/, /date/),
    amount: find(/^amount$/, /amount/, /^value$/, /net/),
    credit: find(/credit|deposit|money in|paid in/),
    debit: find(/debit|withdrawal|money out|paid out/),
    description: find(/^description$/, /description|memo|payee|merchant|details|name|source|narrative/),
  };
}
