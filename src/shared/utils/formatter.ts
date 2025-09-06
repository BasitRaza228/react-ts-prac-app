export const formatLocation = (city?: string, country?: string) =>
  [city, country].filter(Boolean).join(", ");
