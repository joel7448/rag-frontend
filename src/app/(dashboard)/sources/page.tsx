"use client";

import Link from "next/link";

import SourceCard from "@/components/sources/SourceCard";
import { Button } from "@/components/ui/button";
import { mockSources } from "@/lib/mockSourcesUtils";

export default function SourcesPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Knowledge Sources
          </h1>

          <p className="mt-2 text-slate-500">
            Manage documents and knowledge available to your AI assistant.
          </p>
        </div>

        <Link href="/sources/new">
          <Button>
            Add Source
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Total Sources
          </p>

          <p className="mt-2 text-3xl font-bold">
            {mockSources.length}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Documents
          </p>

          <p className="mt-2 text-3xl font-bold">
            {mockSources.length}
          </p>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Ready Sources
          </p>

          <p className="mt-2 text-3xl font-bold">
            {mockSources.length}
          </p>
        </div>
      </div>

      {/* Sources */}
      <div>
        <h2 className="mb-4 text-lg font-semibold">
          Sources
        </h2>

        {mockSources.length === 0 ? (
          <div className="rounded-xl border bg-white p-12 text-center shadow-sm">
            <h3 className="font-medium">
              No sources yet
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Upload your first document to start chatting with company knowledge.
            </p>

            <Link href="/sources/new">
              <Button className="mt-4">
                Upload First Source
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {mockSources.map((source) => (
              <SourceCard
                key={source.id}
                source={source}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}