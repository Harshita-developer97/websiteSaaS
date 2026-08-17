"use client";

import { motion } from "framer-motion";

function BrowserFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      {/* Browser chrome */}
      <div className="bg-slate-100 rounded-t-xl border border-b-0 border-slate-200">
        <div className="flex items-center gap-2 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400/80" />
            <div className="w-3 h-3 rounded-full bg-amber-400/80" />
            <div className="w-3 h-3 rounded-full bg-green-400/80" />
          </div>
          <div className="flex-1 mx-8">
            <div className="bg-white rounded-md px-3 py-1 text-xs text-slate-400 text-center border border-slate-200 max-w-xs mx-auto">
              app.nexora.com/dashboard
            </div>
          </div>
        </div>
      </div>
      {/* Content */}
      <div className="bg-white rounded-b-xl border border-slate-200 border-t-0 overflow-hidden">
        {children}
      </div>
    </div>
  );
}

function Sidebar() {
  const menuItems = [
    { label: "Overview", active: true },
    { label: "Customers" },
    { label: "Workflows" },
    { label: "Analytics" },
    { label: "Reports" },
    { label: "Settings" },
  ];

  return (
    <div className="hidden md:flex flex-col w-48 bg-slate-50 border-r border-slate-200 p-3 gap-0.5 shrink-0">
      <div className="flex items-center gap-2 px-2.5 py-2 mb-3">
        <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
          <span className="text-white font-bold text-[10px]">N</span>
        </div>
        <span className="text-sm font-semibold text-slate-900">Nexora</span>
      </div>
      {menuItems.map((item) => (
        <div
          key={item.label}
          className={`px-2.5 py-1.5 rounded-md text-xs font-medium ${
            item.active
              ? "bg-primary/10 text-primary"
              : "text-slate-500 hover:bg-slate-100"
          }`}
        >
          {item.label}
        </div>
      ))}
    </div>
  );
}

function StatCard({ label, value, change }: { label: string; value: string; change: string }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-3">
      <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{label}</p>
      <p className="text-lg font-bold text-slate-900 mt-0.5">{value}</p>
      <p className="text-[10px] text-emerald-500 font-medium mt-0.5">{change}</p>
    </div>
  );
}

function MiniChart() {
  const bars = [40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88];
  return (
    <div className="flex items-end gap-1 h-16">
      {bars.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm bg-primary/20"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

function ActivityItem({ text, time }: { text: string; time: string }) {
  return (
    <div className="flex items-start gap-2 py-1.5">
      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-slate-700 truncate">{text}</p>
        <p className="text-[10px] text-slate-400">{time}</p>
      </div>
    </div>
  );
}

export function DashboardMockup({ className }: { className?: string }) {
  return (
    <BrowserFrame className={className}>
      <div className="flex min-h-[340px] md:min-h-[400px]">
        <Sidebar />
        <div className="flex-1 p-4 space-y-4">
          {/* Top bar */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">Dashboard</p>
              <p className="text-[10px] text-slate-400">Welcome back, Sarah</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-2.5 py-1 bg-slate-100 rounded-md text-[10px] text-slate-500">Last 30 days</div>
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-[9px] font-bold text-primary">S</span>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <StatCard label="Revenue" value="$48.2K" change="+32% from last month" />
            <StatCard label="Customers" value="1,248" change="+24 new this week" />
            <StatCard label="Conversion" value="18.6%" change="+2.4% improvement" />
            <StatCard label="Tasks Done" value="342" change="89% completion" />
          </div>

          {/* Chart + Activity */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2 bg-slate-50 rounded-lg border border-slate-200 p-3">
              <p className="text-[10px] font-semibold text-slate-700 mb-2">Revenue Overview</p>
              <MiniChart />
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-sm bg-primary" />
                  <span className="text-[9px] text-slate-400">Revenue</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-sm bg-emerald-400" />
                  <span className="text-[9px] text-slate-400">Expenses</span>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-3">
              <p className="text-[10px] font-semibold text-slate-700 mb-1">Recent Activity</p>
              <ActivityItem text="New customer signed up" time="2 min ago" />
              <ActivityItem text="Invoice #1042 paid" time="15 min ago" />
              <ActivityItem text="Workflow completed" time="1 hour ago" />
              <ActivityItem text="Team report generated" time="3 hours ago" />
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function FloatingCard({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
