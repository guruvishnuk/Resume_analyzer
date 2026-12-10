import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const resume = formData.get("resume");
    const jobDescription = formData.get("jobDescription");

    if (!resume || !(resume instanceof File)) {
      return NextResponse.json(
        { error: "A PDF resume file is required." },
        { status: 400 }
      );
    }

    if (resume.type !== "application/pdf") {
      return NextResponse.json(
        { error: "Only PDF files are supported." },
        { status: 400 }
      );
    }

    if (typeof jobDescription !== "string" || !jobDescription.trim()) {
      return NextResponse.json(
        { error: "A job description is required." },
        { status: 400 }
      );
    }

    // Placeholder analysis response until AI/PDF parsing is integrated
    return NextResponse.json({
      matchScore: 78,
      strengths: [
        `Resume "${resume.name}" successfully received (${(resume.size / 1024).toFixed(1)} KB).`,
        "Clear structure and relevant technical background.",
      ],
      missingSkills: [
        "Connect an AI provider (e.g., Gemini or OpenAI) and PDF text extractor to identify exact keyword gaps.",
      ],
      suggestions: [
        "Tailor your summary section to mirror key requirements from the job description.",
        "Quantify impact with metrics where possible.",
      ],
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process analysis request." },
      { status: 500 }
    );
  }
}
