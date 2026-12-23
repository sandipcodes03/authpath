
import {
  LayoutDashboard,
  Grid2X2,
  BrainCircuit,
  BookOpen,
  Settings,
  Search,
  Bell,
  ArrowUpRight,
  Plus,
  Clock3,
  CheckCircle2,
  ShieldCheck,
  Zap,
  ChevronRight,
  GitBranch,
  Globe,
} from "lucide-react";

import { providers } from "@/data/providers";

const providerColors: Record<string, string> = {
  google: "bg-red-50 text-red-600",
  slack: "bg-purple-50 text-purple-600",
  notion: "bg-slate-100 text-slate-900",
  hubspot: "bg-orange-50 text-orange-600",
};

const apps = providers.map((provider) => ({
  name: provider.name,
  category: provider.category,
  level: provider.complexity,
  time: provider.estimatedHours,
  initial: provider.name.charAt(0),
  id: provider.id,
  color: providerColors[provider.id] ?? "bg-blue-50 text-blue-600",
}));

const navigation = [
  { label: "Overview", icon: LayoutDashboard, href: "/" },
  { label: "App Directory", icon: Grid2X2, href: "/directory" },
  { label: "AI Research", icon: BrainCircuit, href: "/research" },
  { label: "My Guides", icon: BookOpen, href: "/my-guides" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] text-slate-900 md:flex">
      <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white p-5 md:flex md:flex-col">
        <div className="mb-10 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <ShieldCheck size={22} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">AuthPath</h1>
            <p className="text-xs text-slate-400">Developer workspace</p>
          </div>
        </div>

        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigation.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                index === 0
                  ? "bg-blue-50 text-blue-700"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-auto rounded-xl border border-blue-100 bg-blue-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-blue-700">
            <Zap size={17} />
            <span className="text-sm font-semibold">AI Research</span>
          </div>
          <p className="mb-4 text-xs leading-5 text-slate-600">
            Discover OAuth requirements for any application.
          </p>
          <a href="/research" className="text-xs font-semibold text-blue-700">
            Start researching →
          </a>
        </div>

        <a
          href="/settings"
          className="mt-5 flex items-center gap-3 px-3 py-2 text-sm text-slate-500"
        >
          <Settings size={18} /> Settings
        </a>
      </aside>

      <section className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <LayoutDashboard size={16} />
            <span>/</span>
            <span className="font-medium text-slate-800">Overview</span>
          </div>

          <div className="flex items-center gap-3">
            <button aria-label="Search" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <Search size={19} />
            </button>
            <button aria-label="Notifications" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <Bell size={19} />
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
              ST
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl p-5 md:p-8">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm text-slate-500">
                Your integration workspace
              </p>
              <h2 className="text-3xl font-bold tracking-tight">
                Welcome to AuthPath
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Know what it takes to integrate before you start building.
              </p>
            </div>

            <a
              href="/research"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              <Plus size={17} /> Research an app
            </a>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Tracked applications",
                value: String(apps.length).padStart(2, "0"),
                icon: Globe,
                note: "Explore providers",
              },
              {
                label: "Guides generated",
                value: "00",
                icon: BookOpen,
                note: "Build your library",
              },
              {
                label: "Ready to integrate",
                value: "—",
                icon: CheckCircle2,
                note: "Awaiting validation",
              },
              {
                label: "Research in progress",
                value: "00",
                icon: BrainCircuit,
                note: "No active research",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm text-slate-500">{stat.label}</span>
                  <stat.icon size={19} className="text-slate-400" />
                </div>
                <p className="text-3xl font-bold tracking-tight">{stat.value}</p>
                <p className="mt-2 text-xs text-slate-400">{stat.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
            <div className="rounded-xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h3 className="font-semibold">Explore applications</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Popular OAuth providers to get started.
                  </p>
                </div>
                <a
                  href="/directory"
                  className="flex items-center gap-1 text-xs font-semibold text-blue-600"
                >
                  View all <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="divide-y divide-slate-100">
                {apps.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between gap-3 p-5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base font-bold ${app.color}`}
                      >
                        {app.initial}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{app.name}</p>
                        <p className="mt-1 text-xs text-slate-400">
                          {app.category}
                        </p>
                      </div>
                    </div>

                    <div className="hidden max-w-48 text-right sm:block">
                      <p className="text-xs font-medium">{app.level}</p>
                      <p className="mt-1 text-xs text-slate-400">{app.time}</p>
                    </div>

                    <ChevronRight size={17} className="text-slate-400" />
                  </div>
                ))}
              </div>

              <p className="px-5 pb-4 text-[11px] text-slate-400">
                Complexity labels and estimates are preliminary and require
                evidence-based validation.
              </p>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="mb-4 flex items-center gap-2">
                  <BrainCircuit size={20} className="text-blue-600" />
                  <h3 className="font-semibold">AI-powered research</h3>
                </div>
                <p className="mb-5 text-sm leading-6 text-slate-500">
                  Have a new application in mind? Let AuthPath investigate its
                  OAuth setup requirements.
                </p>
                <a
                  href="/research"
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 py-3 text-sm font-semibold hover:bg-slate-50"
                >
                  Research an application <ArrowUpRight size={16} />
                </a>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5">
                <div className="mb-4 flex items-center gap-2">
                  <Clock3 size={19} className="text-amber-500" />
                  <h3 className="font-semibold">Recent activity</h3>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-slate-100 p-2">
                    <GitBranch size={17} className="text-slate-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Workspace created</p>
                    <p className="mt-1 text-xs text-slate-400">
                      Your AuthPath journey starts here.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <footer className="mt-10 border-t border-slate-200 pt-5 text-xs text-slate-400">
            AuthPath · OAuth integration readiness for developers and AI agents.
          </footer>
        </div>
      </section>
    </main>
  );
}
