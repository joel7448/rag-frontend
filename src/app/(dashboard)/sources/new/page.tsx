"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sourceApi } from "@/lib/api/sourceApi";

export default function UploadSourcePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleUpload = async () => {
    if (!name || !file) return;

    try {
      setIsUploading(true);

      await sourceApi.upload(name, file);

      router.push("/sources");
    } catch (error) {
      console.error(error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      {/* Breadcrumb */}
      <div className="mb-4 text-sm text-slate-500">
        Sources / Upload
      </div>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">
          Upload Knowledge Source
        </h1>

        <p className="mt-2 text-slate-500">
          Upload PDF documents that can be searched by your AI assistant.
        </p>
      </div>

      {/* Card */}
      <div className="rounded-xl border bg-white p-8 shadow-sm">
        <div className="space-y-6">
          {/* Source Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Source Name
            </label>

            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Employee Handbook"
            />
          </div>

          {/* Upload Area */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              PDF Document
            </label>

            <div className="rounded-xl border-2 border-dashed border-slate-200 p-8 text-center transition-colors hover:border-slate-400">
              <p className="font-medium text-slate-900">
                Upload a PDF document
              </p>

              <p className="mt-2 text-sm text-slate-500">
                Select a PDF file from your computer
              </p>

              <Input
                type="file"
                accept=".pdf"
                className="mt-6"
                onChange={(e) => {
                  const selected =
                    e.target.files?.[0] || null;

                  setFile(selected);

                  if (
                    selected &&
                    !name.trim()
                  ) {
                    setName(
                      selected.name.replace(
                        /\.pdf$/i,
                        ""
                      )
                    );
                  }
                }}
              />
            </div>
          </div>

          {/* Selected File */}
          {file && (
            <div className="rounded-lg border bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-900">
                    {file.name}
                  </p>

                  <p className="text-sm text-slate-500">
                    Ready to upload
                  </p>
                </div>

                <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  PDF
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t pt-6">
            <Button
              variant="outline"
              onClick={() => router.push("/sources")}
            >
              Cancel
            </Button>

            <Button
              disabled={!name || !file || isUploading}
              onClick={handleUpload}
            >
              {isUploading
                ? "Uploading..."
                : "Upload Source"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}