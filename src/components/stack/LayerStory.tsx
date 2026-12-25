import type { ReactNode } from "react";
import { Stack } from "./Stack";

/**
 * Keeps the stack in view while the skills scroll past it: beside them on wide
 * screens, above them on narrow ones. `intro` comes before both.
 */
export function LayerStory({
  intro,
  children,
}: {
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div
      data-story
      className="gutter [--stage:min(46svh,24rem)] lg:grid lg:grid-cols-2 lg:gap-x-12 lg:[--stage:0px]"
    >
      {intro && <div className="lg:col-start-1">{intro}</div>}
      <div className="contents lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:block">
        <div className="bg-ground after:from-ground sticky top-(--header) z-10 h-(--stage) after:absolute after:inset-x-0 after:top-full after:h-8 after:bg-linear-to-b after:to-transparent max-lg:[@media(max-height:36rem)]:static lg:h-[calc(100svh-var(--header))] lg:max-h-[62rem] lg:min-h-[34rem] lg:after:hidden">
          <Stack />
        </div>
      </div>
      <div className="lg:col-start-1">{children}</div>
    </div>
  );
}
