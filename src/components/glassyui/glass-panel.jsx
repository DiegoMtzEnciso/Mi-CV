'use client';;
import clsx from 'clsx';
import { forwardRef } from 'react';
import { GlassSurface } from './glass-surface';

// Shape, spacing and elevation live in liquid.css, below Tailwind utilities.
const VARIANT_CLASS = {
  panel: 'lg-panel--panel',
  card: 'lg-panel--card',
  pill: 'lg-panel--pill',
};

export const GlassPanel = forwardRef((
  {
    className,
    variant = 'panel',
    elevation = 'base',
    interactive = false,
    lens,
    preset = variant === 'pill' ? 'control' : 'standard',
    refraction = preset === 'showcase' ? 'strong' : 'none',
    refractionBackground,
    refractionBackgroundSpace,
    refractionDisplacement,
    ...rest
  },
  forwardedRef,
) => {
  return (
    <GlassSurface
      ref={forwardedRef}
      interactive={interactive}
      lens={lens}
      preset={preset}
      refraction={refraction}
      refractionBackground={refractionBackground}
      refractionBackgroundSpace={refractionBackgroundSpace}
      refractionDisplacement={refractionDisplacement}
      className={clsx(
        VARIANT_CLASS[variant],
        elevation === 'raised' && 'lg-panel--raised',
        className,
      )}
      {...rest}
    />
  );
});

GlassPanel.displayName = 'GlassPanel';
