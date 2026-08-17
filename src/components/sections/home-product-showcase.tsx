"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";
import { BarChart3, PieChart, FileText } from "lucide-react";

function OverviewTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[{ l: "Total Revenue", v: "$48.2K", c: "+32%" }, { l: "Active Customers", v: "1,248", c: "+24" }, { l: "Conversion Rate", v: "18.6%", c: "+2.4%" }, { l: "Tasks Completed", v: "342", c: "89%" }].map((s) => (
          <div key={s.l} className="bg-slate-50 rounded-lg p-3 border border-slate-100">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{s.l}</p>
            <p className="text-lg font-bold text-slate-900 mt-0.5">{s.v}</p>
            <p className="text-[10px] text-emerald-500 font-medium">{s.c}</p>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-3 gap-3">
        <div className="md:col-span-2 bg-slate-50 rounded-lg p-4 border border-slate-100">
          <p className="text-xs font-semibold text-slate-700 mb-3">Monthly Revenue</p>
          <div className="flex items-end gap-1.5 h-32">
            {[35, 52, 41, 68, 55, 78, 62, 85, 70, 92, 80, 95].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm bg-primary/30 relative group cursor-pointer">
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block">
                  <div className="bg-slate-900 text-white text-[9px] px-1.5 py-0.5 rounded whitespace-nowrap">
                    ${(h * 520).toLocaleString()}
                  </div>
                </div>
                <div className="bg-primary rounded-sm transition-all" style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
          <p className="text-xs font-semibold text-slate-700 mb-3">Activity Feed</p>
          <div className="space-y-3">
            {["New team member joined", "Invoice #1038 paid", "Workflow #42 completed", "Report exported", "Customer milestone reached"].map((a, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                <p className="text-[11px] text-slate-600">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsTab() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {[{ l: "Avg. Session", v: "4m 32s" }, { l: "Bounce Rate", v: "24.3%" }, { l: "Page Views", v: "12.4K" }].map((s) => (
          <div key={s.l} className="bg-slate-50 rounded-lg p-3 border border-slate-100">
            <p className="text-[10px] text-slate-400 uppercase tracking-wider">{s.l}</p>
            <p className="text-lg font-bold text-slate-900 mt-0.5">{s.v}</p>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-3">
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
          <p className="text-xs font-semibold text-slate-700 mb-3">Traffic Sources</p>
          <div className="space-y-3">
            {[{ s: "Organic Search", v: 42 }, { s: "Direct", v: 28 }, { s: "Referral", v: 18 }, { s: "Social", v: 12 }].map((t) => (
              <div key={t.s}>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-600">{t.s}</span>
                  <span className="font-medium text-slate-900">{t.v}%</span>
                </div>
                <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${t.v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
          <p className="text-xs font-semibold text-slate-700 mb-3">Top Pages</p>
          <div className="space-y-2">
            {[{ p: "/dashboard", v: "3,420" }, { p: "/customers", v: "2,180" }, { p: "/workflows", v: "1,890" }, { p: "/reports", v: "1,450" }].map((pg) => (
              <div key={pg.p} className="flex justify-between items-center py-1.5 border-b border-slate-100 last:border-0">
                <span className="text-[11px] text-slate-600 font-mono">{pg.p}</span>
                <span className="text-[11px] font-medium text-slate-900">{pg.v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportsTab() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold text-slate-700">Recent Reports</p>
        <div className="px-2 py-0.5 bg-primary/10 text-primary text-[10px] rounded font-medium">+ New Report</div>
      </div>
      <div className="space-y-2">
        {[{ n: "Monthly Revenue Summary", d: "Generated 2 hours ago", t: "Financial" }, { n: "Customer Acquisition Report", d: "Generated yesterday", t: "Sales" }, { n: "Team Performance Q2", d: "Generated 3 days ago", t: "HR" }, { n: "Workflow Efficiency Analysis", d: "Generated last week", t: "Operations" }, { n: "Churn Risk Assessment", d: "Generated last week", t: "Customer Success" }].map((r) => (
          <div key={r.n} className="flex items-center justify-between bg-slate-50 rounded-lg p-3 border border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-900">{r.n}</p>
                <p className="text-[10px] text-slate-400">{r.d}</p>
              </div>
            </div>
            <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] rounded font-medium hidden sm:block">{r.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const tabs = [
  { id: "overview", label: "Overview", icon: BarChart3, content: OverviewTab },
  { id: "analytics", label: "Analytics", icon: PieChart, content: AnalyticsTab },
  { id: "reports", label: "Reports", icon: FileText, content: ReportsTab },
];

export function HomeProductShowcase() {
  const [activeTab, setActiveTab] = useState("overview");
  const current = tabs.find((t) => t.id === activeTab)!;

  return (
    <SectionWrapper id="product-showcase">
      <SectionHeader
        title="See Your Business Clearly."
        description="A powerful interface designed to give you complete visibility into every aspect of your operations."
      />

      {/* Browser frame */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-200/40 overflow-hidden">
          {/* Browser chrome */}
          <div className="bg-slate-50 border-b border-slate-200 px-4 py-2.5 flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400/80" />
              <div className="w-3 h-3 rounded-full bg-amber-400/80" />
              <div className="w-3 h-3 rounded-full bg-green-400/80" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="bg-white border border-slate-200 rounded-md px-4 py-1 text-xs text-slate-400 w-64 text-center">
                app.nexora.com/dashboard
              </div>
            </div>
            <div className="w-16" />
          </div>

          {/* App tabs */}
          <div className="flex items-center gap-1 px-4 pt-3 border-b border-slate-100">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium border-b-2 transition-colors -mb-px ${
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                <tab.icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="p-4 md:p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <current.content />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}