import Navbar from "@/components/Navbar";
import ResumeAnalyzer from "@/components/ResumeAnalyzer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] text-[#1C1B18]">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl text-center animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#0F4C3A]/20 bg-[#0F4C3A]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E05A47]" />
            AI-Powered Career Fit
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#1C1B18] sm:text-5xl">
            Refine Your Resume with{" "}
            <span className="text-[#0F4C3A]">Precision</span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#5C5A52] sm:text-lg">
            Upload your PDF resume and compare it against any job description
            to uncover strengths, skill gaps, and actionable improvements.
          </p>
        </div>

        <div className="animate-fade-up-delay">
          <ResumeAnalyzer />
        </div>
      </section>
    </main>
  );
}
