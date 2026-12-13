"use client";

import { useEffect, useRef } from "react";
import {
    MotionConfig,
    animate,
    motion,
    useInView,
    useMotionValue,
    useTransform,
    type Variants,
} from "framer-motion";
import {
    GraduationCap,
    BookOpen,
    CalendarDays,
    Award,
    Sparkles,
} from "lucide-react";
import {
    EASE,
    Reveal,
    ShimmerText,
    container,
    viewportOnce,
} from "./motion-kit";

const educationData = [
    {
        id: "diu",
        title: "B.Sc. in Computer Science and Engineering",
        institution: "Dhaka International University",
        shortName: "DIU",
        period: "2023 — 2027",
        status: "Currently studying",
        current: true,
        resultLabel: "Current CGPA",
        result: "3.85",
        resultScale: "/ 4.00",
        icon: GraduationCap,
        accent: "violet",
    },
    {
        id: "hsc",
        title: "Higher Secondary Certificate (HSC)",
        institution: "Altazer Rahman College",
        shortName: "HSC",
        period: "2021",
        status: "Completed",
        current: false,
        resultLabel: "Final GPA",
        result: "5.00",
        resultScale: "/ 5.00",
        icon: BookOpen,
        accent: "emerald",
    },
] as const;

const accentStyles = {
    violet: {
        iconWrap:
            "border-violet-300/30 bg-gradient-to-br from-violet-500/25 to-fuchsia-500/10 text-violet-200 shadow-[0_0_32px_-6px_rgba(139,92,246,0.7)]",
        chip: "border-violet-300/20 bg-violet-400/[0.08] text-violet-200",
        dot: "bg-violet-300",
        period: "text-violet-200",
        result: "from-violet-200 via-fuchsia-200 to-cyan-200",
        glow: "bg-violet-500/[0.07]",
        bar: "from-violet-400 to-fuchsia-400",
    },
    emerald: {
        iconWrap:
            "border-emerald-300/25 bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 text-emerald-200 shadow-[0_0_32px_-8px_rgba(16,185,129,0.6)]",
        chip: "border-emerald-300/20 bg-emerald-400/[0.08] text-emerald-200",
        dot: "bg-emerald-300",
        period: "text-emerald-200",
        result: "from-emerald-200 to-cyan-200",
        glow: "bg-emerald-500/[0.06]",
        bar: "from-emerald-400 to-cyan-400",
    },
} as const;

const itemVariants: Variants = {
    hidden: { opacity: 0, x: -28 },
    show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } },
};

const nodeVariants: Variants = {
    hidden: { scale: 0, rotate: -45 },
    show: {
        scale: 1,
        rotate: 0,
        transition: { type: "spring", stiffness: 260, damping: 18 },
    },
};

const lineVariants: Variants = {
    hidden: { scaleY: 0 },
    show: { scaleY: 1, transition: { duration: 1.4, ease: EASE } },
};

/** Counts a grade up from 0 once it scrolls into view. */
function CountUp({ value }: { value: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    const target = parseFloat(value);
    const mv = useMotionValue(0);
    const text = useTransform(mv, (v) => v.toFixed(2));

    useEffect(() => {
        if (!inView) return;
        const controls = animate(mv, target, { duration: 1.6, ease: EASE });
        return () => controls.stop();
    }, [inView, mv, target]);

    return <motion.span ref={ref}>{text}</motion.span>;
}

export default function Education() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                id="education"
                className="relative isolate overflow-hidden bg-[#080A12] px-5 py-8 text-white sm:px-8 sm:py-10 lg:px-12 lg:py-12"
            >
                {/* Ambient background */}
                <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                    <motion.div
                        animate={{ x: [0, 36, 0], y: [0, 24, 0] }}
                        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute left-1/4 top-20 h-72 w-72 rounded-full bg-violet-600/[0.10] blur-[120px]"
                    />
                    <motion.div
                        animate={{ x: [0, -32, 0], y: [0, -22, 0] }}
                        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-cyan-500/[0.08] blur-[120px]"
                    />
                    <div
                        className="absolute inset-0 opacity-[0.035]"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                            backgroundSize: "48px 48px",
                        }}
                    />
                </div>

                <div className="mx-auto max-w-3xl">
                    {/* Section heading */}
                    <Reveal className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-xl">
                            <motion.span
                                animate={{ rotate: [0, 18, -12, 0] }}
                                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                                className="flex"
                            >
                                <Sparkles className="h-4 w-4 text-violet-300" />
                            </motion.span>
                            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/70">
                                Academic Journey
                            </span>
                        </div>

                        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                            My{" "}
                            <ShimmerText colors="#c4b5fd,#f0abfc,#67e8f9,#f0abfc,#c4b5fd">
                                Education
                            </ShimmerText>
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
                            Building a strong foundation in technology,
                            problem-solving, and continuous learning.
                        </p>
                    </Reveal>

                    {/* Timeline */}
                    <motion.ol
                        variants={container(0.3)}
                        initial="hidden"
                        whileInView="show"
                        viewport={viewportOnce}
                        className="relative"
                    >
                        {/* Vertical line draws downward */}
                        <motion.div
                            aria-hidden="true"
                            variants={lineVariants}
                            className="absolute bottom-6 left-[27px] top-6 w-px origin-top bg-gradient-to-b from-violet-400/70 via-fuchsia-400/30 to-emerald-400/50 sm:left-[31px]"
                        />

                        {educationData.map((item, index) => {
                            const Icon = item.icon;
                            const a = accentStyles[item.accent];
                            const isLast = index === educationData.length - 1;
                            const pct = Math.min(
                                100,
                                (parseFloat(item.result) /
                                    parseFloat(
                                        item.resultScale.replace("/", "").trim(),
                                    )) *
                                100,
                            );

                            return (
                                <motion.li
                                    key={item.id}
                                    variants={itemVariants}
                                    className={`group relative pl-[76px] sm:pl-[92px] ${isLast ? "" : "pb-8 sm:pb-9"
                                        }`}
                                >
                                    {/* Node */}
                                    <motion.div
                                        variants={nodeVariants}
                                        whileHover={{ scale: 1.1, rotate: -6 }}
                                        className={`absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-2xl border backdrop-blur-xl sm:h-16 sm:w-16 ${a.iconWrap}`}
                                    >
                                        <Icon
                                            className="h-6 w-6 sm:h-7 sm:w-7"
                                            strokeWidth={1.7}
                                        />
                                        {item.current && (
                                            <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5">
                                                <span
                                                    className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${a.dot}`}
                                                />
                                                <span
                                                    className={`relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#080A12] ${a.dot}`}
                                                />
                                            </span>
                                        )}
                                    </motion.div>

                                    {/* Soft hover glow */}
                                    <div
                                        className={`pointer-events-none absolute -inset-x-4 -inset-y-3 -z-10 rounded-3xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100 ${a.glow}`}
                                    />

                                    <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                                        {/* Left: info */}
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 text-xs font-semibold ${a.period}`}
                                                >
                                                    <CalendarDays className="h-3.5 w-3.5" />
                                                    {item.period}
                                                </span>

                                                <span
                                                    className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${a.chip}`}
                                                >
                                                    {item.status}
                                                </span>
                                            </div>

                                            <h3 className="mt-2 text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2 text-sm font-medium leading-6 text-slate-300 sm:text-base">
                                                {item.institution}
                                                <span className="ml-2 text-xs font-normal text-slate-500">
                                                    ({item.shortName})
                                                </span>
                                            </p>
                                        </div>

                                        {/* Right: result counts up, bar fills to the score */}
                                        <div className="shrink-0 sm:min-w-[150px] sm:text-right">
                                            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 sm:justify-end">
                                                <Award className="h-3.5 w-3.5" />
                                                {item.resultLabel}
                                            </div>

                                            <div className="mt-1 flex items-baseline gap-1.5 sm:justify-end">
                                                <span
                                                    className={`bg-gradient-to-r bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl ${a.result}`}
                                                >
                                                    <CountUp value={item.result} />
                                                </span>
                                                <span className="text-sm text-slate-500">
                                                    {item.resultScale}
                                                </span>
                                            </div>

                                            <div
                                                aria-hidden="true"
                                                className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                                            >
                                                <motion.div
                                                    variants={{
                                                        hidden: { width: "0%" },
                                                        show: {
                                                            width: `${pct}%`,
                                                            transition: {
                                                                duration: 1.4,
                                                                delay: 0.4,
                                                                ease: EASE,
                                                            },
                                                        },
                                                    }}
                                                    className={`h-full rounded-full bg-gradient-to-r ${a.bar}`}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </motion.li>
                            );
                        })}
                    </motion.ol>

                    {/* Closing statement */}
                    <Reveal className="mt-8 flex items-center justify-center gap-3 text-center sm:mt-10">
                        <span className="h-px w-10 bg-white/10" />
                        <p className="text-xs font-medium tracking-wide text-slate-500 sm:text-sm">
                            Every step forward is an investment in my future.
                        </p>
                        <span className="h-px w-10 bg-white/10" />
                    </Reveal>
                </div>
            </section>
        </MotionConfig>
    );
}