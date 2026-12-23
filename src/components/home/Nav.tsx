"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Banknote, Bot, Briefcase, ChartNoAxesColumn, FlaskConical, Mail, Truck, type LucideIcon } from "lucide-react";
import { site } from "@/lib/site";

const links: { label: string; id?: string; icon: LucideIcon }[] = [
  { label: "Payroll", id: "payroll", icon: Banknote },
  { label: "Logistics", id: "logistics", icon: Truck },
  { label: "AI", id: "ai", icon: Bot },
  { label: "Data", id: "data", icon: ChartNoAxesColumn },
  { label: "Career", id: "career", icon: Briefcase },
  { label: "Lab", icon: FlaskConical },
  { label: "Contact", id: "contact", icon: Mail },
];

const JUMP = "sectionjump";

/**
 * Same-page jumps are handled here rather than by the router, which waits for a
 * page request first and drops quick repeat clicks.
 */
function jump(e: React.MouseEvent, id: string) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  if (id === "top") window.scrollTo(0, 0);
  else target.scrollIntoView();
  history.pushState(null, "", id === "top" ? window.location.pathname : `#${id}`);
  window.dispatchEvent(new CustomEvent(JUMP, { detail: id }));
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
}

/** An in-page link that behaves like the ones in the header. */
export function JumpLink({ id, ...props }: { id: string } & React.ComponentProps<"a">) {
  return <a {...props} href={`#${id}`} onClick={(e) => jump(e, id)} />;
}

export function Brand() {
  return (
    <Link href="/" className="brand" onClick={(e) => jump(e, "top")}>
      <span className="mono" aria-hidden="true">AM</span>
      {site.name}
    </Link>
  );
}

export function Nav() {
  const inLab = usePathname().startsWith("/apps");
  const [active, setActive] = useState("");

  useEffect(() => {
    if (inLab) return;
    const mark = (id: string) => {
      setActive(id);
      // The header takes on the colour of the chapter being read.
      const header = document.querySelector<HTMLElement>(".top");
      if (header) header.dataset.area = document.getElementById(id)?.dataset.area ?? "all";
    };
    const onJump = (e: Event) => mark((e as CustomEvent<string>).detail);
    const seen = new IntersectionObserver(
      (hits) => hits.filter((h) => h.isIntersecting).forEach((h) => mark(h.target.id)),
      { rootMargin: "-40% 0px -59% 0px" },
    );
    document.querySelectorAll("main > section[id]").forEach((s) => seen.observe(s));
    window.addEventListener(JUMP, onJump);
    return () => {
      seen.disconnect();
      window.removeEventListener(JUMP, onJump);
    };
  }, [inLab]);

  return (
    <nav className="mainnav" aria-label="Main">
      {links.map(({ label, id, icon: Icon }) => {
        const current = id ? !inLab && active === id : inLab;
        return (
          <Link
            key={label}
            href={id ? `/#${id}` : "/apps"}
            aria-current={current ? (id ? "location" : "page") : undefined}
            onClick={id ? (e) => jump(e, id) : undefined}
          >
            <Icon size={20} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
