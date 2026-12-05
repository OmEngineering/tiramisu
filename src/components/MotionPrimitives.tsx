import { ReactNode } from 'react';
import { m, useReducedMotion, Variants } from 'framer-motion';

export const SOFT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function FadeInUp({
  children,
  className = '',
  delay = 0,
  y = 18,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <m.div
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduce ? 0.2 : 0.7, delay: reduce ? 0 : delay, ease: SOFT_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerContainer({
  children,
  className = '',
  stagger = 0.09,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
}) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : stagger } },
  };

  return (
    <m.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      className={className}
    >
      {children}
    </m.div>
  );
}

export function StaggerItem({
  children,
  className = '',
  as = 'div',
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  /** Render as <article> for self-contained items such as product cards */
  as?: 'div' | 'article';
}) {
  const reduce = useReducedMotion();

  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.2 : 0.65, ease: SOFT_EASE },
    },
  };

  const Tag = as === 'article' ? m.article : m.div;

  return (
    <Tag id={id} variants={variants} className={className}>
      {children}
    </Tag>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  children?: ReactNode;
}) {
  const alignment = align === 'center' ? 'mx-auto items-center text-center' : 'items-start text-left';

  return (
    <FadeInUp className={`flex max-w-2xl flex-col ${alignment}`}>
      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-gold-deep">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-balance font-serif text-[2rem] font-medium leading-[1.12] text-espresso sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <span className="mt-5 h-px w-12 bg-gold" aria-hidden="true" />
      {description && (
        <p className="mt-5 text-sm leading-relaxed text-charcoal sm:text-base">{description}</p>
      )}
      {children}
    </FadeInUp>
  );
}

/** Small tag used to flag temporary / placeholder content. */
export function PlaceholderBadge({
  children = 'Temporary',
  className = '',
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-sm border border-gold/50 bg-cream px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-gold-deep ${className}`}
    >
      {children}
    </span>
  );
}
