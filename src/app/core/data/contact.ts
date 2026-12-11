/** Datos de contacto reutilizables en todo el portal. */
export const WHATSAPP_NUMBER = '573243004220';

export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

/** Enlace de WhatsApp con mensaje predefinido. */
export function whatsappLink(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
