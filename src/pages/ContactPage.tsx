import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Instagram,
  Facebook,
} from 'lucide-react';
import { MEDIA_ASSETS, SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';
import { SmartImage } from '../components/SmartImage';

interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (formValues: ContactFormValues): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};

    if (!formValues.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!formValues.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(formValues.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (for example, name@domain.com).';
    }

    if (!formValues.subject.trim()) {
      nextErrors.subject = 'Please let us know what your enquiry is regarding.';
    }

    if (!formValues.message.trim()) {
      nextErrors.message = 'Please write a short message before submitting.';
    } else if (formValues.message.trim().length < 10) {
      nextErrors.message = 'Please share a few more details (at least 10 characters).';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof ContactFormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field as keyof ContactFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
      setStatusMessage('');
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus('error');
      setStatusMessage('Please review the highlighted fields and try again.');
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setStatusMessage('');

    const payload = {
      name: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim() || 'Not provided',
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    try {
      const endpoint = SITE_CONFIG.formspree.endpoint;

      if (endpoint) {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          const errorBody = await response.json().catch(() => null);
          const serverError =
            errorBody?.errors?.[0]?.message ||
            'We could not deliver your message right now. Please try again or reach us via WhatsApp.';
          throw new Error(serverError);
        }
      } else {
        // Brief pause when previewing before VITE_FORMSPREE_ENDPOINT is configured in deployment
        await new Promise((resolve) => setTimeout(resolve, 500));
      }

      setValues(INITIAL_VALUES);
      setSubmitStatus('success');
      setStatusMessage(
        'Thank you for reaching out to Roast & Ritual. We have received your enquiry and will respond warmly soon.'
      );
    } catch (error) {
      setSubmitStatus('error');
      setStatusMessage(
        error instanceof Error
          ? error.message
          : 'Something went wrong while sending your message. Please try again shortly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="pt-16 pb-12 lg:pt-24 lg:pb-16 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#80583C]">
              Visit &amp; Enquire
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#4B2E24] leading-[1.15]">
              Come In, Take a Seat.
            </h1>
            <p className="text-base text-[#5C5550] leading-relaxed">
              Whether you&apos;re planning a visit, enquiring about private gatherings, or simply want to say hello, we&apos;d love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Main Split: Details + Form */}
      <section className="pb-20 lg:pb-28 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Café Details & Directions Card */}
            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-xl overflow-hidden bg-[#FAF7F2] border border-[#4B2E24]/10">
                <div className="aspect-[16/10] bg-[#EAE0D2] overflow-hidden">
                  <SmartImage
                    src={MEDIA_ASSETS.cafeInterior}
                    alt="Roast & Ritual café interior welcoming guests"
                    fallbackTitle="Visit Roast & Ritual"
                    loading="eager"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 sm:p-8 space-y-6">
                  <div className="space-y-1.5">
                    <h2 className="font-serif text-2xl font-medium text-[#4B2E24]">
                      Café Information
                    </h2>
                    <p className="text-xs text-[#5C5550]">
                      Editable café details — ready to update with your final location info.
                    </p>
                  </div>

                  <dl className="space-y-5 text-sm">
                    <div className="flex items-start gap-3.5">
                      <MapPin
                        className="w-4 h-4 text-[#80583C] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <dt className="text-xs font-medium tracking-wide text-[#80583C]">
                          Address
                        </dt>
                        <dd className="text-[#292725] leading-relaxed">
                          {SITE_CONFIG.contact.addressLine1}
                          <br />
                          {SITE_CONFIG.contact.addressLine2}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Clock
                        className="w-4 h-4 text-[#80583C] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <dt className="text-xs font-medium tracking-wide text-[#80583C]">
                          Opening Hours
                        </dt>
                        <dd className="text-[#292725] space-y-1">
                          {SITE_CONFIG.hours.map((entry) => (
                            <p key={entry.days} className="tabular-nums">
                              <span className="text-[#5C5550]">{entry.days}:</span>{' '}
                              {entry.time}
                            </p>
                          ))}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Phone
                        className="w-4 h-4 text-[#80583C] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <dt className="text-xs font-medium tracking-wide text-[#80583C]">
                          Phone
                        </dt>
                        <dd>
                          <a
                            href={SITE_CONFIG.contact.phoneHref}
                            className="text-[#292725] hover:text-[#80583C] transition-colors tabular-nums"
                          >
                            {SITE_CONFIG.contact.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <Mail
                        className="w-4 h-4 text-[#80583C] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <dt className="text-xs font-medium tracking-wide text-[#80583C]">
                          Email
                        </dt>
                        <dd>
                          <a
                            href={`mailto:${SITE_CONFIG.contact.email}`}
                            className="text-[#292725] hover:text-[#80583C] transition-colors break-all"
                          >
                            {SITE_CONFIG.contact.email}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="pt-5 border-t border-[#4B2E24]/10 flex flex-wrap items-center gap-3">
                    <a
                      href={SITE_CONFIG.contact.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium text-[#F5EFE6] bg-[#4B2E24] hover:bg-[#80583C] rounded-md transition-colors duration-150 whitespace-nowrap"
                    >
                      <span>Get Directions</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#4B2E24] border border-[#4B2E24]/30 hover:bg-[#4B2E24]/8 rounded-md transition-colors duration-150 whitespace-nowrap"
                    >
                      Message on WhatsApp
                    </a>
                  </div>

                  <div className="pt-4 border-t border-[#4B2E24]/10 flex items-center justify-between">
                    <span className="text-xs text-[#5C5550]">Follow our daily pours</span>
                    <div className="flex items-center gap-3">
                      <a
                        href={SITE_CONFIG.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Roast & Ritual on Instagram"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#4B2E24]/15 text-[#4B2E24] hover:bg-[#4B2E24] hover:text-[#F5EFE6] transition-colors duration-150"
                      >
                        <Instagram className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <a
                        href={SITE_CONFIG.social.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Roast & Ritual on Facebook"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#4B2E24]/15 text-[#4B2E24] hover:bg-[#4B2E24] hover:text-[#F5EFE6] transition-colors duration-150"
                      >
                        <Facebook className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#FAF7F2] rounded-xl border border-[#4B2E24]/10 p-6 sm:p-10">
                <div className="space-y-2 pb-6 border-b border-[#4B2E24]/10">
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#4B2E24]">
                    Send Us a Message
                  </h2>
                  <p className="text-sm text-[#5C5550]">
                    Fields marked with an asterisk (*) are required. We typically reply within one business day.
                  </p>
                </div>

                {/* Accessible Status Feedback Banner */}
                {submitStatus === 'success' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 flex items-start gap-3 p-4 rounded-lg bg-[#4B2E24]/6 border border-[#4B2E24]/20 text-[#4B2E24]"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#4B2E24]" aria-hidden="true" />
                    <div className="space-y-1 text-sm">
                      <p className="font-medium">Message Sent</p>
                      <p className="text-[#292725]/85">{statusMessage}</p>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && statusMessage && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 p-4 rounded-lg bg-[#8A2C2C]/8 border border-[#8A2C2C]/25 text-[#7A2323]"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-1 text-sm">
                      <p className="font-medium">Unable to Submit</p>
                      <p>{statusMessage}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-full-name"
                        className="block text-sm font-medium text-[#4B2E24]"
                      >
                        Full Name <span className="text-[#80583C]">*</span>
                      </label>
                      <input
                        id="contact-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                        placeholder="Your full name"
                        className={`w-full min-h-[44px] px-4 py-2.5 text-sm bg-[#F5EFE6] text-[#292725] placeholder:text-[#5C5550]/60 rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-[#4B2E24]/25 ${
                          errors.fullName
                            ? 'border-[#8A2C2C]'
                            : 'border-[#4B2E24]/20 focus:border-[#4B2E24]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="error-full-name" className="text-xs text-[#7A2323]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#4B2E24]"
                      >
                        Email Address <span className="text-[#80583C]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="you@example.com"
                        className={`w-full min-h-[44px] px-4 py-2.5 text-sm bg-[#F5EFE6] text-[#292725] placeholder:text-[#5C5550]/60 rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-[#4B2E24]/25 ${
                          errors.email
                            ? 'border-[#8A2C2C]'
                            : 'border-[#4B2E24]/20 focus:border-[#4B2E24]'
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" className="text-xs text-[#7A2323]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone Number (Optional) */}
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-[#4B2E24]"
                      >
                        Phone Number{' '}
                        <span className="text-xs font-normal text-[#5C5550]">(Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full min-h-[44px] px-4 py-2.5 text-sm bg-[#F5EFE6] text-[#292725] placeholder:text-[#5C5550]/60 rounded-md border border-[#4B2E24]/20 focus:border-[#4B2E24] focus:outline-none focus:ring-2 focus:ring-[#4B2E24]/25 transition-colors"
                      />
                    </div>

                    {/* Subject */}
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-subject"
                        className="block text-sm font-medium text-[#4B2E24]"
                      >
                        Subject <span className="text-[#80583C]">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        value={values.subject}
                        onChange={(e) => handleFieldChange('subject', e.target.value)}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'error-subject' : undefined}
                        placeholder="General enquiry, table visit, feedback..."
                        className={`w-full min-h-[44px] px-4 py-2.5 text-sm bg-[#F5EFE6] text-[#292725] placeholder:text-[#5C5550]/60 rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-[#4B2E24]/25 ${
                          errors.subject
                            ? 'border-[#8A2C2C]'
                            : 'border-[#4B2E24]/20 focus:border-[#4B2E24]'
                        }`}
                      />
                      {errors.subject && (
                        <p id="error-subject" className="text-xs text-[#7A2323]">
                          {errors.subject}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#4B2E24]"
                    >
                      Message <span className="text-[#80583C]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={values.message}
                      onChange={(e) => handleFieldChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      placeholder="Tell us how we can help make your next visit special..."
                      className={`w-full px-4 py-3 text-sm bg-[#F5EFE6] text-[#292725] placeholder:text-[#5C5550]/60 rounded-md border transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-[#4B2E24]/25 ${
                        errors.message
                          ? 'border-[#8A2C2C]'
                          : 'border-[#4B2E24]/20 focus:border-[#4B2E24]'
                      }`}
                    />
                    {errors.message && (
                      <p id="error-message" className="text-xs text-[#7A2323]">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-8 py-3 text-sm font-medium text-[#F5EFE6] bg-[#4B2E24] hover:bg-[#80583C] disabled:opacity-65 disabled:cursor-not-allowed rounded-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B2E24]"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <span>Send Message</span>
                      )}
                    </button>
                    <p className="text-xs text-[#5C5550]">
                      Your details are only used to reply to your enquiry.
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
