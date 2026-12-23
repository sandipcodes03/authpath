
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  BookOpen,
  Trash2,
  ExternalLink,
  Clock3,
  ShieldCheck,
  ArrowRight,
  FileText,
  FolderOpen,
  Layers3,
} from "lucide-react";

import {
  getSavedGuides,
  deleteGuide,
  type SavedGuide,
} from "@/lib/guides";

export default function MyGuidesPage() {
  const [guides, setGuides] = useState<SavedGuide[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setGuides(getSavedGuides());
  }, []);

  const filteredGuides = useMemo(() => {
    return guides.filter((guide) =>
      guide.application.toLowerCase().includes(search.toLowerCase())
    );
  }, [guides, search]);

  function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this guide?"
    );

    if (!confirmed) return;

    deleteGuide(id);
    setGuides(getSavedGuides());
  }

  function complexityStyle(complexity: string) {
    if (complexity === "Low") {
      return "bg-green-50 text-green-700";
    }

    if (complexity === "High") {
      return "bg-red-50 text-red-700";
    }

    if (complexity === "Medium") {
      return "bg-amber-50 text-amber-700";
    }

    return "bg-slate-100 text-slate-600";
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl space-y-8">

        {/* HEADER */}

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-600">
              <BookOpen size={17} />
              AUTH PATH / MY GUIDES
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              My Guides
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Your saved OAuth integration research, all in one place.
            </p>
          </div>

          <Link
            href="/research"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            <BookOpen size={17} />
            Create new guide
          </Link>
        </div>

        {/* SUMMARY CARDS */}

        <div className="grid gap-4 sm:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Total saved guides</p>
              <FolderOpen size={19} className="text-blue-600" />
            </div>

            <p className="mt-3 text-3xl font-semibold text-slate-900">
              {guides.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Applications covered</p>
              <Layers3 size={19} className="text-blue-600" />
            </div>

            <p className="mt-3 text-3xl font-semibold text-slate-900">
              {new Set(
                guides.map((guide) => guide.application.toLowerCase())
              ).size}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">Guides with documentation</p>
              <ShieldCheck size={19} className="text-blue-600" />
            </div>

            <p className="mt-3 text-3xl font-semibold text-slate-900">
              {guides.filter((guide) => guide.documentationUrl).length}
            </p>
          </div>

        </div>

        {/* SEARCH */}

        <div className="relative">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved applications..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* GUIDE LIST */}

        {filteredGuides.length > 0 ? (

          <div className="grid gap-5 md:grid-cols-2">

            {filteredGuides.map((guide) => (

              <div
                key={guide.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-200 hover:shadow-md"
              >

                <div className="flex items-start justify-between gap-3">

                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <FileText size={21} />
                    </div>

                    <div>
                      <h2 className="font-semibold text-slate-900">
                        {guide.application}
                      </h2>

                      <p className="mt-1 text-xs text-slate-400">
                        Saved{" "}
                        {new Date(guide.savedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(guide.id)}
                    title="Delete guide"
                    className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>

                <div className="mt-5 flex flex-wrap gap-2">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${complexityStyle(
                      guide.complexity
                    )}`}
                  >
                    {guide.complexity} complexity
                  </span>

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                    {guide.oauthType}
                  </span>

                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">

                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock3 size={14} />
                      Developer effort
                    </div>

                    <p className="mt-2 text-sm font-semibold text-slate-900">
                      {guide.estimatedEffort}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <ShieldCheck size={14} />
                      Approval wait
                    </div>

                    <p className="mt-2 text-sm font-semibold text-slate-900">
                      {guide.approvalWait}
                    </p>
                  </div>

                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    {guide.documentationUrl ? (
                      <a
                        href={guide.documentationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-800"
                      >
                        Official documentation
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <span className="text-xs text-slate-400">
                        No documentation link
                      </span>
                    )}

                    <span className="text-xs text-slate-400">
                      {guide.confidence}
                    </span>

                  </div>

                  <p className="mt-4 text-xs leading-5 text-slate-500">
                    {guide.nextAction}
                  </p>

                </div>

              </div>

            ))}

          </div>

        ) : (

          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FolderOpen size={25} />
            </div>

            <h2 className="text-lg font-semibold text-slate-900">
              {search ? "No matching guides found" : "No saved guides yet"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              {search
                ? "Try searching for another application."
                : "Research an application and save its OAuth integration guide to build your personal library."}
            </p>

            {!search && (
              <Link
                href="/research"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
              >
                Research an application
                <ArrowRight size={16} />
              </Link>
            )}

          </div>

        )}

      </div>
    </main>
  );
}
