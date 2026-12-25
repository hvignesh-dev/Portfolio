import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** The section in the middle of the screen, among the given ids. */
export function useActiveSection(items: { id: string }[]) {
  const pathname = usePathname();
  const [active, setActive] = useState<string>();

  useEffect(() => {
    setActive(undefined);
    if (pathname !== "/") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? undefined : current;
          });
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items, pathname]);

  return active;
}
