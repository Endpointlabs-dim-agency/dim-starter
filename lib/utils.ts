import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Drops repeated nav links (same href) and keeps the first. A page that
 *  lists the same route twice shows a duplicate menu item. */
export function uniqueByHref<T extends { href: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.href.replace(/\/+$/, "") || "/";
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
