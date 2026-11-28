'use client';;
import { createContext, useContext, useLayoutEffect } from 'react';

// The registry exists before any effect runs, because children register in
// their effects and those run before the scene's own effect.
export function createGlassSceneRegistry() {
  const elements = new Set();
  const listeners = new Set();
  const notify = () => listeners.forEach((listener) => listener());

  return {
    elements,
    register(element) {
      elements.add(element);
      notify();

      return () => {
        elements.delete(element);
        notify();
      };
    },
    subscribe(listener) {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export const GlassSceneContext = createContext(null);

/**
 * Lets a glass element hand its material to the nearest GlassScene. Outside a
 * scene it does nothing. It registers before paint, so glass that mounts into
 * a live scene never shows its CSS material first.
 */
export function useGlassScenePane(ref, enabled = true) {
  const registry = useContext(GlassSceneContext);

  useLayoutEffect(() => {
    const element = ref.current;

    if (!registry || !enabled || !element) return;

    return registry.register(element);
  }, [enabled, ref, registry]);
}
