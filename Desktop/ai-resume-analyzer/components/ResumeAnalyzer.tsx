"use client";

import { useState } from "react";
import ResumeUpload from "@/components/ResumeUpload";

interface AnalysisResult {
  matchScore: number;
  strengths: string[];
  missingSkills: string[];
  suggestions: string[];
}

export default function ResumeAnalyzer() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = async () => {
    setError("");
    setResult(null);

    if (!resumeFile) {
      setError("Please upload your resume in PDF format.");
      return;
    }

    if (!jobDescription.trim()) {
      setError("Please paste a job description to compare against.");
      return;
    }

    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append("resume", resumeFile);
      formData.append("jobDescription", jobDescription.trim());

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to analyze resume.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred."
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="mt-12 space-y-8">
      <div className="grid gap-6 rounded-3xl border border-[#E5E0D8] bg-white p-6 shadow-[0_12px_36px_-18px_rgba(28,27,24,0.12)] sm:p-8 lg:grid-cols-2">
        <div className="flex flex-col justify-between space-y-3">
          <div>
            <h2 className="text-base font-semibold text-[#1C1B18]">
              1. Upload Resume
            </h2>
            <p className="mt-1 text-sm text-[#5C5A52]">
              We extract your resume text securely to evaluate role alignment.
            </p>
          </div>
          <ResumeUpload
            selectedFile={resumeFile}
            onFileSelect={setResumeFile}
          />
        </div>

        <div className="flex flex-col space-y-3">
          <div>
            <h2 className="text-base font-semibold text-[#1C1B18]">
              2. Target Job Description
            </h2>
            <p className="mt-1 text-sm text-[#5C5A52]">
              Paste the role requirements, skills, and responsibilities.
            </p>
          </div>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            rows={7}
            className="w-full flex-1 resize-none rounded-2xl border border-[#D5CEC2] bg-[#FAF8F4] p-4 text-sm text-[#1C1B18] placeholder-[#8A867B] transition-all duration-200 focus:border-[#0F4C3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
          />
        </div>
      </div>

      {error && (
        <div className="animate-scale-in rounded-2xl border border-[#E05A47]/30 bg-[#E05A47]/10 px-4 py-3 text-sm font-medium text-[#B83B2A]">
          {error}
        </div>
      )}

      <div className="flex justify-center">
        <button
          type="button"
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="inline-flex items-center gap-2.5 rounded-full bg-[#0F4C3A] px-8 py-3.5 text-sm font-semibold text-[#F8F6F1] shadow-[0_8px_20px_-6px_rgba(15,76,58,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#0B3B2D] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {isAnalyzing ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#F8F6F1]/30 border-t-[#F8F6F1]" />
              Analyzing Resume...
            </>
          ) : (
            "Analyze Resume"
          )}
        </button>
      </div>

      {result && (
        <div className="animate-fade-up space-y-6 rounded-3xl border border-[#E5E0D8] bg-white p-6 shadow-[0_12px_36px_-18px_rgba(28,27,24,0.12)] sm:p-8">
          <div className="flex flex-col gap-4 border-b border-[#E5E0D8] pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                Analysis Complete
              </span>
              <h3 className="mt-1 text-2xl font-bold text-[#1C1B18]">
                Role Match Score
              </h3>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-40 overflow-hidden rounded-full bg-[#EFECE5] p-1">
                <div
                  className="h-2.5 rounded-full bg-[#0F4C3A] transition-all duration-700 ease-out"
                  style={{ width: `${Math.min(100, Math.max(0, result.matchScore))}%` }}
                />
              </div>
              <span className="text-3xl font-bold text-[#0F4C3A]">
                {result.matchScore}%
              </span>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#0F4C3A]/15 bg-[#0F4C3A]/5 p-5 transition-transform duration-300 hover:-translate-y-0.5">
              <h4 className="text-sm font-semibold text-[#0F4C3A]">
                Key Strengths
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#1C1B18]">
                {result.strengths.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F4C3A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E05A47]/20 bg-[#E05A47]/6 p-5 transition-transform duration-300 hover:-translate-y-0.5">
              <h4 className="text-sm font-semibold text-[#C84331]">
                Missing Skills
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#1C1B18]">
                {result.missingSkills.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E05A47]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#D9822B]/25 bg-[#D9822B]/8 p-5 transition-transform duration-300 hover:-translate-y-0.5">
              <h4 className="text-sm font-semibold text-[#A85F18]">
                Suggestions
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#1C1B18]">
                {result.suggestions.map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D9822B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
