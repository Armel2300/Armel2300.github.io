import emailjs from '@emailjs/browser';

export interface EmailJsConfig {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

export interface ContactEmailPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

function readEnvValue(value: unknown): string {
  if (typeof value !== 'string') {
    return '';
  }

  const trimmed = value.trim();

  if (!trimmed || trimmed.startsWith('[À COMPLÉTER') || trimmed.startsWith('[TO FILL IN')) {
    return '';
  }

  return trimmed;
}

export function getEmailJsConfig(): EmailJsConfig | null {
  const serviceId = readEnvValue(import.meta.env.VITE_EMAILJS_SERVICE_ID);
  const templateId = readEnvValue(import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
  const publicKey = readEnvValue(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

  if (!serviceId || !templateId || !publicKey) {
    return null;
  }

  return { serviceId, templateId, publicKey };
}

export function isEmailJsConfigured(): boolean {
  return getEmailJsConfig() !== null;
}

export async function sendContactEmail(payload: ContactEmailPayload): Promise<void> {
  const config = getEmailJsConfig();

  if (!config) {
    throw new Error('EmailJS is not configured.');
  }

  await emailjs.send(
    config.serviceId,
    config.templateId,
    {
      from_name: payload.fullName,
      from_email: payload.email,
      reply_to: payload.email,
      subject: payload.subject,
      message: payload.message,
    },
    { publicKey: config.publicKey },
  );
}
