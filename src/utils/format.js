const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export const formatPrice = (value) => inr.format(Number(value) || 0);

export const getCookie = (name) => {
  const cookies = {};
  document.cookie.split(';').forEach((pair) => {
    const [key, value] = pair.split('=');
    if (key) cookies[key.trim()] = value;
  });
  return cookies[name];
};

export const deleteCookie = (name) => {
  document.cookie = `${name}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:01 GMT;`;
};

// Hides broken remote images (e.g. dead veg/non-veg icon links) instead of showing a broken icon.
export const hideOnError = (e) => {
  e.currentTarget.style.display = 'none';
};
