// ╔══════════════════════════════════════════════════════════╗
// ║  📧 CONFIGURA EMAILJS AQUÍ                               ║
// ║  1. Ve a https://www.emailjs.com → crea una cuenta       ║
// ║  2. Agrega un Email Service (Gmail, Outlook, etc.)       ║
// ║  3. Crea un Email Template con estas variables:          ║
// ║     {{from_name}}, {{from_email}}, {{phone}},            ║
// ║     {{barbershop}}, {{message}}, {{reply_to}}            ║
// ║  4. Copia los IDs y pégalos abajo                        ║
// ╚══════════════════════════════════════════════════════════╝

export const EMAILJS_CONFIG = {
  SERVICE_ID:  'TU_SERVICE_ID',
  TEMPLATE_ID: 'TU_TEMPLATE_ID',
  PUBLIC_KEY:  'TU_PUBLIC_KEY',
}

// ── Template sugerido para EmailJS ───────────────────────────
//  Asunto: Nueva consulta de {{from_name}} — King Barber's
//
//  Hola equipo King Barber's,
//
//  Han recibido una nueva consulta:
//
//  Nombre:      {{from_name}}
//  Email:       {{from_email}}
//  Teléfono:    {{phone}}
//  Barbería:    {{barbershop}}
//  Mensaje:     {{message}}
//
//  ──────────────────────────────────
//  King Barber's — The Best Barber's of the World
//  Av. Corrientes 1234, Buenos Aires, Argentina
