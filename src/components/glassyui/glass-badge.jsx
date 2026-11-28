import './styles/liquid.css';

import clsx from 'clsx';
import { forwardRef } from 'react';

export const GlassBadge = forwardRef(
  ({ children, className, dot = false, tone = 'neutral', ...props }, forwardedRef) => (
    <span ref={forwardedRef} data-tone={tone} className={clsx('lg-badge', className)} {...props}>
      {dot ? <span aria-hidden className="lg-badge-dot" /> : null}
      {children}
    </span>
  )
);

GlassBadge.displayName = 'GlassBadge';
