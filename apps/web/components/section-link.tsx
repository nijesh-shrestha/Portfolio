"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

type SectionLinkProps = ComponentProps<typeof Link>;

function scrollToSection(hash: string) {
  const target = document.getElementById(hash);
  if (!target) return false;
  target.scrollIntoView({ behavior: "instant", block: "start" });
  return true;
}

function scrollWhenReady(hash: string, attempts = 100) {
  if (!scrollToSection(hash)) {
    if (attempts > 0) window.setTimeout(() => scrollWhenReady(hash, attempts - 1), 50);
    return;
  }

  // Layout can still shift while the destination page finishes rendering.
  window.setTimeout(() => scrollToSection(hash), 250);
  window.setTimeout(() => scrollToSection(hash), 600);
}

export function SectionLink({ href, onClick, ...props }: SectionLinkProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [path, hash] = typeof href === "string" ? href.split("#") : [];
  const targetPath = path || "/";

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (typeof href !== "string" || event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;

    if (!hash) {
      if (targetPath !== pathname) return;
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "instant" });
      if (window.location.hash) {
        window.history.replaceState(window.history.state, "", targetPath);
      }
      return;
    }

    event.preventDefault();

    if (targetPath !== pathname) {
      router.push(href, { scroll: false });
      scrollWhenReady(hash);
      return;
    }

    // Next.js does not re-scroll when the hash has not changed, so scrolling
    // ourselves keeps repeated clicks working.
    scrollToSection(hash);

    const nextHash = `#${hash}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(window.history.state, "", nextHash);
    }
  }

  return <Link {...props} href={href} onClick={handleClick} />;
}
