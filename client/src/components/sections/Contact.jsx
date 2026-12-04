import { useRef, useState } from 'react';
import { profile } from '../../data/profile';
import { api, fieldErrors } from '../../lib/api';
import { useToast } from '../../context/ToastContext';
import FormField from '../FormField';
import Reveal from '../Reveal';
import SectionHeading from '../SectionHeading';
import SocialLinks from '../SocialLinks';
import { MailIcon, SendIcon } from '../Icons';

const EMPTY_FORM = { name: '', email: '', content: '' };
const MAX_CONTENT = 2000;

// Aturan sama dengan validasi di server (models/message.js)
function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Name is required';
  else if (values.name.trim().length > 100) errors.name = 'Name must be at most 100 characters';

  if (!values.email.trim()) errors.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Invalid email format';

  const contentLength = values.content.trim().length;
  if (contentLength < 10) errors.content = 'Message must be at least 10 characters';
  else if (contentLength > MAX_CONTENT) errors.content = `Message must be at most ${MAX_CONTENT} characters`;

  return errors;
}

export default function Contact() {
  const showToast = useToast();
  const formRef = useRef(null);
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleChange = (event) => {
    const nextValues = { ...values, [event.target.name]: event.target.value };
    setValues(nextValues);
    // Setelah percobaan kirim pertama, validasi ulang setiap kali mengetik
    if (hasSubmitted) setErrors(validate(nextValues));
  };

  const focusFirstError = (errorsByField) => {
    const firstField = Object.keys(EMPTY_FORM).find((field) => errorsByField[field]);
    if (firstField) formRef.current.elements[firstField].focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setHasSubmitted(true);

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      focusFirstError(validationErrors);
      return;
    }

    setIsSending(true);
    try {
      await api('/messages', { method: 'POST', body: values });
      showToast('Message sent. Thank you, I will get back to you soon!');
      setValues(EMPTY_FORM);
      setErrors({});
      setHasSubmitted(false);
    } catch (error) {
      // Tampilkan error validasi dari server di field yang sesuai
      const serverErrors = fieldErrors(error);
      setErrors(serverErrors);
      focusFirstError(serverErrors);
      showToast(error.message, 'error');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-zinc-50 py-20 md:py-28 dark:bg-zinc-900/40">
      <div className="container-page grid gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16">
        <div>
          <SectionHeading
            id="contact-title"
            eyebrow="Contact"
            title="Let's work together"
            description="Have an opening or want to discuss a project? Send a message, I usually reply within 24 hours."
          />
          <Reveal>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 text-lg font-medium"
            >
              <span className="grid size-11 place-items-center rounded-full bg-accent-600 text-white transition group-hover:scale-105">
                <MailIcon />
              </span>
              <span className="underline-offset-4 group-hover:underline">{profile.email}</span>
            </a>
            <SocialLinks className="mt-6 -ml-2" />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="card space-y-5 p-6 shadow-sm md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <FormField
                label="Name"
                name="name"
                value={values.name}
                onChange={handleChange}
                error={errors.name}
                autoComplete="name"
                placeholder="Your name"
              />
              <FormField
                label="Email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                error={errors.email}
                autoComplete="email"
                placeholder="name@company.com"
              />
            </div>
            <FormField
              as="textarea"
              label="Message"
              name="content"
              rows={5}
              value={values.content}
              onChange={handleChange}
              error={errors.content}
              maxLength={MAX_CONTENT}
              placeholder="Hi, I'm interested in your profile for the position of..."
              className="resize-y"
            />
            <div className="flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-muted text-xs">
                {values.content.length}/{MAX_CONTENT} characters
              </p>
              <button type="submit" disabled={isSending} className="btn btn-primary !px-7 !py-3">
                {isSending ? (
                  <>
                    <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send message <SendIcon className="size-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
