"use client";

import { useRef, useState } from "react";

interface ResumeUploadProps {
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
}

export default function ResumeUpload({
  selectedFile,
  onFileSelect,
}: ResumeUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  const validateAndSelectFile = (file: File | undefined) => {
    if (!file) {
      return;
    }

    setError("");

    const isPdf =
      file.type === "application/pdf" ||
      file.name.toLowerCase().endsWith(".pdf");

    if (!isPdf) {
      onFileSelect(null);
      setError("Please select a PDF file.");
      return;
    }

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
      onFileSelect(null);
      setError("File size must be less than 5 MB.");
      return;
    }

    onFileSelect(file);
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    validateAndSelectFile(event.target.files?.[0]);
    event.target.value = "";
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    validateAndSelectFile(event.dataTransfer.files?.[0]);
  };

  const handleRemoveFile = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onFileSelect(null);
    setError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div
      onClick={() => fileInputRef.current?.click()}
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300 ${
        isDragging
          ? "scale-[1.01] border-[#0F4C3A] bg-[#0F4C3A]/8 shadow-md"
          : "border-[#D5CEC2] bg-[#FAF8F4] hover:border-[#0F4C3A]/60 hover:bg-[#F3EFE6]"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      {selectedFile ? (
        <div className="animate-scale-in flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F4C3A]/12 text-[#0F4C3A]">
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1C1B18]">
              {selectedFile.name}
            </p>
            <p className="mt-0.5 text-xs text-[#5C5A52]">
              {(selectedFile.size / 1024).toFixed(1)} KB • Ready to analyze
            </p>
          </div>
          <button
            type="button"
            onClick={handleRemoveFile}
            className="mt-1 rounded-lg border border-[#E05A47]/30 bg-[#E05A47]/10 px-3 py-1.5 text-xs font-medium text-[#C84331] transition-colors duration-200 hover:bg-[#E05A47]/20"
          >
            Remove file
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-2.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0F4C3A]/10 text-[#0F4C3A] transition-transform duration-300 group-hover:-translate-y-0.5">
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#1C1B18]">
              Drop your PDF resume here, or{" "}
              <span className="text-[#0F4C3A] underline decoration-[#0F4C3A]/40 underline-offset-4">
                browse
              </span>
            </p>
            <p className="mt-1 text-xs text-[#5C5A52]">
              PDF format only • Maximum 5 MB
            </p>
          </div>
        </div>
      )}

      {error && (
        <p className="mt-3 text-xs font-medium text-[#C84331]">{error}</p>
      )}
    </div>
  );
}
