"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Clock,
  ArrowRight,
  User,
  Calendar,
  Mail,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  SectionWrapper,
  SectionHeader,
} from "@/components/shared/section-wrapper";

// ─── Types ───────────────────────────────────────────────────────────────────

type Category =
  | "All"
  | "Business"
  | "Product"
  | "Automation"
  | "Growth"
  | "Technology";

interface Article {
  id: number;
  title: string;
  description: string;
  category: Category;
  date: string;
  readTime: string;
  author: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

const categories: Category[] = [
  "All",
  "Business",
  "Product",
  "Automation",
  "Growth",
  "Technology",
];

const categoryColors: Record<Exclude<Category, "All">, string> = {
  Business: "bg-emerald-500",
  Product: "bg-primary",
  Automation: "bg-amber-500",
  Growth: "bg-rose-500",
  Technology: "bg-cyan-500",
};

const categoryBadgeStyles: Record<
  Exclude<Category, "All">,
  string
> = {
  Business: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Product: "bg-primary/5 text-primary border-primary/20",
  Automation: "bg-amber-50 text-amber-700 border-amber-200",
  Growth: "bg-rose-50 text-rose-700 border-rose-200",
  Technology: "bg-cyan-50 text-cyan-700 border-cyan-200",
};

const articles: Article[] = [
  {
    id: 1,
    title: "How to Build a Customer-Centric Business in 2026",
    description:
      "Customer expectations are higher than ever. Learn the frameworks and tools that leading companies use to put the customer at the center of every decision.",
    category: "Business",
    date: "Jan 15, 2026",
    readTime: "8 min",
    author: "Sarah Chen",
  },
  {
    id: 2,
    title: "The Complete Guide to Workflow Automation",
    description:
      "From identifying repetitive tasks to selecting the right automation tools, this guide covers everything you need to streamline your daily operations.",
    category: "Automation",
    date: "Jan 12, 2026",
    readTime: "10 min",
    author: "Marcus Rivera",
  },
  {
    id: 3,
    title: "Nexora 3.0: What's New and Why It Matters",
    description:
      "A deep dive into the latest Nexora release — redesigned dashboards, faster performance, and AI-powered insights that change how teams collaborate.",
    category: "Product",
    date: "Jan 8, 2026",
    readTime: "5 min",
    author: "Emily Park",
  },
  {
    id: 4,
    title: "From Startup to Scale-up: Lessons Learned",
    description:
      "Real stories from founders who navigated the tricky transition from early-stage startup to a scalable, sustainable business model.",
    category: "Growth",
    date: "Jan 5, 2026",
    readTime: "7 min",
    author: "David Okonkwo",
  },
  {
    id: 5,
    title: "Understanding Business Analytics: A Practical Guide",
    description:
      "Cut through the jargon and learn which metrics actually matter, how to set up dashboards that drive decisions, and common pitfalls to avoid.",
    category: "Technology",
    date: "Dec 28, 2025",
    readTime: "9 min",
    author: "Aisha Patel",
  },
  {
    id: 6,
    title: "10 Ways to Improve Team Collaboration Remotely",
    description:
      "Remote work doesn't have to mean siloed teams. Discover proven strategies to keep your distributed workforce aligned and productive.",
    category: "Business",
    date: "Dec 22, 2025",
    readTime: "6 min",
    author: "James Liu",
  },
  {
    id: 7,
    title: "Automation vs Manual Work: When to Make the Switch",
    description:
      "Not every process should be automated. Learn how to evaluate which tasks benefit from automation and which still need the human touch.",
    category: "Automation",
    date: "Dec 18, 2025",
    readTime: "5 min",
    author: "Nina Kowalski",
  },
  {
    id: 8,
    title: "How to Choose the Right SaaS Tools for Your Team",
    description:
      "With thousands of SaaS products on the market, picking the right stack is overwhelming. This framework helps you evaluate and decide with confidence.",
    category: "Technology",
    date: "Dec 15, 2025",
    readTime: "7 min",
    author: "Tomás Herrera",
  },
];

// ─── Featured article data ───────────────────────────────────────────────────

const featuredArticle = {
  title: "5 Strategies to Scale Your Business Without Burning Out",
  description:
    "Growth at all costs is a recipe for disaster. Discover how successful founders balance ambitious targets with sustainable habits — from delegating strategically to leveraging automation, these strategies will help you scale without sacrificing your well-being or your team's morale.",
  author: "Sarah Chen",
  role: "Head of Content",
  readTime: "6 min read",
};

// ─── Animation variants ──────────────────────────────────────────────────────

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

// ─── Component ───────────────────────────────────────────────────────────────

export function ResourcesContent() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = articles.filter((article) => {
    const matchesCategory =
      activeCategory === "All" || article.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      {/* ─── Hero ────────────────────────────────────────────────────────── */}
      <SectionWrapper id="resources-hero" className="bg-grid-pattern">
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Badge
              variant="outline"
              className="mb-6 px-4 py-1.5 text-sm font-medium border-primary/20 bg-primary/5 text-primary"
            >
              <BookOpen className="size-3.5 mr-1.5" />
              Resources & Blog
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight"
          >
            Insights For Modern{" "}
            <span className="text-gradient">Businesses.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto"
          >
            Expert guides, actionable tips, and industry insights to help you
            navigate the challenges of growing a business in a digital-first world.
          </motion.p>
        </div>
      </SectionWrapper>

      {/* ─── Featured Article ─────────────────────────────────────────────── */}
      <SectionWrapper variant="muted" id="featured-article">
        <SectionHeader
          badge="Featured"
          title="Editor's Pick"
          description="Our most popular article this month — a must-read for every business leader."
          align="left"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 p-6 sm:p-8 md:p-10 lg:p-12 border border-primary/10">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
                <div className="flex-1">
                  <Badge className="mb-4 bg-rose-50 text-rose-700 border border-rose-200">
                    Growth
                  </Badge>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight leading-tight max-w-2xl">
                    {featuredArticle.title}
                  </h3>
                  <p className="mt-4 text-slate-500 leading-relaxed max-w-2xl text-base md:text-lg">
                    {featuredArticle.description}
                  </p>

                  <div className="mt-6 flex items-center gap-4 text-sm text-slate-500">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="size-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-700">
                          {featuredArticle.author}
                        </p>
                        <p className="text-xs text-slate-400">
                          {featuredArticle.role}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400">
                      <Clock className="size-3.5" />
                      <span>{featuredArticle.readTime}</span>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Button size="lg" className="group">
                      Read Article
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </div>

                {/* Decorative illustration placeholder */}
                <div className="hidden lg:flex items-center justify-center w-72 h-72 xl:w-80 xl:h-80 rounded-2xl bg-white/60 backdrop-blur-sm border border-primary/10 shrink-0">
                  <div className="text-center p-6">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="size-8 text-primary" />
                    </div>
                    <p className="text-sm font-medium text-slate-600">
                      Featured
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      This month's top read
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </SectionWrapper>

      {/* ─── Search & Filter + Article Grid ───────────────────────────────── */}
      <SectionWrapper id="articles">
        <SectionHeader
          badge="All Articles"
          title="Browse Our Latest"
          description="Filter by category or search for topics that matter to you."
          align="center"
        />

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mb-10"
        >
          {/* Search */}
          <div className="relative max-w-md mx-auto mb-6">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <Input
              placeholder="Search articles..."
              className="pl-10 h-11 rounded-xl bg-slate-50 border-slate-200 focus-visible:bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
                    ${
                      isActive
                        ? "bg-primary text-white shadow-md shadow-primary/25"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                    }
                  `}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Article Grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCategory + searchQuery}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredArticles.map((article) => (
              <motion.article
                key={article.id}
                variants={itemVariants}
                layout
                className="group relative bg-white rounded-xl border border-slate-200/80 overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-slate-200/50 hover:border-slate-300/80"
              >
                {/* Colored top accent bar */}
                <div
                  className={`h-0.5 ${categoryColors[article.category]}`}
                />

                <div className="p-6">
                  {/* Category badge */}
                  <Badge
                    variant="outline"
                    className={`mb-4 text-xs ${categoryBadgeStyles[article.category]}`}
                  >
                    {article.category}
                  </Badge>

                  {/* Title */}
                  <h3 className="text-lg font-semibold text-slate-900 leading-snug tracking-tight group-hover:text-primary transition-colors duration-200">
                    {article.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2.5 text-sm text-slate-500 leading-relaxed line-clamp-2">
                    {article.description}
                  </p>

                  {/* Meta info */}
                  <div className="mt-5 pt-5 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <User className="size-3" />
                        <span>{article.author}</span>
                      </div>
                      <span className="text-slate-200">·</span>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="size-3" />
                        <span>{article.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Clock className="size-3" />
                      <span>{article.readTime}</span>
                    </div>
                  </div>

                  {/* Read More link */}
                  <div className="mt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                      Read More
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty state */}
        {filteredArticles.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-4">
              <Search className="size-7 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-700">
              No articles found
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Try a different search term or category.
            </p>
          </motion.div>
        )}
      </SectionWrapper>

      {/* ─── Newsletter CTA ───────────────────────────────────────────────── */}
      <SectionWrapper variant="dark" id="newsletter">
        <div className="text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mx-auto mb-6">
              <Mail className="size-7 text-primary-foreground" />
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight"
          >
            Stay Updated
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="mt-4 text-lg text-slate-400 leading-relaxed"
          >
            Get the latest articles, guides, and insights delivered straight to
            your inbox. No spam, just value.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-8 flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto"
          >
            <Input
              type="email"
              placeholder="you@company.com"
              className="h-11 rounded-xl bg-white/10 border-white/10 text-white placeholder:text-slate-500 focus-visible:bg-white/15 focus-visible:border-primary/50"
            />
            <Button
              size="lg"
              className="w-full sm:w-auto rounded-xl whitespace-nowrap"
            >
              Subscribe
              <ArrowRight className="size-4" />
            </Button>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-4 text-xs text-slate-500"
          >
            Join 12,000+ subscribers. Unsubscribe anytime.
          </motion.p>
        </div>
      </SectionWrapper>
    </>
  );
}
