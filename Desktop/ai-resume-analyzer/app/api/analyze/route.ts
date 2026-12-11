import { NextRequest, NextResponse } from "next/server";
import { extractText } from "unpdf";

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

    const pdfBytes = new Uint8Array(await resume.arrayBuffer());
    const { text, totalPages } = await extractText(pdfBytes, {
      mergePages: true,
    });
    const resumeText = text.trim();

    if (!resumeText) {
      return NextResponse.json(
        {
          error:
            "Could not extract text from the PDF. Please upload a text-based PDF.",
        },
        { status: 400 }
      );
    }

    // Placeholder analysis response until AI provider is integrated
    return NextResponse.json({
      matchScore: 78,
      strengths: [
        `Resume "${resume.name}" parsed (${totalPages} page(s), ${resumeText.length} characters extracted).`,
        "Clear structure and relevant technical background.",
      ],
      missingSkills: [
        "Connect an AI provider (e.g., Gemini or OpenAI) to identify exact keyword gaps.",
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
