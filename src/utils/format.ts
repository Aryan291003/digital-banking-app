const currency = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });

const shortDate = new Intl.DateTimeFormat('en-CA', { month: 'short', day: 'numeric', timeZone: 'UTC' });

export const formatMoney = (cents: number) => currency.format(cents / 100);

export const formatSignedMoney = (cents: number) => `${cents > 0 ? '+' : ''}${formatMoney(cents)}`;

export const formatDate = (isoDate: string) => shortDate.format(new Date(isoDate));

export const toIsoDate = (date: Date) =>
  new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

export const parseAmount = (value: string) => {
  const normalized = value.trim().replace(',', '.');
  return /^\d+(\.\d{1,2})?$/.test(normalized) ? Math.round(Number(normalized) * 100) : 0;
};
