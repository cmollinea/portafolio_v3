import {
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState
} from 'react';
import emailjs from '@emailjs/browser';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { whatsapp } from '../../constants/contact';

type Status = 'idle' | 'sending' | 'sent' | 'failed';
type Field = 'name' | 'email' | 'message';
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const MAX_MESSAGE = 1000;
const MIN_MESSAGE = 10;
const emptyValues: Values = { name: '', email: '', message: '' };

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Enter your name.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Enter an email address like name@example.com.';
  }
  if (values.message.trim().length < MIN_MESSAGE) {
    errors.message = `Write a message of at least ${MIN_MESSAGE} characters.`;
  }
  return errors;
}

/**
 * The email template only reads one parameter, `message`, so the name and
 * the reply address travel inside it.
 */
function composeMessage(values: Values) {
  return `From: ${values.name.trim()}\nReply to: ${values.email.trim()}\n\n${values.message.trim()}`;
}

const fieldClass =
  'w-full rounded-xl border border-border bg-tint px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted transition-colors duration-150 focus:border-foreground focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-[var(--primary)] aria-[invalid=true]:border-[var(--danger)]';

function Form({ children }: { children?: ReactNode }) {
  const formRef = useRef<HTMLFormElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const doneRef = useRef<HTMLButtonElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [values, setValues] = useState<Values>(emptyValues);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [body, setBody] = useState<null | HTMLElement>(null);

  const reduceMotion = useReducedMotion();
  const id = useId();
  const errors = validate(values);
  const shown = (field: Field) =>
    submitted || touched[field] ? errors[field] : undefined;

  useEffect(() => {
    setBody(document.body);
  }, []);

  // While the dialog is open the page behind it does not scroll, and focus
  // goes back to the button that opened it afterwards.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const trigger = triggerRef.current;
    return () => {
      document.body.style.overflow = previous;
      trigger?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    if (status === 'sent') doneRef.current?.focus();
    else if (status === 'idle') firstFieldRef.current?.focus();
  }, [isOpen, status === 'sent']);

  const open = () => {
    if (status === 'sent') reset();
    setIsOpen(true);
  };
  const close = () => setIsOpen(false);

  const reset = () => {
    setValues(emptyValues);
    setTouched({});
    setSubmitted(false);
    setStatus('idle');
  };

  const set = (field: Field, value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== 'Tab' || !dialogRef.current) return;
    // Keep Tab inside the dialog while it is open.
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([type="hidden"]), textarea'
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const sendEmail = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);

    const firstInvalid = (['name', 'email', 'message'] as Field[]).find(
      (field) => errors[field]
    );
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[data-field="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setStatus('sending');

    emailjs
      .sendForm(
        'service_e9w0kwi',
        'template_yc9r5a7',
        formRef.current as HTMLFormElement,
        'XE6Ik-xKdueAIp44K'
      )
      .then(
        () => setStatus('sent'),
        () => setStatus('failed')
      );
  };

  const sending = status === 'sending';
  const titleId = `${id}-title`;
  const introId = `${id}-intro`;

  return (
    <>
      <div className='flex flex-wrap gap-3'>
        <button
          ref={triggerRef}
          type='button'
          onClick={open}
          aria-haspopup='dialog'
          className='btn-primary'
        >
          Send a message
        </button>
        {children}
      </div>

      {body &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                key='form-overlay'
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className='message-overlay fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6'
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) close();
                }}
              >
                <motion.div
                  ref={dialogRef}
                  role='dialog'
                  aria-modal='true'
                  aria-labelledby={titleId}
                  aria-describedby={introId}
                  onKeyDown={onKeyDown}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 24, transition: { duration: 0.15 } }
                  }
                  transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.35 }}
                  className='message-dialog flex max-h-[100dvh] w-full flex-col overflow-y-auto rounded-t-2xl border border-border bg-card sm:max-w-[32rem] sm:rounded-2xl'
                >
                  <div className='flex items-start justify-between gap-4 border-b border-dashed border-line px-5 pb-5 pt-5 sm:px-7 sm:pt-6'>
                    <div>
                      <h2
                        id={titleId}
                        className='display text-[1.6rem] font-semibold'
                      >
                        {status === 'sent' ? 'Message sent' : 'Send a message'}
                      </h2>
                      <p id={introId} className='mt-2 text-[13px] text-muted'>
                        {status === 'sent'
                          ? 'It is in my inbox now.'
                          : 'It goes straight to my email. I reply within 24 hours.'}
                      </p>
                    </div>
                    <button
                      type='button'
                      aria-label='Close'
                      onClick={close}
                      className='-mr-1.5 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors duration-150 hover:bg-tint hover:text-foreground'
                    >
                      <svg
                        aria-hidden='true'
                        width='14'
                        height='14'
                        viewBox='0 0 14 14'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='1.5'
                        strokeLinecap='round'
                      >
                        <path d='M2 2l10 10M12 2L2 12' />
                      </svg>
                    </button>
                  </div>

                  {status === 'sent' ? (
                    <div className='px-5 pb-6 pt-6 sm:px-7 sm:pb-7'>
                      <div role='status' className='flex items-start gap-3.5'>
                        <span className='mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-on-primary'>
                          <svg
                            aria-hidden='true'
                            width='14'
                            height='14'
                            viewBox='0 0 14 14'
                            fill='none'
                            stroke='currentColor'
                            strokeWidth='2'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                          >
                            <path d='M2.5 7.5l3 3 6-6.5' />
                          </svg>
                        </span>
                        <p className='text-sm leading-relaxed'>
                          Thanks, {values.name.trim()}. I will write back to{' '}
                          <span className='font-medium [overflow-wrap:anywhere]'>
                            {values.email.trim()}
                          </span>{' '}
                          within 24 hours.
                        </p>
                      </div>
                      <div className='mt-7 flex flex-wrap justify-end gap-2.5'>
                        <button
                          type='button'
                          onClick={reset}
                          className='btn-quiet'
                        >
                          Send another
                        </button>
                        <button
                          ref={doneRef}
                          type='button'
                          onClick={close}
                          className='btn-primary'
                        >
                          Done
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form
                      ref={formRef}
                      noValidate
                      onSubmit={sendEmail}
                      className='flex flex-col gap-4 px-5 pb-5 pt-5 sm:px-7 sm:pb-7'
                    >
                      {/* The only value the email service receives. */}
                      <input
                        type='hidden'
                        name='message'
                        value={composeMessage(values)}
                        readOnly
                      />

                      <div className='grid gap-4 sm:grid-cols-2'>
                        <div>
                          <label htmlFor={`${id}-name`} className='field-label'>
                            Your name
                          </label>
                          <input
                            ref={firstFieldRef}
                            id={`${id}-name`}
                            data-field='name'
                            type='text'
                            autoComplete='name'
                            value={values.name}
                            readOnly={sending}
                            aria-invalid={Boolean(shown('name'))}
                            aria-describedby={
                              shown('name') ? `${id}-name-error` : undefined
                            }
                            onChange={(e) => set('name', e.target.value)}
                            onBlur={() =>
                              setTouched((t) => ({ ...t, name: true }))
                            }
                            className={fieldClass}
                          />
                          {shown('name') && (
                            <p id={`${id}-name-error`} className='field-error'>
                              {shown('name')}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor={`${id}-email`}
                            className='field-label'
                          >
                            Your email
                          </label>
                          <input
                            id={`${id}-email`}
                            data-field='email'
                            type='email'
                            inputMode='email'
                            autoComplete='email'
                            placeholder='name@example.com'
                            value={values.email}
                            readOnly={sending}
                            aria-invalid={Boolean(shown('email'))}
                            aria-describedby={
                              shown('email') ? `${id}-email-error` : undefined
                            }
                            onChange={(e) => set('email', e.target.value)}
                            onBlur={() =>
                              setTouched((t) => ({ ...t, email: true }))
                            }
                            className={fieldClass}
                          />
                          {shown('email') && (
                            <p id={`${id}-email-error`} className='field-error'>
                              {shown('email')}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <div className='flex items-baseline justify-between gap-3'>
                          <label
                            htmlFor={`${id}-message`}
                            className='field-label'
                          >
                            Message
                          </label>
                          <span className='text-[11px] text-muted'>
                            {values.message.length}/{MAX_MESSAGE}
                          </span>
                        </div>
                        <textarea
                          id={`${id}-message`}
                          data-field='message'
                          rows={5}
                          maxLength={MAX_MESSAGE}
                          placeholder='What are you building, and how can I help?'
                          value={values.message}
                          readOnly={sending}
                          aria-invalid={Boolean(shown('message'))}
                          aria-describedby={
                            shown('message') ? `${id}-message-error` : undefined
                          }
                          onChange={(e) => set('message', e.target.value)}
                          onBlur={() =>
                            setTouched((t) => ({ ...t, message: true }))
                          }
                          className={`${fieldClass} resize-none leading-relaxed`}
                        />
                        {shown('message') && (
                          <p id={`${id}-message-error`} className='field-error'>
                            {shown('message')}
                          </p>
                        )}
                      </div>

                      {status === 'failed' && (
                        <div role='alert' className='form-alert'>
                          <p className='font-medium'>
                            The message was not sent.
                          </p>
                          <p className='mt-1'>
                            Check your connection and send it again, or write
                            to me on{' '}
                            <a
                              href={whatsapp.href}
                              target='_blank'
                              rel='noopener noreferrer'
                              className='underline underline-offset-4'
                            >
                              WhatsApp ({whatsapp.display})
                            </a>
                            . Your text is still here.
                          </p>
                        </div>
                      )}

                      <div className='mt-1 flex flex-wrap items-center justify-end gap-2.5'>
                        <button
                          type='button'
                          onClick={close}
                          className='btn-quiet'
                        >
                          Cancel
                        </button>
                        <button
                          type='submit'
                          disabled={sending}
                          className='btn-primary min-w-[9.5rem] disabled:cursor-progress disabled:opacity-70'
                        >
                          {sending ? (
                            <>
                              <svg
                                aria-hidden='true'
                                className='h-3.5 w-3.5 animate-spin'
                                fill='none'
                                viewBox='0 0 24 24'
                              >
                                <circle
                                  className='opacity-25'
                                  cx='12'
                                  cy='12'
                                  r='10'
                                  stroke='currentColor'
                                  strokeWidth='4'
                                />
                                <path
                                  className='opacity-75'
                                  fill='currentColor'
                                  d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z'
                                />
                              </svg>
                              Sending…
                            </>
                          ) : status === 'failed' ? (
                            'Send again'
                          ) : (
                            'Send message'
                          )}
                        </button>
                      </div>
                    </form>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          body
        )}
    </>
  );
}

export default Form;
