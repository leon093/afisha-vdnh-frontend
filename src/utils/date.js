const dayMonthFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
});

const dayMonthYearFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
  hour: '2-digit',
  minute: '2-digit',
});

const numberFormatter = new Intl.NumberFormat('ru-RU');

function parseDate(value) {
  if (!value) {
    return null;
  }

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function isSameDay(first, second) {
  return (
    first.getFullYear() === second.getFullYear()
    && first.getMonth() === second.getMonth()
    && first.getDate() === second.getDate()
  );
}

function formatDay(date) {
  return date.getFullYear() === new Date().getFullYear()
    ? dayMonthFormatter.format(date)
    : dayMonthYearFormatter.format(date);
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

export function formatTodayLong() {
  return dayMonthFormatter.format(new Date());
}

export function formatTime(value) {
  const date = parseDate(value);
  return date ? timeFormatter.format(date) : '';
}

export function toInputDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayRange() {
  const today = new Date();
  const value = toInputDate(today);
  return { from: value, to: value };
}

export function getWeekendRange() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const day = today.getDay();
  const start = new Date(today);

  if (day === 0) {
    start.setDate(today.getDate() - 1);
  } else if (day !== 6) {
    start.setDate(today.getDate() + (6 - day));
  }

  const end = new Date(start);
  end.setDate(start.getDate() + 1);

  return { from: toInputDate(start), to: toInputDate(end) };
}

export function getMonthRange() {
  const today = new Date();
  const end = new Date(today);
  end.setDate(today.getDate() + 30);

  return { from: toInputDate(today), to: toInputDate(end) };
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
