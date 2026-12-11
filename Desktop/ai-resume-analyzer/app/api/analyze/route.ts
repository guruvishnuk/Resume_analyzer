import { GoogleGenAI } from "@google/genai";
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

    const isPdf =
      resume.type === "application/pdf" ||
      resume.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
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
    const { text } = await extractText(pdfBytes, {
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

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is not configured." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are an expert ATS and technical recruiter. Analyze the candidate's resume against the job description and return ONLY valid JSON with this exact shape:
{
  "matchScore": <number 0-100>,
  "strengths": [<string>, ...],
  "missingSkills": [<string>, ...],
  "suggestions": [<string>, ...]
}

Job Description:
${jobDescription}

Resume Content:
${resumeText}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const rawText = response.text ?? "";
    const analysis = JSON.parse(rawText);

    return NextResponse.json(analysis);
  } catch (err) {
    console.error("Analyze API error:", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Failed to process analysis request.",
      },
      { status: 500 }
    );
  }
}
