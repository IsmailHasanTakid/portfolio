"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
    ExternalLink,
    GitBranch,
    ShieldCheck,
    CreditCard,
    Database,
    Layers,
    CheckCircle2,
    Copy,
    Check,
    Sparkles,
    User,
    Store,
    ShieldAlert,
    ArrowUpRight,
    Lock,
    Search,
    Server,
    Smartphone,
    Sun,
    Moon,
    Maximize2,
    X,
    Webhook,
    Scale,
} from "lucide-react";

type RoleKey = "customer" | "vendor" | "admin";

interface RoleData {
    id: RoleKey;
    label: string;
    badge: string;
    title: string;
    subtitle: string;
    image: string;
    accentColor: string;
    highlights: string[];
    securityRule: string;
}

const ROLES_DATA: Record<RoleKey, RoleData> = {
    customer: {
        id: "customer",
        label: "Customer Experience",
        badge: "B2C Ordering Flow",
        title: "Seamless Discovery, Filtering & Real-Time Order Tracking",
        subtitle:
            "Customers explore approved local pizzerias, filter by category or city, and track order lifecycles from pending to accepted.",
        image: "/projects/customer.png",
        accentColor: "from-orange-500 to-red-600",
        highlights: [
            "Public menu browsing with multi-criteria search, category filters, location filtering & ascending/descending price sorting.",
            "Protected item details (/menu/[id]) with duplicate-order prevention for the same item & delivery date.",
            "Interactive Customer Dashboard displaying order statistics (Total, Pending, Accepted, Rejected) and one-click pending order cancellation.",
            "Self-order restriction: prevents users from ordering their own listed items if they also hold vendor privileges.",
        ],
        securityRule:
            "Server-enforced ownership checks ensure customers can only view or cancel their own pending orders.",
    },
    vendor: {
        id: "vendor",
        label: "Vendor (Restaurant)",
        badge: "B2B SaaS & Stripe",
        title: "Restaurant Menu Management & Tiered Subscription Monetization",
        subtitle:
            "Restaurant owners publish dishes via ImgBB, manage incoming kitchen orders, and unlock unlimited listings via Stripe Checkout.",
        image: "/projects/vendor.png",
        accentColor: "from-amber-500 to-orange-600",
        highlights: [
            "Full CRUD menu management with direct file upload to ImgBB and Admin approval status tracking (Pending, Approved, Rejected).",
            "Freemium business rule enforcement: Free tier capped at 3 active menu items; Premium unlocks unlimited items & homepage spotlight.",
            "Real-time Customer Orders queue allowing vendors to Accept or Reject pending orders once, with instant customer visibility.",
            "Stripe Checkout integration where Premium status & badges activate strictly after verified Stripe webhook signature confirmation.",
        ],
        securityRule:
            "Backend validates vendor ownership before any menu mutation or order status transition, blocking cross-vendor tampering.",
    },
    admin: {
        id: "admin",
        label: "Admin Governance",
        badge: "Platform Control",
        title: "Platform Moderation, User Governance & Immutable Ledger",
        subtitle:
            "Complete administrative oversight to moderate menu quality, block malicious accounts, and audit Stripe subscription revenue.",
        image: "/projects/admin.png",
        accentColor: "from-red-600 to-rose-700",
        highlights: [
            "Platform-wide analytics overview tracking total users, vendors, customers, pending menu reviews, and gross transactions.",
            "User Management console with instant search, role filtering, and one-click Block/Unblock controls that immediately revoke API access.",
            "Menu Moderation pipeline to approve, reject, or remove submitted items before they ever appear on the public storefront.",
            "Read-only Stripe Transactions audit log ensuring financial integrity—even admins cannot alter payment statuses.",
        ],
        securityRule:
            "Admin accounts cannot be created via public signup; every admin endpoint verifies JWT claims + database role on the Express server.",
    },
};

const WORKFLOW_STEPS = [
    {
        step: "01",
        title: "Better Auth + JWT Issuance",
        desc: "Users sign in via Email/Password or Google OAuth. Backend issues & verifies JWT tokens alongside role claims (customer, vendor, admin).",
    },
    {
        step: "02",
        title: "RBAC & Ownership Guard",
        desc: "Express middleware blocks unauthenticated (401), wrong-role or blocked users (403), and cross-vendor/cross-customer mutations.",
    },
    {
        step: "03",
        title: "ImgBB & Menu Moderation",
        desc: "Vendors upload item photos to ImgBB; new dishes start as pending until Admin approves them for public & featured listings.",
    },
    {
        step: "04",
        title: "Stripe Webhook Activation",
        desc: "Checkout redirects never grant Premium alone—verified Stripe webhook events log the transaction and upgrade subscriptionPlan.",
    },
];

const DB_COLLECTIONS = [
    {
        name: "users",
        note: "Better Auth + Role & Subscription State",
        fields:
            "name, email, image, role (vendor | customer | admin), isBlocked, businessName, subscriptionPlan (free | premium), subscriptionExpiresAt",
    },
    {
        name: "menuItems",
        note: "Vendor Catalog & Moderation",
        fields:
            "vendorId (ref: users), itemName, category, description, price, location, images, status (pending | approved | rejected | inactive), createdAt",
    },
    {
        name: "orders",
        note: "Customer Order Lifecycle",
        fields:
            "itemId (ref: menuItems), vendorId (ref: users), customerId (ref: users), deliveryDate, deliveryAddress, message, status (pending | accepted | rejected | cancelled), createdAt",
    },
    {
        name: "transactions",
        note: "Stripe Subscription Audit Log",
        fields:
            "vendorId (ref: users), plan, amount, currency, stripeSessionId, stripeSubscriptionId, status, createdAt",
    },
];

const BUSINESS_RULES = [
    {
        rule: "Free vs. Premium Menu Quota",
        detail:
            "Free vendors can maintain up to 3 active menu items; Premium vendors unlock unlimited active items, homepage spotlight, and a Premium badge.",
    },
    {
        rule: "Single-Transition Order Decision",
        detail:
            "Only pending orders can be accepted or rejected once by the owning vendor; customers can cancel only their own pending orders.",
    },
    {
        rule: "Duplicate Order Prevention",
        detail:
            "Blocks duplicate active orders for the exact same item and delivery date, and prevents vendors from ordering their own listed items.",
    },
    {
        rule: "Immutable Payment Records",
        detail:
            "Admins review transactions and moderate users/menus, but cannot mutate payment records to force failed payments as succeeded.",
    },
];

const TECH_STACK = [
    { name: "Next.js (App Router)", category: "Frontend Framework" },
    { name: "TypeScript", category: "Type Safety" },
    { name: "Tailwind CSS & ShadCN UI", category: "Design System" },
    { name: "Framer Motion", category: "UI Choreography" },
    { name: "Express.js & Node.js", category: "REST API Server" },
    { name: "MongoDB", category: "Database & Aggregation" },
    { name: "Better Auth + JWT", category: "Auth & RBAC" },
    { name: "Stripe + Webhooks", category: "SaaS Billing" },
    { name: "ImgBB API", category: "Media Storage" },
];

const ARCHITECTURE_PILLARS = [
    {
        icon: Lock,
        title: "Hybrid Auth & Express JWT Guard",
        description:
            "Combines Better Auth (Email/Password + Google OAuth) with custom Express JWT verification middleware. Every private route returns 401 for invalid tokens and 403 for unauthorized roles or blocked users.",
    },
    {
        icon: CreditCard,
        title: "Webhook-Verified Stripe Billing",
        description:
            "Vendor upgrades never trust client-side success redirects. Premium badges and unlimited menu quotas unlock only after verifying cryptographic Stripe webhook events on the backend.",
    },
    {
        icon: Database,
        title: "Clean 4-Collection MongoDB Schema",
        description:
            "Normalized relational references across users, menuItems, orders, and transactions—preventing data duplication while powering fast role-specific dashboard aggregations.",
    },
    {
        icon: Search,
        title: "Server-Side Query & Sort Engine",
        description:
            "Dynamic Express query parameters handle keyword search, category/location filtering, and ascending/descending price sorting with zero reload glitches on production routes.",
    },
];

export default function PizzaHubCaseStudy() {
    const [activeRole, setActiveRole] = useState<RoleKey>("customer");
    const [copiedField, setCopiedField] = useState<string | null>(null);
    const [isLightMode, setIsLightMode] = useState(false);
    const [zoomedImage, setZoomedImage] = useState<{
        src: string;
        title: string;
    } | null>(null);

    const handleCopy = (text: string, field: string) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const currentRole = ROLES_DATA[activeRole];

    return (
        <div
            className={`min-h-screen transition-colors duration-300 overflow-x-hidden ${isLightMode
                ? "bg-[#FFFBF5] text-stone-900 selection:bg-orange-500/20 selection:text-orange-900"
                : "bg-[#0B0A0A] text-stone-100 selection:bg-orange-500/30 selection:text-orange-200"
                }`}
        >
            {/* Ambient Background Glows */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div
                    className={`absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[900px] rounded-full blur-[130px] ${isLightMode
                        ? "bg-gradient-to-r from-orange-300/35 via-red-200/30 to-amber-200/35"
                        : "bg-gradient-to-r from-red-600/15 via-orange-500/15 to-amber-500/10"
                        }`}
                />
                <div
                    className={`absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full blur-[120px] ${isLightMode ? "bg-orange-200/35" : "bg-orange-600/10"
                        }`}
                />
            </div>

            <main className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-24">
                {/* ================= TOP UTILITY BAR (THEME TOGGLE) ================= */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs sm:text-sm font-medium ${isLightMode
                            ? "border-orange-300 bg-orange-100/80 text-orange-800"
                            : "border-orange-500/30 bg-orange-500/10 text-orange-300"
                            }`}
                    >
                        <Sparkles className="h-3.5 w-3.5 text-orange-500" />
                        <span>Full-Stack Case Study • Multi-Role SaaS & Food Delivery</span>
                    </motion.div>

                    <button
                        onClick={() => setIsLightMode((prev) => !prev)}
                        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${isLightMode
                            ? "border-stone-300 bg-white text-stone-800 hover:bg-stone-100 shadow-sm"
                            : "border-stone-800 bg-stone-900/80 text-stone-200 hover:border-orange-500/40"
                            }`}
                    >
                        {isLightMode ? (
                            <>
                                <Moon className="h-3.5 w-3.5 text-orange-600" />
                                <span>Dark Mode</span>
                            </>
                        ) : (
                            <>
                                <Sun className="h-3.5 w-3.5 text-amber-400" />
                                <span>Light Mode</span>
                            </>
                        )}
                    </button>
                </div>

                {/* ================= HERO SECTION ================= */}
                <section className="space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.05 }}
                            className="lg:col-span-7 space-y-6"
                        >
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                                PizzaHub —{" "}
                                <span className="bg-gradient-to-r from-orange-500 via-red-500 to-amber-500 bg-clip-text text-transparent">
                                    Multi-Vendor Pizza Ordering
                                </span>{" "}
                                Platform
                            </h1>

                            <p
                                className={`text-base sm:text-lg leading-relaxed max-w-2xl ${isLightMode ? "text-stone-700" : "text-stone-300"
                                    }`}
                            >
                                A production-grade, role-based food ordering and restaurant SaaS
                                platform engineered with{" "}
                                <strong className={isLightMode ? "text-stone-950" : "text-white"}>
                                    Next.js App Router
                                </strong>
                                ,{" "}
                                <strong className={isLightMode ? "text-stone-950" : "text-white"}>
                                    Express.js
                                </strong>
                                ,{" "}
                                <strong className={isLightMode ? "text-stone-950" : "text-white"}>
                                    Better Auth
                                </strong>
                                , and{" "}
                                <strong className={isLightMode ? "text-stone-950" : "text-white"}>
                                    Stripe Webhooks
                                </strong>
                                . Built to handle real-world multi-tenant permissions, freemium
                                vendor subscriptions, and end-to-end order lifecycles.
                            </p>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center gap-3 pt-2">
                                <a
                                    href="https://pizzahub-takid.vercel.app"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 hover:brightness-110 transition"
                                >
                                    <span>Live Production Demo</span>
                                    <ExternalLink className="h-4 w-4" />
                                </a>

                                <a
                                    href="https://github.com/IsmailHasanTakid/Pizzahub-frontend"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${isLightMode
                                        ? "border-stone-300 bg-white text-stone-800 hover:border-orange-500"
                                        : "border-stone-700/80 bg-stone-900/80 text-stone-200 hover:border-orange-500/50 hover:text-white"
                                        }`}
                                >
                                    <GitBranch className="h-4 w-4 text-orange-500" />
                                    <span>Client Repo</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                                </a>

                                <a
                                    href="https://github.com/IsmailHasanTakid/Pizzahub-backend"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition ${isLightMode
                                        ? "border-stone-300 bg-white text-stone-800 hover:border-orange-500"
                                        : "border-stone-700/80 bg-stone-900/80 text-stone-200 hover:border-orange-500/50 hover:text-white"
                                        }`}
                                >
                                    <Server className="h-4 w-4 text-orange-500" />
                                    <span>Server Repo</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                                </a>
                            </div>
                        </motion.div>

                        {/* Recruiter Quick-Test Credentials Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.55, delay: 0.15 }}
                            className={`lg:col-span-5 rounded-2xl border p-6 shadow-2xl backdrop-blur-xl ${isLightMode
                                ? "border-stone-200 bg-white/90"
                                : "border-stone-800 bg-stone-900/70"
                                }`}
                        >
                            <div
                                className={`flex items-center justify-between border-b pb-4 mb-4 ${isLightMode ? "border-stone-200" : "border-stone-800"
                                    }`}
                            >
                                <div>
                                    <span className="text-xs font-semibold uppercase tracking-wider text-orange-500">
                                        Recruiter Sandbox
                                    </span>
                                    <h2 className="text-lg font-bold mt-0.5">
                                        One-Click Demo Credentials
                                    </h2>
                                </div>
                                <ShieldCheck className="h-6 w-6 text-emerald-500" />
                            </div>

                            <div className="space-y-3 text-sm">
                                {[
                                    {
                                        role: "Admin Access",
                                        email: "admin@pizzahub.com",
                                        pass: "Admin@123",
                                    },
                                    {
                                        role: "Vendor Account",
                                        email: "vendor@pizzahub.com",
                                        pass: "Vendor@123",
                                    },
                                    {
                                        role: "Customer Account",
                                        email: "customer@pizzahub.com",
                                        pass: "Customer@123",
                                    },
                                ].map((cred) => (
                                    <div
                                        key={cred.role}
                                        className={`rounded-xl border p-3 space-y-1.5 ${isLightMode
                                            ? "border-stone-200 bg-stone-50"
                                            : "border-stone-800/90 bg-stone-950/70"
                                            }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold text-orange-500 text-xs">
                                                {cred.role}
                                            </span>
                                            <span className="text-[11px] opacity-60">
                                                Verified Live
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between gap-2 text-xs">
                                            <code className="truncate">{cred.email}</code>
                                            <button
                                                onClick={() => handleCopy(cred.email, cred.email)}
                                                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] transition shrink-0 ${isLightMode
                                                    ? "bg-stone-200 text-stone-800 hover:bg-stone-300"
                                                    : "bg-stone-800 text-stone-200 hover:bg-stone-700"
                                                    }`}
                                                title="Copy Email"
                                            >
                                                {copiedField === cred.email ? (
                                                    <Check className="h-3 w-3 text-emerald-500" />
                                                ) : (
                                                    <Copy className="h-3 w-3" />
                                                )}
                                                <span>
                                                    {copiedField === cred.email ? "Copied" : "Email"}
                                                </span>
                                            </button>
                                        </div>
                                        <div className="flex items-center justify-between gap-2 text-xs opacity-80">
                                            <code>Pass: {cred.pass}</code>
                                            <button
                                                onClick={() =>
                                                    handleCopy(cred.pass, `${cred.role}-pass`)
                                                }
                                                className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] transition shrink-0 ${isLightMode
                                                    ? "bg-stone-200 text-stone-800 hover:bg-stone-300"
                                                    : "bg-stone-800 text-stone-200 hover:bg-stone-700"
                                                    }`}
                                                title="Copy Password"
                                            >
                                                {copiedField === `${cred.role}-pass` ? (
                                                    <Check className="h-3 w-3 text-emerald-500" />
                                                ) : (
                                                    <Copy className="h-3 w-3" />
                                                )}
                                                <span>
                                                    {copiedField === `${cred.role}-pass`
                                                        ? "Copied"
                                                        : "Pass"}
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ================= INTERACTIVE 3-ROLE DASHBOARD SHOWCASE ================= */}
                <section className="space-y-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div className="space-y-2">
                            <span className="text-xs font-semibold uppercase tracking-widest text-orange-500">
                                Role-Based Architecture & UI
                            </span>
                            <h2 className="text-2xl sm:text-4xl font-bold">
                                Three Distinct Workspaces, One Unified System
                            </h2>
                            <p
                                className={`text-sm sm:text-base max-w-2xl ${isLightMode ? "text-stone-600" : "text-stone-400"
                                    }`}
                            >
                                Switch between Customer, Vendor, and Admin views to inspect the
                                live dashboard interfaces, or click any screenshot to zoom in.
                            </p>
                        </div>

                        {/* Animated Role Switcher Tabs */}
                        <div
                            className={`inline-flex rounded-2xl border p-1.5 self-start md:self-auto ${isLightMode
                                ? "border-stone-200 bg-stone-100"
                                : "border-stone-800 bg-stone-900/90"
                                }`}
                        >
                            {(
                                [
                                    { key: "customer", label: "Customer", icon: User },
                                    { key: "vendor", label: "Vendor", icon: Store },
                                    { key: "admin", label: "Admin", icon: ShieldAlert },
                                ] as const
                            ).map((tab) => {
                                const Icon = tab.icon;
                                const isActive = activeRole === tab.key;
                                return (
                                    <button
                                        key={tab.key}
                                        onClick={() => setActiveRole(tab.key)}
                                        className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${isActive
                                            ? "text-white"
                                            : isLightMode
                                                ? "text-stone-600 hover:text-stone-900"
                                                : "text-stone-400 hover:text-stone-200"
                                            }`}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="activeRolePill"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 380,
                                                    damping: 30,
                                                }}
                                                className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 shadow-md shadow-orange-600/25"
                                            />
                                        )}
                                        <Icon className="relative z-10 h-4 w-4" />
                                        <span className="relative z-10">{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Animated Role Content Card */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentRole.id}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -14 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-3xl border p-5 sm:p-8 shadow-2xl backdrop-blur-xl ${isLightMode
                                ? "border-stone-200 bg-white/90"
                                : "border-stone-800/90 bg-stone-900/60"
                                }`}
                        >
                            {/* Left: Browser Mockup Screenshot */}
                            <div className="lg:col-span-7 flex flex-col justify-center">
                                <div
                                    className={`overflow-hidden rounded-2xl border shadow-2xl ${isLightMode
                                        ? "border-stone-200 bg-stone-100"
                                        : "border-stone-700/70 bg-stone-950"
                                        }`}
                                >
                                    {/* Browser Top Chrome */}
                                    <div
                                        className={`flex items-center justify-between border-b px-4 py-2.5 ${isLightMode
                                            ? "border-stone-200 bg-stone-50"
                                            : "border-stone-800 bg-stone-900/90"
                                            }`}
                                    >
                                        <div className="flex items-center gap-1.5">
                                            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                                        </div>
                                        <div
                                            className={`rounded-md px-3 py-1 text-[11px] font-mono truncate max-w-[200px] sm:max-w-xs ${isLightMode
                                                ? "bg-stone-200/80 text-stone-600"
                                                : "bg-stone-950/90 text-stone-400"
                                                }`}
                                        >
                                            pizzahub.app/dashboard/{currentRole.id}
                                        </div>
                                        <button
                                            onClick={() =>
                                                setZoomedImage({
                                                    src: currentRole.image,
                                                    title: `${currentRole.label} Dashboard`,
                                                })
                                            }
                                            className="inline-flex items-center gap-1 rounded-md bg-orange-500/15 px-2 py-1 text-[11px] font-semibold text-orange-500 hover:bg-orange-500/25 transition"
                                            title="Full-screen preview"
                                        >
                                            <Maximize2 className="h-3 w-3" />
                                            <span className="hidden sm:inline">Expand</span>
                                        </button>
                                    </div>

                                    {/* Screenshot Container */}
                                    <div
                                        onClick={() =>
                                            setZoomedImage({
                                                src: currentRole.image,
                                                title: `${currentRole.label} Dashboard`,
                                            })
                                        }
                                        className="relative aspect-[16/10] w-full bg-stone-950 cursor-zoom-in group"
                                    >
                                        <Image
                                            src={currentRole.image}
                                            alt={`${currentRole.label} Dashboard Screenshot`}
                                            fill
                                            className="object-cover object-top group-hover:scale-[1.015] transition-transform duration-300"
                                            sizes="(max-width: 1024px) 100vw, 60vw"
                                            priority
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Right: Role Responsibilities & Security */}
                            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                                <div className="space-y-4">
                                    <div
                                        className={`inline-flex items-center rounded-lg bg-gradient-to-r ${currentRole.accentColor} px-3 py-1 text-xs font-bold text-white`}
                                    >
                                        {currentRole.label}
                                    </div>

                                    <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                                        {currentRole.title}
                                    </h3>

                                    <p
                                        className={`text-sm leading-relaxed ${isLightMode ? "text-stone-600" : "text-stone-300"
                                            }`}
                                    >
                                        {currentRole.subtitle}
                                    </p>

                                    <ul className="space-y-3 pt-2">
                                        {currentRole.highlights.map((item, idx) => (
                                            <motion.li
                                                key={idx}
                                                initial={{ opacity: 0, x: 10 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: 0.06 * idx }}
                                                className="flex items-start gap-2.5 text-sm"
                                            >
                                                <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0 mt-0.5" />
                                                <span>{item}</span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Security Callout Box */}
                                <div
                                    className={`rounded-xl border p-4 ${isLightMode
                                        ? "border-orange-300 bg-orange-50"
                                        : "border-orange-500/25 bg-orange-500/10"
                                        }`}
                                >
                                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-500 mb-1">
                                        <Lock className="h-3.5 w-3.5" />
                                        <span>Backend Security Enforcement</span>
                                    </div>
                                    <p
                                        className={`text-xs leading-relaxed ${isLightMode ? "text-stone-700" : "text-stone-300"
                                            }`}
                                    >
                                        {currentRole.securityRule}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* All 3 Screenshots Quick Comparison Strip */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                        {(["customer", "vendor", "admin"] as RoleKey[]).map((roleKey) => {
                            const item = ROLES_DATA[roleKey];
                            const selected = activeRole === roleKey;
                            return (
                                <button
                                    key={roleKey}
                                    onClick={() => setActiveRole(roleKey)}
                                    className={`group text-left rounded-2xl border p-3 transition-all ${selected
                                        ? "border-orange-500 bg-orange-500/10 shadow-lg shadow-orange-500/10"
                                        : isLightMode
                                            ? "border-stone-200 bg-white hover:border-stone-300"
                                            : "border-stone-800 bg-stone-900/50 hover:border-stone-700"
                                        }`}
                                >
                                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-stone-800/30 mb-3">
                                        <Image
                                            src={item.image}
                                            alt={item.label}
                                            fill
                                            className="object-cover object-top group-hover:scale-105 transition-transform duration-300"
                                            sizes="(max-width: 640px) 100vw, 33vw"
                                        />
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-bold">{item.label}</span>
                                        <span className="text-xs text-orange-500 font-medium">
                                            {selected ? "Viewing" : "Inspect →"}
                                        </span>
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* ================= END-TO-END AUTH, RBAC & STRIPE WEBHOOK FLOW ================= */}
                <section className="space-y-8">
                    <div className="space-y-2">
                        <span className="text-xs font-semibold uppercase tracking-widest text-orange-500">
                            System Lifecycle
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-bold">
                            Authentication, RBAC & Stripe Webhook Flow
                        </h2>
                        <p
                            className={`text-sm sm:text-base max-w-2xl ${isLightMode ? "text-stone-600" : "text-stone-400"
                                }`}
                        >
                            How requests move securely across Next.js App Router, Express JWT
                            middleware, MongoDB, and verified Stripe webhooks.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {WORKFLOW_STEPS.map((item, idx) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.4, delay: idx * 0.08 }}
                                className={`rounded-2xl border p-5 space-y-3 ${isLightMode
                                    ? "border-stone-200 bg-white shadow-sm"
                                    : "border-stone-800 bg-stone-900/60"
                                    }`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-red-600 text-xs font-extrabold text-white">
                                        {item.step}
                                    </span>
                                    <Webhook className="h-4 w-4 text-orange-500/80" />
                                </div>
                                <h3 className="text-base font-bold">{item.title}</h3>
                                <p
                                    className={`text-xs sm:text-sm leading-relaxed ${isLightMode ? "text-stone-600" : "text-stone-300"
                                        }`}
                                >
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ================= ENGINEERING & SECURITY ARCHITECTURE ================= */}
                <section className="space-y-8">
                    <div className="space-y-2">
                        <span className="text-xs font-semibold uppercase tracking-widest text-orange-500">
                            Under The Hood
                        </span>
                        <h2 className="text-2xl sm:text-4xl font-bold">
                            Production Engineering & Security Highlights
                        </h2>
                        <p
                            className={`text-sm sm:text-base max-w-2xl ${isLightMode ? "text-stone-600" : "text-stone-400"
                                }`}
                        >
                            Designed beyond static CRUD—solving real-world state persistence,
                            payment verification, and multi-role access control.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {ARCHITECTURE_PILLARS.map((pillar, index) => {
                            const Icon = pillar.icon;
                            return (
                                <motion.div
                                    key={pillar.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-50px" }}
                                    transition={{ duration: 0.45, delay: index * 0.08 }}
                                    className={`rounded-2xl border p-6 hover:border-orange-500/40 transition-colors ${isLightMode
                                        ? "border-stone-200 bg-white shadow-sm"
                                        : "border-stone-800 bg-stone-900/60"
                                        }`}
                                >
                                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500/15 text-orange-500 border border-orange-500/25">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <h3 className="text-lg font-bold mb-2">{pillar.title}</h3>
                                    <p
                                        className={`text-sm leading-relaxed ${isLightMode ? "text-stone-600" : "text-stone-300"
                                            }`}
                                    >
                                        {pillar.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>

                {/* ================= 4-COLLECTION MONGODB SCHEMA & BUSINESS RULES ================= */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* MongoDB Collections */}
                    <div
                        className={`lg:col-span-7 rounded-3xl border p-6 sm:p-8 space-y-5 ${isLightMode
                            ? "border-stone-200 bg-white shadow-sm"
                            : "border-stone-800 bg-stone-900/60"
                            }`}
                    >
                        <div className="flex items-center gap-2.5">
                            <Database className="h-5 w-5 text-orange-500" />
                            <h2 className="text-xl sm:text-2xl font-bold">
                                MongoDB Relational Schema (4 Collections)
                            </h2>
                        </div>

                        <div className="space-y-3">
                            {DB_COLLECTIONS.map((col) => (
                                <div
                                    key={col.name}
                                    className={`rounded-xl border p-4 space-y-1.5 ${isLightMode
                                        ? "border-stone-200 bg-stone-50"
                                        : "border-stone-800 bg-stone-950/70"
                                        }`}
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <code className="text-sm font-bold text-orange-500">
                                            {col.name}
                                        </code>
                                        <span className="text-xs opacity-70">{col.note}</span>
                                    </div>
                                    <p
                                        className={`text-xs font-mono leading-relaxed ${isLightMode ? "text-stone-700" : "text-stone-300"
                                            }`}
                                    >
                                        {col.fields}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Core Business Rules */}
                    <div
                        className={`lg:col-span-5 rounded-3xl border p-6 sm:p-8 space-y-5 ${isLightMode
                            ? "border-stone-200 bg-white shadow-sm"
                            : "border-stone-800 bg-stone-900/60"
                            }`}
                    >
                        <div className="flex items-center gap-2.5">
                            <Scale className="h-5 w-5 text-orange-500" />
                            <h2 className="text-xl sm:text-2xl font-bold">
                                Domain Business Rules
                            </h2>
                        </div>

                        <div className="space-y-3.5">
                            {BUSINESS_RULES.map((item) => (
                                <div
                                    key={item.rule}
                                    className={`rounded-xl border p-3.5 space-y-1 ${isLightMode
                                        ? "border-stone-200 bg-stone-50"
                                        : "border-stone-800/90 bg-stone-950/60"
                                        }`}
                                >
                                    <p className="text-sm font-semibold text-orange-500">
                                        {item.rule}
                                    </p>
                                    <p
                                        className={`text-xs leading-relaxed ${isLightMode ? "text-stone-700" : "text-stone-300"
                                            }`}
                                    >
                                        {item.detail}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ================= TECH STACK & KEY DELIVERABLES ================= */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Tech Stack Grid */}
                    <div
                        className={`lg:col-span-7 rounded-3xl border p-6 sm:p-8 space-y-6 ${isLightMode
                            ? "border-stone-200 bg-white shadow-sm"
                            : "border-stone-800 bg-stone-900/60"
                            }`}
                    >
                        <div className="flex items-center gap-2.5">
                            <Layers className="h-5 w-5 text-orange-500" />
                            <h2 className="text-xl sm:text-2xl font-bold">
                                Technology Stack
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {TECH_STACK.map((tech) => (
                                <div
                                    key={tech.name}
                                    className={`rounded-xl border p-3.5 ${isLightMode
                                        ? "border-stone-200 bg-stone-50"
                                        : "border-stone-800 bg-stone-950/70"
                                        }`}
                                >
                                    <p className="text-sm font-semibold">{tech.name}</p>
                                    <p className="text-xs opacity-65 mt-0.5">{tech.category}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Standout Features Checklist */}
                    <div
                        className={`lg:col-span-5 rounded-3xl border p-6 sm:p-8 space-y-5 ${isLightMode
                            ? "border-stone-200 bg-white shadow-sm"
                            : "border-stone-800 bg-stone-900/60"
                            }`}
                    >
                        <div className="flex items-center gap-2.5">
                            <Smartphone className="h-5 w-5 text-orange-500" />
                            <h2 className="text-xl sm:text-2xl font-bold">
                                Bonus & UX Highlights
                            </h2>
                        </div>

                        <ul className="space-y-3 text-sm">
                            {[
                                "Zero route-reload crashes on Vercel/production private routes",
                                "Interactive Order Status Timeline & Restaurant Ratings/Reviews",
                                "Customer Favorites / Wishlist & Dark/Light Mode support",
                                "Toast-driven error & loading states (zero native browser alerts)",
                                "Fully responsive mobile-first sidebar & card grids",
                            ].map((feature) => (
                                <li key={feature} className="flex items-start gap-2.5">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </main>

            {/* ================= FULL-SCREEN SCREENSHOT LIGHTBOX MODAL ================= */}
            <AnimatePresence>
                {zoomedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setZoomedImage(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
                    >
                        <motion.div
                            initial={{ scale: 0.94, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.94, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-5xl rounded-2xl border border-stone-700 bg-stone-950 overflow-hidden shadow-2xl"
                        >
                            <div className="flex items-center justify-between border-b border-stone-800 bg-stone-900 px-4 py-3">
                                <h3 className="text-sm font-bold text-white">
                                    {zoomedImage.title}
                                </h3>
                                <button
                                    onClick={() => setZoomedImage(null)}
                                    className="inline-flex items-center gap-1 rounded-lg bg-stone-800 px-2.5 py-1.5 text-xs font-medium text-stone-200 hover:bg-red-600 hover:text-white transition"
                                >
                                    <X className="h-4 w-4" />
                                    <span>Close</span>
                                </button>
                            </div>
                            <div className="relative aspect-[16/10] w-full bg-black">
                                <Image
                                    src={zoomedImage.src}
                                    alt={zoomedImage.title}
                                    fill
                                    className="object-contain"
                                    sizes="100vw"
                                />
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}