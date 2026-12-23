
"use client";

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

export default function ProviderDetailPage() {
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
            The requested application is not available in the AuthPath directory.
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

        {/* BACK NAVIGATION */}

        <Link
          href="/directory"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={16} />
          Back to App Directory
        </Link>

        {/* PROVIDER HEADER */}

        <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

          <div className="flex flex-wrap items-start justify-between gap-5">

            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-600">
                <Layers3 size={17} />
                {provider.category}
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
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
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              <BookOpen size={17} />
              Research requirements
              <ArrowRight size={16} />
            </Link>

            <a
              href={provider.documentationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Official documentation
              <ExternalLink size={16} />
            </a>

          </div>
        </section>

        {/* OVERVIEW METRICS */}

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <Clock3 size={20} className="text-blue-600" />

            <p className="mt-3 text-xs text-slate-500">
              Estimated developer effort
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

            <p className="mt-1 text-sm font-semibold leading-6 text-slate-900">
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

                <p className="text-sm text-slate-700">
                  {item}
                </p>
              </div>
            ))}
          </div>

        </section>

        {/* API SCOPES */}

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
            These are preliminary directory examples. Exact scopes
            depend on the integration use case and must be checked
            against the provider's current documentation.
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
            Use the provider's official documentation to validate
            authentication, permissions and application requirements.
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

        {/* RESEARCH CTA */}

        <section className="rounded-2xl bg-slate-900 p-7 text-white">

          <div className="flex flex-wrap items-center justify-between gap-5">

            <div>
              <div className="mb-2 flex items-center gap-2 text-blue-300">
                <BookOpen size={18} />

                <span className="text-xs font-semibold tracking-wide">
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
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Start research
              <ArrowRight size={16} />
            </Link>

          </div>

        </section>

        <p className="text-center text-xs text-slate-400">
          AuthPath planning estimates are illustrative and are not
          guaranteed provider approval timelines.
        </p>

      </div>
    </main>
  );
}
