import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-30 border-b border-[#E5E0D8] bg-[#F8F6F1]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#1C1B18]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F4C3A] text-sm font-bold text-[#F8F6F1] transition-transform duration-300 group-hover:scale-105">
            RA
          </span>
          <span>Resume Analyzer</span>
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-[#5C5A52]">
          <Link
            href="/"
            className="transition-colors duration-200 hover:text-[#0F4C3A]"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="transition-colors duration-200 hover:text-[#0F4C3A]"
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}
