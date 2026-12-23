
"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Clock3,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Layers3,
  AlertCircle,
} from "lucide-react";

import { providers } from "@/data/providers";

function ProviderDetailContent() {
  const params = useParams<{ id: string }>();

  const provider = providers.find(
    (item) => item.id === params.id
  );

  if (!provider) {
    return (
      <main className="min-h-screen bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <AlertCircle
            size={32}
            className="mx-auto mb-4 text-amber-500"
          />

          <h1 className="text-xl font-semibold text-slate-900">
            Provider not found
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            This application is not available in the AuthPath directory.
          </p>

          <Link
            href="/directory"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
          >
            <ArrowLeft size={16} />
            Back to directory
          </Link>
        </div>
      </main>
    );
  }

  const complexityStyle =
    provider.complexity === "Low"
      ? "bg-green-50 text-green-700"
      : provider.complexity === "High"
      ? "bg-red-50 text-red-700"
      : "bg-amber-50 text-amber-700";

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-5xl space-y-7">

        <Link
          href="/directory"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to App Directory
        </Link>

        {/* HEADER */}

        <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-600">
                <Layers3 size={17} />
                {provider.category}
              </div>

              <h1 className="text-3xl font-semibold text-slate-900">
                {provider.name}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                {provider.description}
              </p>
            </div>

            <span
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${complexityStyle}`}
            >
              {provider.complexity} complexity
            </span>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/research?app=${encodeURIComponent(provider.name)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
            >
              <BookOpen size={17} />
              Research requirements
              <ArrowRight size={16} />
            </Link>

            <a
              href={provider.documentationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Official documentation
              <ExternalLink size={16} />
            </a>
          </div>
        </section>

        {/* OVERVIEW */}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Clock3 size={20} className="text-blue-600" />
            <p className="mt-3 text-xs text-slate-500">
              Developer effort
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {provider.estimatedHours}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <ShieldCheck size={20} className="text-blue-600" />
            <p className="mt-3 text-xs text-slate-500">
              Approval waiting time
            </p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {provider.approvalWait}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Layers3 size={20} className="text-blue-600" />
            <p className="mt-3 text-xs text-slate-500">
              Authentication protocol
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {provider.oauthType}
            </p>
          </div>
        </section>

        {/* PREREQUISITES */}

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-5 flex items-center gap-2">
            <CheckCircle2 size={20} className="text-blue-600" />
            <h2 className="font-semibold text-slate-900">
              Prerequisites
            </h2>
          </div>

          <div className="space-y-4">
            {provider.prerequisites.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2
                  size={17}
                  className="mt-0.5 shrink-0 text-green-600"
                />
                <p className="text-sm text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SCOPES */}

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck size={20} className="text-blue-600" />
            <h2 className="font-semibold text-slate-900">
              Example API scopes
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {provider.scopes.map((scope) => (
              <span
                key={scope}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700"
              >
                {scope}
              </span>
            ))}
          </div>

          <p className="mt-4 text-xs leading-5 text-slate-400">
            Preliminary directory examples. Confirm exact scopes
            against official documentation and your integration use case.
          </p>
        </section>

        {/* DOCUMENTATION */}

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-3 flex items-center gap-2">
            <BookOpen size={20} className="text-blue-600" />
            <h2 className="font-semibold text-slate-900">
              Developer documentation
            </h2>
          </div>

          <p className="mb-4 text-sm text-slate-500">
            Validate authentication, permissions and application
            requirements using the provider's official resources.
          </p>

          <a
            href={provider.documentationUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
          >
            Visit {provider.name} documentation
            <ExternalLink size={15} />
          </a>
        </section>

        {/* NEXT ACTION */}

        <section className="rounded-2xl bg-slate-900 p-7 text-white">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <div className="mb-2 flex items-center gap-2 text-blue-300">
                <BookOpen size={18} />
                <span className="text-xs font-semibold">
                  NEXT STEP
                </span>
              </div>

              <h2 className="text-xl font-semibold">
                Ready to investigate {provider.name}?
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                Generate an OAuth readiness report with implementation
                steps, approval considerations and potential blockers.
              </p>
            </div>

            <Link
              href={`/research?app=${encodeURIComponent(provider.name)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
            >
              Start research
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        <p className="text-center text-xs text-slate-400">
          AuthPath planning estimates are illustrative and do not
          guarantee provider approval timelines.
        </p>

      </div>
    </main>
  );
}

export default function ProviderDetailPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-50 p-10">
          <div className="mx-auto max-w-5xl animate-pulse rounded-2xl bg-white p-10">
            <div className="h-7 w-48 rounded bg-slate-200" />
            <div className="mt-5 h-4 w-96 max-w-full rounded bg-slate-100" />
            <div className="mt-8 h-40 rounded-xl bg-slate-100" />
          </div>
        </main>
      }
    >
      <ProviderDetailContent />
    </Suspense>
  );
}
