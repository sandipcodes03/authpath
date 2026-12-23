
"use client";

import { useEffect, useState, type FormEvent } from "react";
import {
  Search,
  Globe,
  Sparkles,
  Clock3,
  ShieldCheck,
  ArrowRight,
  LoaderCircle,
  BookOpen,
  FlaskConical,
  AlertCircle,
  Circle,
  ListChecks,
  Bot,
  User,
  FileText,
  ExternalLink,
  CheckCircle2,
  Database,
  LockKeyhole,
  Layers3,
} from "lucide-react";

import { providers } from "@/data/providers";
import { saveGuide } from "@/lib/guides";

type ReadinessReport = {
  application: string;
  complexity: "Low" | "Medium" | "High" | "Unverified";
  estimatedEffort: string;
  approvalWait: string;
  oauthType: string;
  prerequisites: string[];
  implementationSteps: string[];
  approvalRequirements: string[];
  blockers: string[];
  scopes: string[];
  documentationUrl: string | null;
  evidenceNote: string;
  nextAction: string;
  confidence: "Verified" | "Partially verified" | "Unverified";
};

type ProviderWorkflow = {
  steps: string[];
  approvals: string[];
  blockers: string[];
  nextAction: string;
};

const workflows: Record<string, ProviderWorkflow> = {
  google: {
    steps: [
      "Create or select a project in Google Cloud Console.",
      "Configure the OAuth consent screen and application branding.",
      "Create an OAuth client and configure authorised redirect URIs.",
      "Identify the Google API scopes required by your use case.",
      "Determine whether requested scopes require verification or security assessment.",
      "Implement the authorisation code flow and secure token storage.",
      "Test consent, token exchange and API access.",
    ],
    approvals: [
      "Determine whether the application is internal or external.",
      "Check whether requested scopes are sensitive or restricted.",
      "Review OAuth verification and branding requirements.",
      "Check privacy policy and authorised domain requirements.",
      "Investigate security assessment requirements where applicable.",
    ],
    blockers: [
      "Unverified or restricted OAuth scopes",
      "Incorrect OAuth consent configuration",
      "Redirect URI mismatch",
      "Missing verification documentation",
      "Insufficient API permissions",
    ],
    nextAction:
      "Identify the exact Google APIs and scopes your application needs before creating OAuth credentials.",
  },

  slack: {
    steps: [
      "Create an application in the Slack API dashboard.",
      "Configure OAuth redirect URLs.",
      "Choose the required bot token or user token scopes.",
      "Implement Slack OAuth v2 authorisation.",
      "Exchange the authorisation code for access tokens.",
      "Test installation and permissions in a development workspace.",
      "Review distribution requirements before sharing the application.",
    ],
    approvals: [
      "Determine whether the app is internal or distributed to other workspaces.",
      "Review requested bot and user scopes.",
      "Check Slack app distribution requirements.",
      "Investigate applicable marketplace requirements.",
      "Validate workspace installation permissions.",
    ],
    blockers: [
      "Incorrect redirect URL",
      "Missing OAuth scopes",
      "Workspace installation restrictions",
      "Incorrect bot versus user token permissions",
      "Distribution restrictions",
    ],
    nextAction:
      "Decide whether your Slack integration needs bot access, user access or both.",
  },

  notion: {
    steps: [
      "Create an integration in the Notion developer platform.",
      "Choose the appropriate integration distribution model.",
      "Configure the OAuth redirect URI.",
      "Identify the workspace content permissions required.",
      "Implement the Notion authorisation flow.",
      "Exchange the authorisation code and securely store tokens.",
      "Test workspace access and content permissions.",
    ],
    approvals: [
      "Determine whether the integration is internal or public.",
      "Review public integration authorisation requirements.",
      "Check requested workspace content permissions.",
      "Review applicable public integration distribution requirements.",
      "Validate the requested workspace access.",
    ],
    blockers: [
      "Incorrect integration distribution model",
      "Missing workspace permissions",
      "Redirect URI mismatch",
      "Insufficient access to requested resources",
    ],
    nextAction:
      "Decide whether your Notion integration is internal to one workspace or intended for public distribution.",
  },

  hubspot: {
    steps: [
      "Create an application in the HubSpot developer platform.",
      "Configure the application's OAuth settings.",
      "Add the authorised redirect URI.",
      "Select the CRM and other API scopes required.",
      "Implement the OAuth authorisation and token exchange flow.",
      "Test access to the required HubSpot resources.",
      "Review marketplace requirements if distributing the application.",
    ],
    approvals: [
      "Review the requested OAuth scopes.",
      "Determine whether the application will be privately or publicly distributed.",
      "Check applicable marketplace listing requirements.",
      "Review privacy and security requirements.",
      "Validate access to the required CRM resources.",
    ],
    blockers: [
      "Missing CRM scopes",
      "Incorrect redirect URI",
      "Application distribution restrictions",
      "Insufficient access to requested CRM resources",
    ],
    nextAction:
      "Map your product functionality to the exact HubSpot CRM scopes required.",
  },
};

export default function ResearchPage() {
  const [appName, setAppName] = useState("");
  const [appUrl, setAppUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [guide, setGuide] = useState("");
  const [report, setReport] = useState<ReadinessReport | null>(null);
  const [demoMode, setDemoMode] = useState(true);
  const [savedMessage, setSavedMessage] = useState("");

  function handleSaveGuide() {
    if (!report) return;

    saveGuide(report);
    setSavedMessage(`${report.application} guide saved successfully!`);
  }

  // Automatically detect the provider selected from the directory.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedApp = params.get("app");

    if (!selectedApp) return;

    const matchingProvider = providers.find(
      (provider) =>
        provider.name.toLowerCase() === selectedApp.toLowerCase()
    );

    setAppName(matchingProvider?.name || selectedApp);

    if (matchingProvider) {
      setAppUrl(matchingProvider.documentationUrl);
    }
  }, []);

  async function handleResearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setGuide("");
    setReport(null);

    if (!appName.trim()) {
      setError("Please enter an application name.");
      return;
    }

    if (appUrl.trim()) {
      try {
        const url = new URL(appUrl);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid URL");
        }
      } catch {
        setError("Enter a valid HTTP or HTTPS URL.");
        return;
      }
    }

    setLoading(true);

    try {
      if (demoMode) {
        await new Promise((resolve) => setTimeout(resolve, 800));

        const selectedProvider = providers.find(
          (provider) =>
            provider.name.toLowerCase() ===
            appName.trim().toLowerCase()
        );

        const workflow = selectedProvider
          ? workflows[selectedProvider.id]
          : undefined;

        const demoReport: ReadinessReport = {
          application: selectedProvider?.name || appName.trim(),

          complexity: selectedProvider
            ? selectedProvider.complexity
            : "Unverified",

          estimatedEffort: selectedProvider
            ? selectedProvider.estimatedHours
            : "Not yet estimated",

          approvalWait: selectedProvider
            ? selectedProvider.approvalWait
            : "Not yet established",

          oauthType: selectedProvider
            ? selectedProvider.oauthType
            : "Needs verification",

          prerequisites: selectedProvider
            ? selectedProvider.prerequisites
            : [
                "Provider developer account",
                "Registered OAuth application",
                "Configured redirect URI",
                "Required API permissions",
                "Secure backend for token management",
              ],

          implementationSteps: workflow?.steps || [
            "Locate the provider's official developer documentation.",
            "Register an application in the developer portal.",
            "Configure the OAuth redirect URI.",
            "Identify required API permissions and scopes.",
            "Implement the authorisation and token exchange flow.",
            "Test the integration and validate token handling.",
          ],

          approvalRequirements: workflow?.approvals || [
            "Check whether OAuth verification is required.",
            "Review application branding requirements.",
            "Check privacy policy and terms requirements.",
            "Investigate security assessment requirements.",
            "Check third-party distribution restrictions.",
          ],

          blockers: workflow?.blockers || [
            "Incorrect redirect URI",
            "Insufficient API permissions",
            "Missing provider verification where required",
            "Incorrect token handling",
            "Distribution restrictions",
          ],

          scopes: selectedProvider?.scopes || [],

          documentationUrl:
            selectedProvider?.documentationUrl || null,

          evidenceNote: selectedProvider
            ? "Provider-specific workflow assembled from the AuthPath directory dataset. Exact requirements, scopes and approval conditions have not been independently verified."
            : "Application not found in the current directory. This is a generic research preparation checklist, not a provider-specific assessment.",

          nextAction: workflow?.nextAction ||
            "Locate the official developer documentation and identify the provider's OAuth authorisation flow.",

          confidence: "Unverified",
        };

        setReport(demoReport);
        return;
      }

      // Live research API.
      const response = await fetch("/api/research", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          appName: appName.trim(),
          appUrl: appUrl.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Research failed.");
      }

      setGuide(result.data.guide);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  const complexityStyle = (complexity: string) => {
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
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-5xl space-y-8">

        {/* PAGE HEADER */}

        <div>
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-blue-600">
            <Sparkles size={16} />
            AUTH PATH / AI RESEARCH
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
            Research an application
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Understand OAuth requirements, approval processes,
            setup complexity and integration blockers before
            you start building.
          </p>
        </div>

        {/* APPLICATION INPUT */}

        <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Globe size={22} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900">
                Application details
              </h2>

              <p className="text-sm text-slate-500">
                Enter the application you want to integrate.
              </p>
            </div>
          </div>

          <form onSubmit={handleResearch} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Application name
              </label>

              <input
                value={appName}
                onChange={(e) => setAppName(e.target.value)}
                placeholder="e.g. Linear, Airtable, Figma"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Application website or developer documentation
              </label>

              <input
                value={appUrl}
                onChange={(e) => setAppUrl(e.target.value)}
                placeholder="https://example.com"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-2 text-xs text-slate-400">
                Optional. A developer documentation URL is even more useful.
              </p>
            </div>

            {/* DEMO MODE */}

            <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">

              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={demoMode}
                  onChange={(e) => setDemoMode(e.target.checked)}
                  className="h-4 w-4 accent-blue-600"
                />

                <span className="text-sm font-medium text-slate-800">
                  Use demonstration mode
                </span>

                <span className="ml-auto rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
                  No API credits
                </span>
              </label>

              <p className="mt-2 pl-7 text-xs leading-5 text-slate-500">
                Generates a provider-specific demonstration workflow
                using the AuthPath directory dataset. It does not
                perform live research or independently verify
                provider requirements.
              </p>
            </div>

            {!demoMode && (
              <div className="flex gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                <AlertCircle size={17} className="shrink-0" />
                Live research requires an active OpenAI API billing allowance.
              </div>
            )}

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <LoaderCircle size={17} className="animate-spin" />
                  {demoMode
                    ? "Preparing demonstration..."
                    : "Researching application..."}
                </>
              ) : (
                <>
                  {demoMode ? (
                    <FlaskConical size={17} />
                  ) : (
                    <Search size={17} />
                  )}

                  {demoMode
                    ? "Generate demo report"
                    : "Generate OAuth research"}

                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </form>
        </section>

        {/* VALUE PROPOSITION */}

        <div className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: Clock3,
              title: "Setup effort",
              description:
                "Understand active development time and external waiting time.",
            },
            {
              icon: ShieldCheck,
              title: "Approval requirements",
              description:
                "Identify permissions, verification and review requirements.",
            },
            {
              icon: BookOpen,
              title: "Implementation guide",
              description:
                "Get actionable steps and prerequisites for your integration.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <Icon size={20} className="mb-3 text-blue-600" />

                <h3 className="text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* STRUCTURED READINESS REPORT */}

        {report && (
          <section className="space-y-6">

            {/* SAVE GUIDE */}

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50/50 p-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Keep this integration guide
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Save it to your personal guide library.
                </p>
                {savedMessage && (
                  <p className="mt-2 text-xs font-medium text-green-700">
                    {savedMessage}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleSaveGuide}
                className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
              >
                Save Guide
              </button>
            </div>

            {/* REPORT HEADER */}

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

              <div className="flex flex-wrap items-center justify-between gap-3">

                <div>
                  <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600">
                    <FileText size={17} />
                    OAUTH READINESS REPORT
                  </div>

                  <h2 className="text-2xl font-semibold text-slate-900">
                    {report.application}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Integration assessment and implementation overview
                  </p>
                </div>

                <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-medium text-amber-800">
                  Demo Â· Unverified
                </span>

              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

                {[
                  {
                    label: "Complexity",
                    value: report.complexity,
                  },
                  {
                    label: "Developer effort",
                    value: report.estimatedEffort,
                  },
                  {
                    label: "Approval wait",
                    value: report.approvalWait,
                  },
                  {
                    label: "OAuth type",
                    value: report.oauthType,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl bg-slate-50 p-4"
                  >
                    <p className="text-xs text-slate-500">
                      {item.label}
                    </p>

                    <p
                      className={`mt-2 text-sm font-semibold ${
                        item.label === "Complexity"
                          ? ""
                          : "text-slate-900"
                      }`}
                    >
                      {item.label === "Complexity" ? (
                        <span
                          className={`inline-block rounded-full px-2 py-1 ${complexityStyle(
                            item.value
                          )}`}
                        >
                          {item.value}
                        </span>
                      ) : (
                        item.value
                      )}
                    </p>
                  </div>
                ))}

              </div>
            </div>

            {/* PREREQUISITES */}

            <div className="rounded-2xl border border-slate-200 bg-white p-6">

              <div className="mb-5 flex items-center gap-2">
                <ListChecks size={19} className="text-blue-600" />

                <h3 className="font-semibold text-slate-900">
                  Prerequisites
                </h3>

                <span className="ml-auto text-xs text-slate-400">
                  Before you start
                </span>
              </div>

              <div className="space-y-3">
                {report.prerequisites.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Circle
                      size={17}
                      className="mt-0.5 shrink-0 text-slate-300"
                    />

                    <span className="text-sm text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* SCOPES AND DOCUMENTATION */}

            <div className="grid gap-4 md:grid-cols-2">

              <div className="rounded-2xl border border-slate-200 bg-white p-6">

                <div className="mb-4 flex items-center gap-2">
                  <Database size={19} className="text-blue-600" />

                  <h3 className="font-semibold text-slate-900">
                    Example API scopes
                  </h3>
                </div>

                {report.scopes.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {report.scopes.map((scope) => (
                      <span
                        key={scope}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700"
                      >
                        {scope}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">
                    No provider-specific scopes available in the directory.
                  </p>
                )}

                <p className="mt-4 text-xs leading-5 text-slate-400">
                  Illustrative dataset values. Confirm exact scopes
                  against official documentation and your use case.
                </p>

              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">

                <div className="mb-4 flex items-center gap-2">
                  <ExternalLink size={19} className="text-blue-600" />

                  <h3 className="font-semibold text-slate-900">
                    Official documentation
                  </h3>
                </div>

                {report.documentationUrl ? (
                  <a
                    href={report.documentationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    Open {report.application} developer documentation
                    <ExternalLink size={15} />
                  </a>
                ) : (
                  <p className="text-sm text-slate-500">
                    Documentation URL not available.
                  </p>
                )}

                <p className="mt-4 text-xs leading-5 text-slate-400">
                  Consult official documentation to validate
                  implementation details and access requirements.
                </p>

              </div>

            </div>

            {/* IMPLEMENTATION ROADMAP */}

            <div className="rounded-2xl border border-slate-200 bg-white p-6">

              <div className="mb-5 flex items-center gap-2">
                <BookOpen size={19} className="text-blue-600" />

                <h3 className="font-semibold text-slate-900">
                  Implementation roadmap
                </h3>
              </div>

              <div className="space-y-5">
                {report.implementationSteps.map((step, index) => (
                  <div key={index} className="flex gap-4">

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                      {index + 1}
                    </div>

                    <div className="pt-1">
                      <p className="text-sm leading-6 text-slate-700">
                        {step}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            </div>

            {/* APPROVAL REQUIREMENTS */}

            <div className="rounded-2xl border border-slate-200 bg-white p-6">

              <div className="mb-5 flex items-center gap-2">
                <ShieldCheck size={19} className="text-blue-600" />

                <h3 className="font-semibold text-slate-900">
                  Approval and verification requirements
                </h3>
              </div>

              <div className="space-y-3">
                {report.approvalRequirements.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <AlertCircle
                      size={17}
                      className="mt-0.5 shrink-0 text-amber-500"
                    />

                    <p className="text-sm leading-6 text-slate-700">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* POTENTIAL BLOCKERS */}

            <div className="rounded-2xl border border-slate-200 bg-white p-6">

              <div className="mb-5 flex items-center gap-2">
                <AlertCircle size={19} className="text-amber-600" />

                <h3 className="font-semibold text-slate-900">
                  Potential integration blockers
                </h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {report.blockers.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl bg-slate-50 p-4"
                  >
                    <AlertCircle
                      size={17}
                      className="mt-0.5 shrink-0 text-amber-500"
                    />

                    <span className="text-sm text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* AGENT AND HUMAN RESPONSIBILITIES */}

            <div className="grid gap-4 md:grid-cols-2">

              <div className="rounded-2xl border border-slate-200 bg-white p-6">

                <div className="mb-4 flex items-center gap-2">
                  <Bot size={19} className="text-blue-600" />

                  <h3 className="font-semibold text-slate-900">
                    AI agent responsibilities
                  </h3>
                </div>

                <ul className="space-y-3 text-sm text-slate-600">
                  <li>â€¢ Research official documentation</li>
                  <li>â€¢ Explain OAuth requirements</li>
                  <li>â€¢ Prepare configuration checklists</li>
                  <li>â€¢ Identify potential integration blockers</li>
                  <li>â€¢ Assist with troubleshooting</li>
                </ul>

              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">

                <div className="mb-4 flex items-center gap-2">
                  <User size={19} className="text-blue-600" />

                  <h3 className="font-semibold text-slate-900">
                    Developer responsibilities
                  </h3>
                </div>

                <ul className="space-y-3 text-sm text-slate-600">
                  <li>â€¢ Register the provider application</li>
                  <li>â€¢ Configure credentials and redirect URIs</li>
                  <li>â€¢ Select appropriate API scopes</li>
                  <li>â€¢ Implement backend authentication</li>
                  <li>â€¢ Submit required provider approvals</li>
                </ul>

              </div>
            </div>

            {/* EVIDENCE AND CONFIDENCE */}

            <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6">

              <div className="mb-3 flex items-center gap-2">
                <LockKeyhole size={19} className="text-amber-600" />

                <h3 className="font-semibold text-slate-900">
                  Evidence and confidence
                </h3>
              </div>

              <p className="text-sm leading-6 text-slate-700">
                {report.evidenceNote}
              </p>

              <div className="mt-4 flex flex-wrap gap-3">

                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
                  Confidence: {report.confidence}
                </span>

                <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600">
                  Demo mode Â· No live verification
                </span>

              </div>

            </div>

            {/* NEXT ACTION */}

            <div className="rounded-2xl bg-slate-900 p-6 text-white">

              <div className="mb-3 flex items-center gap-2 text-blue-300">
                <ArrowRight size={18} />

                <span className="text-sm font-medium">
                  RECOMMENDED NEXT ACTION
                </span>
              </div>

              <p className="text-base leading-7 text-white">
                {report.nextAction}
              </p>

            </div>

          </section>
        )}

        {/* LIVE RESEARCH RESULTS */}

        {guide && (
          <section className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">

            <div className="mb-5 flex items-center gap-2 text-blue-600">
              <Sparkles size={19} />

              <span className="text-sm font-semibold">
                Live research results
              </span>
            </div>

            <h2 className="mb-4 text-xl font-semibold text-slate-900">
              {appName} â€” OAuth integration guide
            </h2>

            <div className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
              {guide}
            </div>

          </section>
        )}

      </div>
    </main>
  );
}

