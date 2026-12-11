import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] text-[#1C1B18]">
      <Navbar />

      <section className="mx-auto max-w-4xl px-6 py-14 sm:py-20">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0F4C3A]/20 bg-[#0F4C3A]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E05A47]" />
            About The Project
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#1C1B18] sm:text-5xl">
            Built for Smarter{" "}
            <span className="text-[#0F4C3A]">Resume Reviews</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#5C5A52] sm:text-lg">
            AI Resume Analyzer helps job seekers compare their PDF resume
            against a target job description in seconds—highlighting strengths,
            skill gaps, and concrete ways to improve alignment.
          </p>
        </div>

        <div className="animate-fade-up-delay mt-12 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(28,27,24,0.12)] transition-transform duration-300 hover:-translate-y-0.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F4C3A]/10 text-sm font-bold text-[#0F4C3A]">
              01
            </span>
            <h2 className="mt-4 text-base font-semibold text-[#1C1B18]">
              PDF Text Extraction
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C5A52]">
              Extracts clean text from your uploaded PDF resume directly on the
              server without storing your personal files.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(28,27,24,0.12)] transition-transform duration-300 hover:-translate-y-0.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E05A47]/12 text-sm font-bold text-[#C84331]">
              02
            </span>
            <h2 className="mt-4 text-base font-semibold text-[#1C1B18]">
              AI Role Matching
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C5A52]">
              Evaluates your experience against the job description using
              Gemini to calculate a match score and pinpoint missing skills.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E5E0D8] bg-white p-6 shadow-[0_10px_30px_-18px_rgba(28,27,24,0.12)] transition-transform duration-300 hover:-translate-y-0.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#D9822B]/15 text-sm font-bold text-[#A85F18]">
              03
            </span>
            <h2 className="mt-4 text-base font-semibold text-[#1C1B18]">
              Actionable Feedback
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5C5A52]">
              Gives clear, practical suggestions so you can tailor your resume
              before applying.
            </p>
          </div>
        </div>

        <div className="mt-10 flex justify-start">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-3 text-sm font-semibold text-[#F8F6F1] shadow-[0_8px_20px_-6px_rgba(15,76,58,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B3B2D]"
          >
            Try the Analyzer
          </Link>
        </div>
      </section>
    </main>
  );
}
