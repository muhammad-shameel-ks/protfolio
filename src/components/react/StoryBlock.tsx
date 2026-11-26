import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface StoryBlockProps {
  eyebrow: string;
  heading: string;
  body: string;
  aside?: string;
  warm?: boolean;
  children?: React.ReactNode;
}

export default function StoryBlock({ eyebrow, heading, body, aside, warm, children }: StoryBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "start 0.35"]
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [32, 0]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity, y }}
      className={`py-20 md:py-28 px-6 md:px-12 lg:px-20 relative ${warm ? 'bg-surface-warm border-y border-border/70' : ''}`}
    >
      <div className="max-w-5xl mx-auto">
        <span className="font-[Silkscreen] text-[12px] text-accent tracking-widest uppercase">
          {eyebrow}
        </span>

        <h2 className="text-3xl md:text-[2.75rem] font-bold leading-[1.08] tracking-tight mt-3 mb-8 md:mb-10 max-w-3xl text-fg">
          {heading}
        </h2>

        <div className="grid md:grid-cols-12 gap-8 md:gap-10">
          <div className="md:col-span-7">
            <p className="text-base md:text-lg text-fg-muted font-light leading-[1.75]">
              {body}
            </p>
          </div>

          {aside && (
            <aside className="md:col-span-4 md:col-start-9 self-end">
              <p
                className="border-l-2 border-accent pl-4 text-[15px] md:text-base text-fg leading-relaxed"
                dangerouslySetInnerHTML={{ __html: aside }}
              />
            </aside>
          )}
        </div>

        {children && <div className="mt-10">{children}</div>}
      </div>
    </motion.section>
  );
}
