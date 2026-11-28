export function mergeRefs(...refs) {
  return (node) => {
    for (const ref of refs) {
      if (!ref) continue;

      if ('current' in ref) {
        try {
          ref.current = node;
        } catch {
          // Read-only refs cannot be assigned.
        }
      } else {
        ref(node);
      }
    }
  };
}
