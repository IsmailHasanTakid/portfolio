"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue, type Variants } from "framer-motion";
import { ArrowUpRight, Sparkles, MoveUpRight, Layers } from "lucide-react";
import type { MouseEvent } from "react";

const projects = [
    {
        number: "01",
        name: "PizzaHub",
        category: "FULL STACK APPLICATION",
        description:
            "A complete pizza ordering and delivery platform connecting customers with restaurants through a seamless digital experience.",
        slug: "pizzahub",
        image: "/projects/pizzahub.png",
        featured: true,
        accent: "orange" as const,
        year: "2026",
    },
    {
        number: "02",
        name: "EDUKIND",
        category: "AI LEARNING ECOSYSTEM",
        description:
            "An intelligent educational ecosystem focused on transforming digital learning through technology and innovation.",
        slug: "edukind",
        image: "/projects/edukind.png",
        featured: false,
        accent: "blue" as const,
        year: "2026",
    },
    {
        number: "03",
        name: "Takid-Barta",
        category: "WEB DEVELOPMENT",
        description:
            "A digital experience built around creativity, development and practical implementation of modern web technologies.",
        slug: "takid-barta",
        image: "/projects/barta.png",
        featured: false,
        accent: "cyan" as const,
        year: "2026",
    },
];

const listVariants: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.14,
        },
    },
};

const rowVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 32,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.75,
            ease: [0.16, 1, 0.3, 1],
        },
    },
};

const accentStyles = {
    orange: {
        pill: "border-orange-400/30 bg-orange-500/10 text-orange-300",
        dot: "bg-orange-400 shadow-[0_0_14px_rgba(251,146,60,0.95)]",
        aura: "rgba(251, 146, 60, 0.14)",
        borderActive: "hover:border-orange-400/45",
        titleHover: "group-hover:text-orange-100",
        orbHover: "group-hover:bg-orange-400 group-hover:border-orange-300 group-hover:text-slate-950",
        bar: "from-orange-400 via-amber-300 to-transparent",
    },
    blue: {
        pill: "border-blue-400/30 bg-blue-500/10 text-blue-300",
        dot: "bg-blue-400 shadow-[0_0_14px_rgba(96,165,250,0.95)]",
        aura: "rgba(96, 165, 250, 0.14)",
        borderActive: "hover:border-blue-400/45",
        titleHover: "group-hover:text-blue-100",
        orbHover: "group-hover:bg-blue-400 group-hover:border-blue-300 group-hover:text-slate-950",
        bar: "from-blue-400 via-indigo-300 to-transparent",
    },
    cyan: {
        pill: "border-cyan-400/30 bg-cyan-500/10 text-cyan-300",
        dot: "bg-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.95)]",
        aura: "rgba(34, 211, 238, 0.14)",
        borderActive: "hover:border-cyan-400/45",
        titleHover: "group-hover:text-cyan-100",
        orbHover: "group-hover:bg-cyan-400 group-hover:border-cyan-300 group-hover:text-slate-950",
        bar: "from-cyan-400 via-teal-300 to-transparent",
    },
};

type ProjectItem = (typeof projects)[number];

function EditorialRowCard({ project, index }: { project: ProjectItem; index: number }) {
    const style = accentStyles[project.accent];
    const isReversed = index % 2 === 1;

    const pointerX = useMotionValue(-999);
    const pointerY = useMotionValue(-999);

    function onCardMouseMove({ currentTarget, clientX, clientY }: MouseEvent<HTMLDivElement>) {
        if (window.matchMedia("(hover: none)").matches) return;
        const rect = currentTarget.getBoundingClientRect();
        pointerX.set(clientX - rect.left);
        pointerY.set(clientY - rect.top);
    }

    const reactiveGlow = useMotionTemplate`radial-gradient(520px circle at ${pointerX}px ${pointerY}px, ${style.aura}, transparent 75%)`;

    return (
        <motion.article variants={rowVariants} className="min-w-0">
            <Link
                href={`/projects/${project.slug}`}
                aria-label={`View ${project.name} project details`}
                className="group block min-w-0 rounded-[26px] outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#04060B] sm:rounded-[32px]"
            >
                <div
                    onMouseMove={onCardMouseMove}
                    className={`relative overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#090D18]/85 p-3 shadow-[0_24px_70px_-25px_rgba(0,0,0,0.9)] transition-all duration-700 sm:rounded-[32px] sm:p-5 lg:p-6 ${style.borderActive} active:scale-[0.99] sm:hover:bg-[#0C1120]/95`}
                >
                    {/* Pointer Spotlight (Desktop) */}
                    <motion.div
                        aria-hidden
                        className="pointer-events-none absolute -inset-px hidden rounded-[32px] opacity-0 transition-opacity duration-500 sm:block sm:group-hover:opacity-100"
                        style={{ background: reactiveGlow }}
                    />

                    {/* Top Glass Rim */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />

                    {/* Asymmetric Split Layout: Visual Canvas + Editorial Dossier */}
                    <div className="relative grid grid-cols-1 items-center gap-5 sm:gap-7 lg:grid-cols-12 lg:gap-10">
                        {/* Visual Frame (7 Cols) */}
                        <div
                            className={`min-w-0 lg:col-span-7 ${isReversed ? "lg:order-2" : "lg:order-1"
                                }`}
                        >
                            <div className="relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#060911] aspect-[16/10] sm:aspect-[16/9] sm:rounded-[24px]">
                                <Image
                                    src={project.image}
                                    alt={`${project.name} project screenshot`}
                                    fill
                                    priority={project.featured}
                                    sizes="(max-width: 1024px) 100vw, 58vw"
                                    className="object-cover transition-transform duration-[1150ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.055]"
                                />

                                {/* Subtle Scrim & Glass Frame */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#04060B]/70 via-transparent to-black/20 transition-opacity duration-500 group-hover:opacity-50" />
                                <div className="absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-white/25 sm:rounded-[24px]" />

                                {/* Top HUD Badges inside Visual */}
                                <div className="absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#05070E]/75 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.2em] text-white backdrop-blur-md sm:text-[11px]">
                                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                                        {project.number}
                                    </span>

                                    {project.featured && (
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-300/35 bg-orange-500/20 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-orange-100 backdrop-blur-md sm:text-[10px]">
                                            <Sparkles className="h-3 w-3 text-orange-200" />
                                            Featured
                                        </span>
                                    )}
                                </div>

                                {/* Corner Floating Action Button */}
                                <div
                                    className={`absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#05070E]/75 text-white backdrop-blur-md transition-all duration-500 group-hover:scale-110 group-hover:rotate-45 sm:bottom-4 sm:right-4 sm:h-12 sm:w-12 ${style.orbHover}`}
                                >
                                    <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
                                </div>
                            </div>
                        </div>

                        {/* Editorial Info Column (5 Cols) */}
                        <div
                            className={`flex min-w-0 flex-col justify-between px-1 py-1 sm:px-2 lg:col-span-5 ${isReversed ? "lg:order-1" : "lg:order-2"
                                }`}
                        >
                            <div>
                                {/* Index + Category + Year */}
                                <div className="mb-4 flex flex-wrap items-center gap-2.5">
                                    <span className="font-mono text-xs font-bold tracking-[0.22em] text-slate-500">
                                        [{project.number}]
                                    </span>
                                    <span
                                        className={`inline-flex max-w-full items-center rounded-full border px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] sm:text-[10px] ${style.pill}`}
                                    >
                                        <span className="truncate">{project.category}</span>
                                    </span>
                                    <span className="font-mono text-[11px] tracking-widest text-slate-500">
                                        {project.year}
                                    </span>
                                </div>

                                {/* Project Title */}
                                <h3
                                    className={`break-words text-2xl font-bold tracking-[-0.03em] text-white transition-colors duration-300 sm:text-3xl xl:text-[2.5rem] xl:leading-[1.1] ${style.titleHover}`}
                                >
                                    {project.name}
                                </h3>

                                {/* Accent Hairline Rule */}
                                <div
                                    aria-hidden
                                    className={`my-4 h-px w-24 bg-gradient-to-r transition-all duration-500 group-hover:w-40 ${style.bar}`}
                                />

                                {/* Project Summary */}
                                <p className="text-xs leading-relaxed text-slate-400 transition-colors duration-300 group-hover:text-slate-300 sm:text-sm sm:leading-7">
                                    {project.description}
                                </p>
                            </div>

                            {/* Bottom Action Strip */}
                            <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4 sm:mt-8">
                                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                                    /projects/{project.slug}
                                </span>

                                <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 transition-colors duration-300 group-hover:text-white">
                                    <span>View Details</span>
                                    <MoveUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.article>
    );
}

export default function Projects() {
    return (
        <section
            id="projects"
            className="relative isolate overflow-x-clip bg-[#04060B] px-4 py-20 text-white sm:px-8 sm:py-28 lg:px-12 lg:py-36"
        >
            {/* Deep Atmospheric Backdrop */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.08),transparent_55%)]" />
                <div className="absolute -left-40 top-1/4 h-[380px] w-[380px] rounded-full bg-blue-600/[0.08] blur-[140px] sm:h-[520px] sm:w-[520px]" />
                <div className="absolute -right-40 bottom-1/4 h-[380px] w-[380px] rounded-full bg-violet-600/[0.08] blur-[140px] sm:h-[520px] sm:w-[520px]" />
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            </div>

            <div className="mx-auto w-full max-w-6xl min-w-0">
                {/* Centered Editorial Masthead */}
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-14 text-center sm:mb-20"
                >
                    <div className="mx-auto mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 backdrop-blur-md">
                        <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-200 sm:text-[11px]">
                            Selected Works
                        </span>
                        <span className="font-mono text-[10px] text-cyan-300/80">03</span>
                    </div>

                    <h2 className="mx-auto max-w-3xl break-words text-[2.25rem] font-bold leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                        <span className="bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent">
                            Turning ideas into{" "}
                        </span>
                        <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                            reality.
                        </span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-slate-400 sm:mt-5 sm:text-sm sm:leading-7">
                        A selection of projects that represent my approach to engineering,
                        creative thinking and building meaningful digital experiences.
                    </p>
                </motion.div>

                {/* Alternating Split Showcase Stack */}
                <motion.div
                    variants={listVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.06 }}
                    className="flex flex-col gap-6 sm:gap-8 lg:gap-10"
                >
                    {projects.map((project, idx) => (
                        <EditorialRowCard key={project.slug} project={project} index={idx} />
                    ))}
                </motion.div>

                {/* Minimal Bottom Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65 }}
                    className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-center sm:mt-20 sm:flex-row sm:text-left"
                >
                    <div className="flex items-center gap-2.5 text-xs text-slate-400 sm:text-sm">
                        <Layers className="h-4 w-4 shrink-0 text-cyan-300" />
                        <span>Every project is a new opportunity to create something meaningful.</span>
                    </div>

                    <span className="font-mono text-[10px] font-bold tracking-[0.22em] text-slate-500 sm:text-[11px]">
                        03 — SELECTED WORKS
                    </span>
                </motion.div>
            </div>
        </section>
    );
}