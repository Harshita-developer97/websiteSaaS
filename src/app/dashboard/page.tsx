"use client";

import { useSession, signOut } from "next-auth/react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Workflow,
  BarChart3,
  FileText,
  Settings,
  LogOut,
  Bell,
  Search,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: Users, label: "Customers" },
  { icon: Workflow, label: "Workflows" },
  { icon: BarChart3, label: "Analytics" },
  { icon: FileText, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

const stats = [
  { label: "Revenue", value: "$48,256", change: "+32%", up: true },
  { label: "Customers", value: "1,248", change: "+24 this week", up: true },
  { label: "Conversion", value: "18.6%", change: "+2.4%", up: true },
  { label: "Tasks Done", value: "342", change: "89% rate", up: true },
];

const recentActivity = [
  { text: "New customer signed up", time: "2 min ago", color: "bg-emerald-500" },
  { text: "Invoice #1042 paid", time: "15 min ago", color: "bg-blue-500" },
  { text: "Workflow completed", time: "1 hour ago", color: "bg-violet-500" },
  { text: "Team report generated", time: "3 hours ago", color: "bg-amber-500" },
  { text: "New integration added", time: "5 hours ago", color: "bg-primary" },
];

export default function DashboardPage() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-white border-r border-slate-200 p-4 shrink-0">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 px-2 py-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="text-lg font-bold text-slate-900">Nexora</span>
        </Link>

        {/* Nav items */}
        <nav className="flex-1 space-y-1">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? "bg-primary/10 text-primary"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              }`}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </nav>

        {/* User profile */}
        <div className="border-t border-slate-100 pt-4 mt-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">
                {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">
                {session?.user?.name || "User"}
              </p>
              <p className="text-[10px] text-slate-400 truncate">
                {session?.user?.email || ""}
              </p>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
              aria-label="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6 shrink-0">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">Dashboard</h1>
            <p className="text-xs text-slate-400">
              Welcome back, {session?.user?.name?.split(" ")[0] || "User"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-1.5 border border-slate-200">
              <Search className="h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent text-sm text-slate-600 outline-none w-40"
              />
            </div>
            <button className="relative p-2 rounded-lg hover:bg-slate-50 transition-colors">
              <Bell className="h-4 w-4 text-slate-500" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="md:hidden w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">
                {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
              </span>
            </div>
          </div>
        </header>

        {/* Dashboard content */}
        <main className="flex-1 p-4 md:p-6 space-y-6 overflow-y-auto">
          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-xl border border-slate-200 p-4"
              >
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">
                  {stat.label}
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                <div className="flex items-center gap-1 mt-1">
                  {stat.up ? (
                    <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-500" />
                  )}
                  <p className="text-xs font-medium text-emerald-500">{stat.change}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Chart + Activity */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Revenue chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">Revenue Overview</h2>
                  <p className="text-xs text-slate-400">Monthly revenue trend</p>
                </div>
                <button className="p-1 rounded hover:bg-slate-50">
                  <MoreHorizontal className="h-4 w-4 text-slate-400" />
                </button>
              </div>
              <div className="flex items-end gap-2 h-48">
                {[35, 52, 41, 68, 55, 78, 62, 85, 70, 92, 80, 95].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-sm bg-primary/20 relative group cursor-pointer"
                      style={{ height: `${h * 2}px` }}
                    >
                      <div
                        className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-sm transition-all"
                        style={{ height: `${h}%` }}
                      />
                    </div>
                    <span className="text-[9px] text-slate-400">
                      {["J","F","M","A","M","J","J","A","S","O","N","D"][i]}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Activity feed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-xl border border-slate-200 p-5"
            >
              <h2 className="text-sm font-semibold text-slate-900 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full ${item.color} mt-1.5 shrink-0`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-700">{item.text}</p>
                      <p className="text-[11px] text-slate-400">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl border border-slate-200 p-5"
          >
            <h2 className="text-sm font-semibold text-slate-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Add Customer", icon: Users },
                { label: "Create Workflow", icon: Workflow },
                { label: "View Reports", icon: FileText },
                { label: "Analytics", icon: TrendingUp },
              ].map((action) => (
                <button
                  key={action.label}
                  className="flex flex-col items-center gap-2 p-4 rounded-xl border border-slate-200 hover:border-primary/20 hover:bg-primary/5 transition-colors"
                >
                  <action.icon className="h-5 w-5 text-primary" />
                  <span className="text-xs font-medium text-slate-700">{action.label}</span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Back to site */}
          <div className="pt-4">
            <Link href="/">
              <Button variant="ghost" className="text-slate-500 hover:text-slate-700">
                ← Back to website
              </Button>
            </Link>
          </div>
        </main>
      </div>
    </div>
  );
}
