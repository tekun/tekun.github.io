
export function escapeIcs(s        )         {
  return s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}
export function fold(line        )         {
  if (line.length <= 75) return line;
  const parts = [line.slice(0, 75)];
  for (let i = 75; i < line.length; i += 74) parts.push(' ' + line.slice(i, i + 74));
  return parts.join('\r\n');
}
const compact = (d         ) => d.replace(/-/g, '');
function plusOne(d         )         {
  const [y, m, dd] = d.split('-').map(Number)                            ;
  const t = new Date(Date.UTC(y, m - 1, dd + 1));
  return `${t.getUTCFullYear()}${String(t.getUTCMonth() + 1).padStart(2, '0')}${String(t.getUTCDate()).padStart(2, '0')}`;
}
export function buildIcs(events            , stamp        , uidDomain = 'taxtools.local')         {
  const out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SteadyPay Tax Tools//Estimated Tax Reminders//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const e of events) {
    out.push(
      'BEGIN:VEVENT',
      `UID:${compact(e.date)}-${escapeIcs(e.title).replace(/[^A-Za-z0-9]/g, '').slice(0, 24)}@${uidDomain}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compact(e.date)}`,
      `DTEND;VALUE=DATE:${plusOne(e.date)}`,
      fold(`SUMMARY:${escapeIcs(e.title)}`),
    );
    if (e.description) out.push(fold(`DESCRIPTION:${escapeIcs(e.description)}`));
    if (e.url) out.push(fold(`URL:${e.url}`));
    out.push(
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      fold(`DESCRIPTION:${escapeIcs(e.title)}`),
      `TRIGGER:-P${e.alarmDaysBefore ?? 3}D`,
      'END:VALARM',
      'END:VEVENT',
    );
  }
  out.push('END:VCALENDAR');
  return out.join('\r\n') + '\r\n';
}
