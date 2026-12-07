import { Mail, ShieldCheck } from 'lucide-react';
import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button, Card, Icon } from '@/components/common';
import { useToast } from '@/components/feedback';
import { siteConfig } from '@/config/site';
import { cn } from '@/lib/cn';
import { isEmailJsConfigured, sendContactEmail } from '@/lib/emailjs';

const LAST_SENT_STORAGE_KEY = 'portfolio-contact-last-sent';
const COOLDOWN_MS = 30_000;
const MIN_INTERACTION_MS = 2_500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SubjectValue = '' | 'opportunity' | 'project' | 'collaboration' | 'other';

interface FormValues {
  fullName: string;
  email: string;
  subject: SubjectValue;
  message: string;
  website: string; // Honeypot anti-spam
}

type FieldName = 'fullName' | 'email' | 'subject' | 'message';
type FormErrors = Partial<Record<FieldName, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

function readLastSentTimestamp(): number {
  try {
    const raw = window.localStorage.getItem(LAST_SENT_STORAGE_KEY);
    const parsed = raw ? Number(raw) : 0;
    return Number.isFinite(parsed) ? parsed : 0;
  } catch {
    return 0;
  }
}

function writeLastSentTimestamp(timestamp: number): void {
  try {
    window.localStorage.setItem(LAST_SENT_STORAGE_KEY, String(timestamp));
  } catch {
    // Stockage indisponible : le contrôle en mémoire reste actif pour la session.
  }
}

const inputBaseClass =
  'w-full rounded-sm border bg-bg px-3.5 py-2.5 text-sm text-text transition-brand placeholder:text-text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent';

/**
 * Formulaire de contact accessible avec validation client, anti-spam (honeypot,
 * délai minimal, limite 1 envoi / 30 s) et repli honnête si EmailJS n'est pas configuré.
 */
export function ContactForm() {
  const { t } = useTranslation();
  const { notify } = useToast();
  const configured = isEmailJsConfigured();
  const mountedAtRef = useRef<number>(0);
  const lastSentMemoryRef = useRef<number>(0);

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!configured) {
    return (
      <Card className="flex flex-col gap-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm border border-accent-border bg-accent-soft text-accent">
            <Icon icon={Mail} size="sm" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="font-display text-xl font-semibold text-text">
              {t('contact.form.notConfiguredTitle')}
            </h3>
            <p className="text-sm leading-relaxed text-text-muted">
              {t('contact.form.notConfiguredDescription')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4">
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-on-accent transition-brand hover:bg-accent-hover"
          >
            <Icon icon={Mail} size="sm" />
            <span>{t('contact.form.directEmailButton')}</span>
          </a>

          <span className="font-mono text-xs text-text-muted">{siteConfig.contact.email}</span>
        </div>

        <p className="flex items-center gap-2 text-xs text-text-muted">
          <Icon icon={ShieldCheck} size="sm" className="text-accent" />
          <span>{t('contact.form.privacyNote')}</span>
          <Link to="/privacy" className="text-accent underline-offset-4 hover:underline">
            {t('contact.form.privacyLink')}
          </Link>
        </p>
      </Card>
    );
  }

  const validate = (current: FormValues): FormErrors => {
    const next: FormErrors = {};
    const fullName = current.fullName.trim();
    const email = current.email.trim();
    const message = current.message.trim();

    if (!fullName) {
      next.fullName = t('contact.form.errors.fullNameRequired');
    } else if (fullName.length < 2) {
      next.fullName = t('contact.form.errors.fullNameMin');
    } else if (fullName.length > 100) {
      next.fullName = t('contact.form.errors.fullNameMax');
    }

    if (!email) {
      next.email = t('contact.form.errors.emailRequired');
    } else if (!EMAIL_PATTERN.test(email)) {
      next.email = t('contact.form.errors.emailInvalid');
    } else if (email.length > 160) {
      next.email = t('contact.form.errors.emailMax');
    }

    if (!current.subject) {
      next.subject = t('contact.form.errors.subjectRequired');
    }

    if (!message) {
      next.message = t('contact.form.errors.messageRequired');
    } else if (message.length < 20) {
      next.message = t('contact.form.errors.messageMin');
    } else if (message.length > 2000) {
      next.message = t('contact.form.errors.messageMax');
    }

    return next;
  };

  const clearFieldError = (field: FieldName) => {
    setErrors((prev) => {
      if (!prev[field]) {
        return prev;
      }
      return { ...prev, [field]: undefined };
    });
  };

  const updateField = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== 'website') {
      clearFieldError(field);
    }
    setFormError(null);
    setFormSuccess(null);
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (values.website.trim().length > 0) {
      setFormError(t('contact.form.errors.spamDetected'));
      return;
    }

    const now = Date.now();
    if (now - mountedAtRef.current < MIN_INTERACTION_MS) {
      setFormError(t('contact.form.errors.tooFast'));
      return;
    }

    const lastSent = Math.max(lastSentMemoryRef.current, readLastSentTimestamp());
    const remainingMs = COOLDOWN_MS - (now - lastSent);
    if (remainingMs > 0) {
      const remainingSeconds = Math.ceil(remainingMs / 1000);
      setFormError(t('contact.form.errors.rateLimit', { seconds: remainingSeconds }));
      return;
    }

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const subjectLabel = t(`contact.form.fields.subject.options.${values.subject}`);

    setIsSubmitting(true);
    try {
      await sendContactEmail({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        subject: subjectLabel,
        message: values.message.trim(),
      });

      const sentAt = Date.now();
      lastSentMemoryRef.current = sentAt;
      writeLastSentTimestamp(sentAt);

      setValues(INITIAL_VALUES);
      setErrors({});
      setFormSuccess(t('contact.form.success.description'));
      notify({
        title: t('contact.form.success.title'),
        description: t('contact.form.success.description'),
        variant: 'success',
      });
    } catch {
      setFormError(t('contact.form.errors.sendFailedDescription'));
      notify({
        title: t('contact.form.errors.sendFailedTitle'),
        description: t('contact.form.errors.sendFailedDescription'),
        variant: 'error',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="flex flex-col gap-6">
      <div className="flex flex-col gap-1 border-b border-border pb-4">
        <h3 className="font-display text-xl font-semibold text-text">{t('contact.form.title')}</h3>
      </div>

      <form
        noValidate
        onSubmit={(event) => {
          void handleSubmit(event);
        }}
        className="flex flex-col gap-5"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label htmlFor="contact-website">{t('contact.form.honeypotLabel')}</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(event) => {
              updateField('website', event.target.value);
            }}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-fullname" className="text-sm font-medium text-text">
              {t('contact.form.fields.fullName.label')} <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-fullname"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              maxLength={100}
              value={values.fullName}
              onChange={(event) => {
                updateField('fullName', event.target.value);
              }}
              placeholder={t('contact.form.fields.fullName.placeholder')}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'contact-fullname-error' : undefined}
              className={cn(
                inputBaseClass,
                errors.fullName ? 'border-accent' : 'border-border focus-visible:border-accent',
              )}
            />
            {errors.fullName ? (
              <p id="contact-fullname-error" role="alert" className="font-mono text-xs text-accent">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-email" className="text-sm font-medium text-text">
              {t('contact.form.fields.email.label')} <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={160}
              value={values.email}
              onChange={(event) => {
                updateField('email', event.target.value);
              }}
              placeholder={t('contact.form.fields.email.placeholder')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              className={cn(
                inputBaseClass,
                errors.email ? 'border-accent' : 'border-border focus-visible:border-accent',
              )}
            />
            {errors.email ? (
              <p id="contact-email-error" role="alert" className="font-mono text-xs text-accent">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-subject" className="text-sm font-medium text-text">
            {t('contact.form.fields.subject.label')} <span aria-hidden="true">*</span>
          </label>
          <select
            id="contact-subject"
            name="subject"
            required
            value={values.subject}
            onChange={(event) => {
              const nextValue = event.target.value as SubjectValue;
              updateField('subject', nextValue);
            }}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
            className={cn(
              inputBaseClass,
              errors.subject ? 'border-accent' : 'border-border focus-visible:border-accent',
            )}
          >
            <option value="">{t('contact.form.fields.subject.placeholder')}</option>
            <option value="opportunity">
              {t('contact.form.fields.subject.options.opportunity')}
            </option>
            <option value="project">{t('contact.form.fields.subject.options.project')}</option>
            <option value="collaboration">
              {t('contact.form.fields.subject.options.collaboration')}
            </option>
            <option value="other">{t('contact.form.fields.subject.options.other')}</option>
          </select>
          {errors.subject ? (
            <p id="contact-subject-error" role="alert" className="font-mono text-xs text-accent">
              {errors.subject}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-message" className="text-sm font-medium text-text">
            {t('contact.form.fields.message.label')} <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            maxLength={2000}
            value={values.message}
            onChange={(event) => {
              updateField('message', event.target.value);
            }}
            placeholder={t('contact.form.fields.message.placeholder')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? 'contact-message-hint contact-message-error' : 'contact-message-hint'
            }
            className={cn(
              inputBaseClass,
              'min-h-32 resize-y',
              errors.message ? 'border-accent' : 'border-border focus-visible:border-accent',
            )}
          />
          <p id="contact-message-hint" className="font-mono text-xs text-text-muted">
            {t('contact.form.fields.message.hint')}
          </p>
          {errors.message ? (
            <p id="contact-message-error" role="alert" className="font-mono text-xs text-accent">
              {errors.message}
            </p>
          ) : null}
        </div>

        {formError ? (
          <p
            role="alert"
            className="rounded-sm border border-accent-border bg-accent-soft px-4 py-3 text-sm text-text"
          >
            {formError}
          </p>
        ) : null}

        {formSuccess ? (
          <p
            role="status"
            className="rounded-sm border border-accent-border bg-accent-soft px-4 py-3 text-sm text-text"
          >
            {formSuccess}
          </p>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-text-muted">
            {t('contact.form.privacyNote')}{' '}
            <Link to="/privacy" className="text-accent underline-offset-4 hover:underline">
              {t('contact.form.privacyLink')}
            </Link>
            .
          </p>

          <Button type="submit" size="md" loading={isSubmitting} disabled={isSubmitting}>
            {isSubmitting ? t('contact.form.sending') : t('contact.form.submit')}
          </Button>
        </div>
      </form>
    </Card>
  );
}
