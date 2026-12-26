/** "+91 70600 10120" → "tel:+917060010120" */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/**
 * wa.me link for an Indian mobile number, or null when the number is missing or
 * malformed, so callers can hide the button instead of opening a dead chat.
 */
export function whatsappHref(number: string | null | undefined, text: string) {
  const digits = (number ?? "").replace(/\D/g, "").replace(/^0+/, "");
  const full = digits.length === 10 ? `91${digits}` : digits;
  if (!/^91[6-9]\d{9}$/.test(full)) return null;
  return `https://wa.me/${full}?text=${encodeURIComponent(text)}`;
}

/** Google Maps directions to a written address, for when there is no map link. */
export function directionsHref(address: string[]) {
  const destination = encodeURIComponent(address.join(", "));
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}

export function instagramHref(handle: string) {
  return `https://www.instagram.com/${handle.replace(/^@/, "")}`;
}
