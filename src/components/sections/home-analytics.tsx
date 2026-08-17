"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { SectionWrapper, SectionHeader } from "@/components/shared/section-wrapper";

const generateData = (days: number) => {
  const data = [];
  let rev = 28000;
  let cust = 900;
  for (let i = 0; i < days; i++) {
    rev += Math.floor(Math.random() * 2000) - 400;
    cust += Math.floor(Math.random() * 30) - 5;
    data.push({
      day: `Day ${i + 1}`,
      revenue: Math.max(rev, 20000),
      customers: Math.max(cust, 800),
      conversion: +(Math.random() * 8 + 14).toFixed(1),
    });
  }
  return data;
};

const data7 = generateData(7);
const data30 = generateData(30);
const data90 = generateData(90);

const dataMap: Record<string, typeof data7> = { "7": data7, "30": data30, "90": data90 };

const periods = [
  { label: "7 Days", value: "7" },
  { label: "30 Days", value: "30" },
  { label: "90 Days", value: "90" },
];

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-lg p-3 text-xs">
      <p className="font-medium text-slate-700 mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} className="text-slate-500">
          {p.name}: <span className="font-semibold text-slate-900">{p.name === "conversion" ? `${p.value}%` : p.name === "customers" ? p.value : `$${(p.value / 1000).toFixed(1)}K`}</span>
        </p>
      ))}
    </div>
  );
}

export function HomeAnalytics() {
  const [period, setPeriod] = useState("30");
  const data = dataMap[period];

  return (
    <SectionWrapper id="analytics">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
        <SectionHeader align="left" title="Turn Data Into Better Decisions." description="Real-time analytics and reporting to help you understand and grow your business." />
        <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1 shrink-0">
          {periods.map((p) => (
            <button
              key={p.value}
              onClick={() => setPeriod(p.value)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                period === p.value
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl border border-slate-200 p-4 md:p-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Revenue", value: "$48.2K", change: "+32%" },
            { label: "Customers", value: "1,248", change: "+24" },
            { label: "Conversion", value: "18.6%", change: "+2.4%" },
            { label: "Active Users", value: "847", change: "+12%" },
          ].map((s) => (
            <div key={s.label} className="p-3 bg-slate-50 rounded-xl">
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-medium">{s.label}</p>
              <p className="text-xl font-bold text-slate-900 mt-1">{s.value}</p>
              <p className="text-[10px] text-emerald-500 font-medium mt-0.5">{s.change}</p>
            </div>
          ))}
        </div>

        <div className="h-[280px] md:h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f6ef7" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#4f6ef7" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} interval={period === "90" ? 8 : period === "30" ? 4 : 0} />
              <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="revenue" stroke="#4f6ef7" strokeWidth={2} fill="url(#colorRevenue)" />
              <Area type="monotone" dataKey="customers" name="customers" stroke="#06b6d4" strokeWidth={2} fill="url(#colorCustomers)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}