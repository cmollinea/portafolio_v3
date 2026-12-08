import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { myProjects } from '../../constants';
import { stack } from '../../constants';

export function ProjectsList() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [body, setBody] = useState<HTMLElement | undefined>();

  useEffect(() => {
    setBody(document.body);
  }, []);

  useEffect(() => {
    if (!body) return;
    body.style.overflow = openIndex !== null ? 'hidden' : '';
  }, [openIndex, body]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenIndex(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex]);

  const info = openIndex !== null ? myProjects[openIndex] : null;

  return (
    <>
      <ul className='border-t border-border'>
        {myProjects.map((project, index) => (
          <li key={project.title} className='border-b border-border'>
            <button
              type='button'
              onClick={() => setOpenIndex(index)}
              aria-haspopup='dialog'
              className='group flex w-full items-center gap-4 py-4 text-left'
            >
              <span className='min-w-0 flex-1'>
                <span className='flex flex-wrap items-center gap-x-3 gap-y-1'>
                  <span className='text-[15px] font-medium text-foreground transition-colors duration-200 group-hover:text-primary-ink'>
                    {project.title}
                  </span>
                  <span
                    aria-hidden='true'
                    className='flex items-center gap-1.5 opacity-60 transition-opacity duration-200 group-hover:opacity-100'
                  >
                    {project.stackIndex.slice(0, 3).map((si) => {
                      const icon = stack[si].component;
                      return (
                        <span key={si} className='block'>
                          {icon({ className: 'h-3 w-3' })}
                        </span>
                      );
                    })}
                  </span>
                </span>
                <span className='mt-0.5 block truncate pr-4 text-sm text-muted'>
                  {project.description}
                </span>
              </span>

              <span
                aria-hidden='true'
                className='shrink-0 select-none font-mono text-xs text-muted transition-colors duration-200 group-hover:text-primary-ink'
              >
                Details +
              </span>
            </button>
          </li>
        ))}
      </ul>

      {body &&
        createPortal(
          <AnimatePresence>
            {info && openIndex !== null && (
              <motion.div
                key={info.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { delay: 0.12 } }}
                className='fixed inset-0 z-50 flex items-center justify-center bg-background/70 p-4 backdrop-blur-md sm:p-6'
                onClick={() => setOpenIndex(null)}
              >
                <motion.div
                  role='dialog'
                  aria-modal='true'
                  aria-label={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{
                    opacity: 0,
                    y: 20,
                    transition: { delay: 0, duration: 0.12 }
                  }}
                  transition={{ ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
                  className='relative flex max-h-full w-full max-w-3xl flex-col overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl md:flex-row'
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Image */}
                  <div className='relative aspect-video w-full shrink-0 overflow-hidden bg-tint md:aspect-auto md:w-72 xl:w-80'>
                    <img
                      src={info.image.src}
                      width={info.image.width}
                      height={info.image.height}
                      alt={`Screenshot of ${info.title}`}
                      className='h-full w-full object-cover'
                    />
                  </div>

                  {/* Info */}
                  <div className='flex flex-1 flex-col gap-4 p-6 md:p-8'>
                    <div>
                      <a
                        href={info.live}
                        rel='noopener nofollow'
                        target='_blank'
                        className='group/link flex w-fit items-center gap-1.5 pr-8 font-display text-2xl font-semibold tracking-tight text-foreground transition-colors duration-200 hover:text-primary-ink'
                      >
                        {info.title}
                        <span aria-hidden='true' className='text-sm text-muted group-hover/link:text-primary-ink'>
                          ↗
                        </span>
                      </a>

                      <div
                        aria-hidden='true'
                        className='mt-3 flex flex-wrap items-center gap-1.5'
                      >
                        {info.stackIndex.map((si) => {
                          const icon = stack[si].component;
                          return (
                            <span
                              key={si}
                              className='flex items-center justify-center rounded-lg border border-border bg-tint p-1.5'
                            >
                              {icon({ className: 'h-4 w-4' })}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    <p className='flex-1 text-[15px] leading-relaxed text-muted'>
                      {info.description}
                    </p>

                    <a
                      href={info.github}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='inline-flex w-fit items-center gap-2 text-sm font-medium text-primary-ink underline-offset-4 hover:underline'
                    >
                      <svg
                        aria-hidden='true'
                        xmlns='http://www.w3.org/2000/svg'
                        width='14'
                        height='14'
                        viewBox='0 0 24 24'
                        fill='currentColor'
                      >
                        <path d='M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' />
                      </svg>
                      View code
                    </a>
                  </div>

                  {/* Close button */}
                  <button
                    type='button'
                    aria-label='Close'
                    className='absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-sm text-muted transition-colors duration-200 hover:text-foreground'
                    onClick={() => setOpenIndex(null)}
                  >
                    ✕
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          body
        )}
    </>
  );
}
