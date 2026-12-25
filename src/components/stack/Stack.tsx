"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { layers, type LayerId } from "@/lib/layers";
import { Engraving } from "./engravings";
import styles from "./stack.module.css";

/** Height of each sheet in the stack, in sheet widths from the middle. */
const CLOSED = [-0.33, 0, 0.33];
/** The same for the two sheets left behind when one is facing the visitor. */
const LEFT_BEHIND = [0.38, 0.47];
/** How far the stack turns towards the pointer, in degrees. */
const MAX_TILT = 5;

/** The sheet whose skills are being read, if any. */
function useCurrentLayer(stage: React.RefObject<HTMLDivElement | null>) {
  const [current, setCurrent] = useState<LayerId>();

  useEffect(() => {
    const groups =
      stage.current
        ?.closest("[data-story]")
        ?.querySelectorAll<HTMLElement>("[data-layer]") ?? [];
    if (groups.length === 0) return;

    let observers: IntersectionObserver[] = [];
    const disconnect = () => observers.forEach((o) => o.disconnect());
    // The group crossing this line, in percent from the top of the screen, is
    // the current one. On narrow screens the skills pass below the stack.
    const wide = window.matchMedia("(min-width: 64rem)");
    const observe = () => {
      disconnect();
      const line = wide.matches ? 50 : 74;
      const crossing = new IntersectionObserver(
        (entries) => {
          const inside = entries.find((entry) => entry.isIntersecting);
          if (!inside) return;
          setCurrent((inside.target as HTMLElement).dataset.layer as LayerId);
        },
        { rootMargin: `-${line}% 0px -${100 - line}% 0px` },
      );
      groups.forEach((group) => crossing.observe(group));

      // Close the stack while the first group is still below the line. This
      // looks at everything above the line, however far, so that it also
      // notices a jump from the end of the page back to the top.
      const reached = new IntersectionObserver(
        (entries) => {
          if (!entries[entries.length - 1].isIntersecting) setCurrent(undefined);
        },
        { rootMargin: `99999px 0px -${100 - line}% 0px` },
      );
      reached.observe(groups[0]);
      observers = [crossing, reached];
    };
    observe();
    wide.addEventListener("change", observe);
    return () => {
      wide.removeEventListener("change", observe);
      disconnect();
    };
  }, [stage]);

  return current;
}

/** Turn the stack a little towards the pointer, with some weight to it. */
function useTilt(scene: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const allowed = window.matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let target = { x: 0, y: 0 };
    let now = { x: 0, y: 0 };

    const step = () => {
      now = {
        x: now.x + (target.x - now.x) * 0.08,
        y: now.y + (target.y - now.y) * 0.08,
      };
      scene.current?.style.setProperty("--tilt-x", `${now.x.toFixed(3)}deg`);
      scene.current?.style.setProperty("--tilt-y", `${now.y.toFixed(3)}deg`);
      const left = Math.abs(target.x - now.x) + Math.abs(target.y - now.y);
      frame = left > 0.01 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (!allowed.matches || event.pointerType !== "mouse") return;
      target = {
        x: (0.5 - event.clientY / window.innerHeight) * MAX_TILT,
        y: (event.clientX / window.innerWidth - 0.5) * MAX_TILT * 2,
      };
      if (!frame) frame = requestAnimationFrame(step);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [scene]);
}

/**
 * Three glass sheets, one for each layer of a web app. The sheet whose skills
 * are on screen swings up to face the visitor.
 *
 * It is plain HTML and CSS 3D transforms: sharp at any size, there at first
 * paint, and still a complete picture without JavaScript.
 */
export function Stack() {
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const current = useCurrentLayer(stage);
  useTilt(scene);

  const behind = layers.filter((layer) => layer !== current);
  const height = (layer: LayerId, index: number) =>
    current ? LEFT_BEHIND[behind.indexOf(layer)] : CLOSED[index];

  return (
    <div ref={stage} className={styles.stage} aria-hidden="true">
      <div ref={scene} className={styles.scene}>
        {layers.map((layer, index) => (
          <div
            key={layer}
            className={styles.sheet}
            data-pose={
              !current ? "stacked" : layer === current ? "facing" : "behind"
            }
            style={
              {
                "--color": `var(--layer-${layer})`,
                "--engraving": `var(--engraving-${layer})`,
                "--y": height(layer, index) ?? 0,
                "--drop": CLOSED[index],
              } as CSSProperties
            }
          >
            <div className={styles.left} />
            <div className={styles.front} />
            <div className={styles.face}>
              <Engraving layer={layer} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
