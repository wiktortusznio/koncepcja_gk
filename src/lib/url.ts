// Buduje ścieżkę z uwzględnieniem podkatalogu (np. /koncepcja_gk/ na GitHub Pages).
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

// Numer telefonu do linku tel: (+48 i bez spacji).
export function tel(phone: string): string {
  return `tel:+48${phone.replace(/\D/g, '')}`;
}
