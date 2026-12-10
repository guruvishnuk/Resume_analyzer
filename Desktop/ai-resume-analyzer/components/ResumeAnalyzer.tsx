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
    <>
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {/* Resume Upload */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">
            Upload Resume
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Upload your resume in PDF format.
          </p>

          <ResumeUpload
            selectedFile={resumeFile}
            onFileSelect={setResumeFile}
          />
        </div>

        {/* Job Description */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900">
            Job Description
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Paste the job description you want to compare against.
          </p>

          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job description here..."
            className="mt-6 min-h-56 w-full resize-none rounded-xl border border-gray-300 p-4 text-sm outline-none transition focus:border-gray-500 focus:ring-2 focus:ring-gray-200"
          />
        </div>
      </div>

      {error && (
        <p className="mt-6 text-center text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={handleAnalyze}
          disabled={isAnalyzing}
          className="rounded-xl bg-black px-8 py-3 font-semibold text-white shadow-sm transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isAnalyzing ? "Analyzing..." : "Analyze Resume"}
        </button>
      </div>

      {result && (
        <div className="mt-12 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Analysis Results
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Comparison against the provided job description
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-bold text-gray-900">
                {result.matchScore}%
              </span>
              <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                Match Score
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <div>
              <h3 className="font-semibold text-green-700">Strengths</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-600">
                {result.strengths.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-amber-700">Missing Skills</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-600">
                {result.missingSkills.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-blue-700">Suggestions</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-600">
                {result.suggestions.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
