import { Sparkles } from "lucide-react";

const navItems = ["How It Works", "Science", "About", "Resources", "FAQ"];

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-[100] bg-transparent">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-8 lg:px-10">
        {/* LEFT */}
        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center gap-4 text-[#121044]">
            <div className="grid size-11 shrink-0 place-items-center">
              <Sparkles className="size-5 text-[#6e43ff]" strokeWidth={1.6} />
            </div>
            <span className="font-serif text-[22px] font-semibold tracking-[0.24em]">HORMOSCALE</span>
          </a>
        </div>

        {/* CENTER */}
        <nav className="hidden items-center gap-14 text-[14px] font-semibold text-[#18134d] lg:flex">
          {navItems.map((item) => (
            <a key={item} href="#" className="transition hover:text-[#5b2fe8]">
              {item}
            </a>
          ))}
        </nav>

        {/* RIGHT */}
        <div className="hidden w-[220px] md:block" />
      </div>
    </header>
  );
}
