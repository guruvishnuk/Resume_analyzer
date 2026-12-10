import Navbar from "@/components/Navbar";
import ResumeAnalyzer from "@/components/ResumeAnalyzer";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Analyze Your Resume with AI
          </h1>

          <p className="mt-5 text-lg text-gray-600">
            Upload your resume and compare it with a job description to discover
            your strengths, missing skills, and improvement areas.
          </p>
        </div>

        <ResumeAnalyzer />
      </section>
    </main>
  );
}
