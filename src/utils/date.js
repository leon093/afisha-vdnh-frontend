const TIME_ZONE = 'Europe/Moscow';

const dayMonthFormatter = new Intl.DateTimeFormat('ru-RU', {
  timeZone: TIME_ZONE,
  day: 'numeric',
  month: 'long',
});

const dayMonthYearFormatter = new Intl.DateTimeFormat('ru-RU', {
  timeZone: TIME_ZONE,
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
});

const partsFormatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

const numberFormatter = new Intl.NumberFormat('ru-RU');

function parseDate(value) {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function toDateParts(value = new Date()) {
  const parts = partsFormatter.formatToParts(value).reduce((result, part) => {
    if (part.type !== 'literal') {
      result[part.type] = part.value;
    }

    return result;
  }, {});

  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
  };
}

function formatDateParts({ year, month, day }) {
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function dateKey(value) {
  return formatDateParts(toDateParts(value));
}

function isSameDay(first, second) {
  return dateKey(first) === dateKey(second);
}

function formatDay(date) {
  const currentYear = toDateParts(new Date()).year;

  return toDateParts(date).year === currentYear
    ? dayMonthFormatter.format(date)
    : dayMonthYearFormatter.format(date);
}

function formatUtcDate(date) {
  return formatDateParts({
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  });
}

export function formatEventDate(startValue, endValue) {
  const start = parseDate(startValue);

  if (!start) {
    return '';
  }

  const end = parseDate(endValue);

  if (!end || isSameDay(start, end)) {
    return formatDay(start);
  }

  return `${formatDay(start)} — ${formatDay(end)}`;
}

export function formatEventDateTime(startValue, endValue) {
  const start = parseDate(startValue);

  if (!start) {
    return '';
  }

  const end = parseDate(endValue);
  const startText = `${formatDay(start)}, ${timeFormatter.format(start)}`;

  if (!end) {
    return startText;
  }

  if (isSameDay(start, end)) {
    return `${formatDay(start)}, ${timeFormatter.format(start)} — ${timeFormatter.format(end)}`;
  }

  return `${startText} — ${formatDay(end)}, ${timeFormatter.format(end)}`;
}

export function formatTodayLong(date = new Date()) {
  return dayMonthFormatter.format(date);
}

export function toInputDate(date) {
  return dateKey(date);
}

export function getTodayRange(date = new Date()) {
  const value = toInputDate(date);
  return { from: value, to: value };
}

export function getWeekendRange(date = new Date()) {
  const { year, month, day } = toDateParts(date);
  const start = new Date(Date.UTC(year, month - 1, day));
  const weekday = start.getUTCDay();

  if (weekday === 0) {
    start.setUTCDate(start.getUTCDate() - 1);
  } else if (weekday !== 6) {
    start.setUTCDate(start.getUTCDate() + (6 - weekday));
  }

  const end = new Date(start);
  end.setUTCDate(start.getUTCDate() + 1);

  return { from: formatUtcDate(start), to: formatUtcDate(end) };
}

export function getMonthRange(date = new Date()) {
  const { year, month, day } = toDateParts(date);
  const start = new Date(Date.UTC(year, month - 1, day));
  const end = new Date(start);
  end.setUTCDate(start.getUTCDate() + 30);

  return { from: formatUtcDate(start), to: formatUtcDate(end) };
}

export function formatPrice(price) {
  if (price === null || price === undefined) {
    return 'Цена не указана';
  }

  if (Number(price) === 0) {
    return 'Бесплатно';
  }

  return `от ${numberFormatter.format(Number(price))} ₽`;
}

export function pluralize(count, forms) {
  const value = Math.abs(Number(count));
  const mod100 = value % 100;
  const mod10 = value % 10;

  if (mod100 > 10 && mod100 < 20) {
    return forms[2];
  }

  if (mod10 === 1) {
    return forms[0];
  }

  if (mod10 >= 2 && mod10 <= 4) {
    return forms[1];
  }

  return forms[2];
}
