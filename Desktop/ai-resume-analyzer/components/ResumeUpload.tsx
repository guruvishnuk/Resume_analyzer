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

    if (file.type !== "application/pdf") {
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

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    validateAndSelectFile(event.target.files?.[0]);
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

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
        className="hidden"
      />

      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`mt-6 flex min-h-56 items-center justify-center rounded-xl border-2 border-dashed transition ${
          isDragging
            ? "border-gray-900 bg-gray-100"
            : "border-gray-300 bg-gray-50"
        }`}
      >
        <div className="text-center">
          {!selectedFile ? (
            <>
              <p className="font-medium text-gray-700">
                Drag & drop your resume
              </p>

              <p className="mt-2 text-sm text-gray-500">
                or choose a PDF file
              </p>

              <button
                type="button"
                onClick={openFilePicker}
                className="mt-4 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
              >
                Choose File
              </button>
            </>
          ) : (
            <>
              <p className="font-medium text-gray-900">
                {selectedFile.name}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>

              <button
                type="button"
                onClick={openFilePicker}
                className="mt-4 rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Choose Another File
              </button>
            </>
          )}
        </div>
      </div>

      {error && (
        <p className="mt-3 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}