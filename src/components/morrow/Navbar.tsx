import { ORDEXE_BRAND, ORDEXE_NAV_LINKS } from "@/data/morrow";

export default function Navbar() {
  return (
    <header className="nav fixed inset-x-0 top-0 z-6 grid h-[60px] min-[820px]:h-[76px] grid-cols-[1fr_auto] min-[820px]:grid-cols-[1fr_auto_1fr] items-center px-[var(--edge)] text-[14px] min-[820px]:text-[15px] text-ink transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)]">
      <a
        className="name font-serif text-[23px] min-[820px]:text-[25px] leading-none tracking-[-0.035em] transition-[color,opacity] duration-300"
        href="#top"
      >
        {ORDEXE_BRAND.name}
      </a>
      <nav className="hidden min-[820px]:flex gap-[32px]">
        {ORDEXE_NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="leading-[36px] transition-[color,opacity] duration-300 hover:opacity-60"
          >
            {link.label}
          </a>
        ))}
      </nav>
      <a
        className="start justify-self-end rounded-[11px] font-medium leading-[36px] transition-[color,background,padding,opacity] duration-[400ms,400ms,400ms,250ms] hover:opacity-60"
        href="#pricing"
      >
        Get Started
      </a>
    </header>
  );
}
