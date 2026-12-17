export const formatPrice = (value) =>
  typeof value === 'number' && Number.isFinite(value)
    ? `$${value.toLocaleString('en-US')}`
    : '—';

export const imageUrlOf = (product) => product?.image?.[0]?.url || '';

export const splitOptions = (option) =>
  typeof option === 'string' && option.trim()
    ? option.split(',').map((s) => s.trim()).filter(Boolean)
    : [];

export const formatDate = (value) => {
  if (!value) return '';
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};
