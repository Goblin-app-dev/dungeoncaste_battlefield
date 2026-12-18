import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

interface Fit {
  cols: number;
  size: number;
}

/**
 * Fits every action tile inside the grid without scrolling. The column count that
 * yields the largest tile wins, so a wide panel lays the commands in one or two
 * rows while a narrow one stacks them; the tile shrinks before anything is clipped.
 */
export function useActionTileFit(count: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<Fit | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || count <= 0) return;

    let frame = 0;
    const measure = () => {
      const styles = getComputedStyle(el);
      const width =
        el.clientWidth - parseFloat(styles.paddingLeft || '0') - parseFloat(styles.paddingRight || '0');
      const height =
        el.clientHeight - parseFloat(styles.paddingTop || '0') - parseFloat(styles.paddingBottom || '0');
      if (width <= 0 || height <= 0) return;

      const gap = parseFloat(styles.columnGap) || 8;
      const rowGap = parseFloat(styles.rowGap) || gap;
      const maxTile = 112;
      let best: Fit = { cols: 1, size: 0 };
      for (let cols = 1; cols <= count; cols += 1) {
        const rows = Math.ceil(count / cols);
        const byWidth = (width - (cols - 1) * gap) / cols;
        const byHeight = (height - (rows - 1) * rowGap) / rows;
        const size = Math.min(maxTile, byWidth, byHeight);
        if (size > best.size + 0.5 || (Math.abs(size - best.size) <= 0.5 && cols > best.cols)) {
          best = { cols, size };
        }
      }
      const size = Math.max(24, Math.floor(best.size));
      setFit((prev) => (prev && prev.cols === best.cols && prev.size === size ? prev : { cols: best.cols, size }));
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return () => cancelAnimationFrame(frame);
    const observer = new ResizeObserver(schedule);
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [count]);

  const style = fit
    ? ({
        '--action-cols': fit.cols,
        '--action-tile': `${fit.size}px`,
      } as CSSProperties)
    : undefined;

  return { ref, style };
}
