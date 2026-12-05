import { ReactNode } from 'react';

/**
 * Accordion panel that stays in the DOM when closed (so the answer text is
 * always in the page for search engines) but is invisible to users and screen
 * readers until opened. Uses a CSS grid-rows transition — no JS animation.
 */
export function Collapsible({ open, id, children }: { open: boolean; id: string; children: ReactNode }) {
  return (
    <div
      id={id}
      className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-soft motion-reduce:transition-none ${
        open ? 'visible grid-rows-[1fr] opacity-100' : 'invisible grid-rows-[0fr] opacity-0'
      }`}
    >
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}
