"use client";

import {
    useEffect,
    useRef,
    type ComponentType,
    type MouseEvent,
    type ReactNode,
} from "react";
import {
    MotionConfig,
    animate,
    motion,
    useAnimationFrame,
    useInView,
    useMotionTemplate,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
    type Variants,
} from "framer-motion";
import {
    Code2,
    Globe,
    Database,
    Wrench,
    Terminal,
    Layers3,
    ArrowUpRight,
    Server,
    BrainCircuit,
    ChartNoAxesCombined,
} from "lucide-react";
import {
    EASE,
    Reveal,
    ShimmerText,
    container,
    fadeUp,
    pop,
} from "./motion-kit";

type ColorKey =
    | "cyan"
    | "violet"
    | "emerald"
    | "pink"
    | "amber"
    | "blue"
    | "rose";

type Variant = "large" | "compact" | "wide";

type SkillGroup = {
    number: string;
    title: string;
    subtitle: string;
    icon: ComponentType<{ className?: string }>;
    color: ColorKey;
    skills: string[];
    tileCols?: string;
};

const skillGroups = {
    programming: {
        number: "01",
        title: "Programming Languages",
        subtitle: "Thinking logically, solving problems",
        icon: Code2,
        color: "cyan",
        skills: ["JavaScript", "TypeScript", "Python", "Java", "C", "C++"],
    },
    frontend: {
        number: "02",
        title: "Frontend Development",
        subtitle: "Building beautiful experiences",
        icon: Globe,
        color: "violet",
        skills: ["HTML5", "CSS3", "React", "Next.js", "Tailwind CSS"],
        tileCols: "grid-cols-2 sm:grid-cols-3",
    },
    backend: {
        number: "03",
        title: "Backend Development",
        subtitle: "Making applications work",
        icon: Server,
        color: "emerald",
        skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
        tileCols: "grid-cols-2",
    },
    ai: {
        number: "04",
        title: "AI & Machine Learning",
        subtitle: "Exploring intelligent systems",
        icon: BrainCircuit,
        color: "pink",
        skills: [
            "Scikit-learn",
            "Data Preprocessing",
            "Model Training",
            "Model Evaluation",
        ],
    },
    data: {
        number: "05",
        title: "Data Science & Visualization",
        subtitle: "Turning data into insights",
        icon: ChartNoAxesCombined,
        color: "amber",
        skills: [
            "NumPy",
            "Pandas",
            "Matplotlib",
            "Seaborn",
            "Data Cleaning",
            "Data Visualization",
        ],
    },
    databases: {
        number: "06",
        title: "Databases",
        subtitle: "Organizing and managing data",
        icon: Database,
        color: "blue",
        skills: ["MongoDB", "MySQL", "SQL"],
    },
    tools: {
        number: "07",
        title: "Tools & Workflow",
        subtitle: "From idea to implementation",
        icon: Wrench,
        color: "rose",
        skills: ["Git", "GitHub", "VS Code", "Postman", "Figma"],
    },
} satisfies Record<string, SkillGroup>;

type ColorStyle = {
    text: string;
    border: string;
    glow: string;
    dot: string;
    tile: string;
    halo: string;
    spot: string;
    edge: string;
};

const colorStyles: Record<ColorKey, ColorStyle> = {
    cyan: {
        text: "text-cyan-300",
        border: "hover:border-cyan-400/40",
        glow: "from-cyan-400/15 via-blue-500/5 to-transparent",
        dot: "bg-cyan-300",
        tile: "group-hover:border-cyan-400/20",
        halo: "group-hover:shadow-[0_0_28px_-4px_rgba(34,211,238,0.55)]",
        spot: "rgba(34,211,238,0.14)",
        edge: "rgba(34,211,238,0.95)",
    },
    violet: {
        text: "text-violet-300",
        border: "hover:border-violet-400/40",
        glow: "from-violet-400/15 via-purple-500/5 to-transparent",
        dot: "bg-violet-300",
        tile: "group-hover:border-violet-400/20",
        halo: "group-hover:shadow-[0_0_28px_-4px_rgba(167,139,250,0.6)]",
        spot: "rgba(167,139,250,0.16)",
        edge: "rgba(167,139,250,0.95)",
    },
    emerald: {
        text: "text-emerald-300",
        border: "hover:border-emerald-400/40",
        glow: "from-emerald-400/15 via-teal-500/5 to-transparent",
        dot: "bg-emerald-300",
        tile: "group-hover:border-emerald-400/20",
        halo: "group-hover:shadow-[0_0_28px_-4px_rgba(52,211,153,0.55)]",
        spot: "rgba(52,211,153,0.14)",
        edge: "rgba(52,211,153,0.95)",
    },
    pink: {
        text: "text-pink-300",
        border: "hover:border-pink-400/40",
        glow: "from-pink-400/15 via-rose-500/5 to-transparent",
        dot: "bg-pink-300",
        tile: "group-hover:border-pink-400/20",
        halo: "group-hover:shadow-[0_0_28px_-4px_rgba(244,114,182,0.55)]",
        spot: "rgba(244,114,182,0.14)",
        edge: "rgba(244,114,182,0.95)",
    },
    amber: {
        text: "text-amber-300",
        border: "hover:border-amber-400/40",
        glow: "from-amber-400/15 via-orange-500/5 to-transparent",
        dot: "bg-amber-300",
        tile: "group-hover:border-amber-400/20",
        halo: "group-hover:shadow-[0_0_28px_-4px_rgba(251,191,36,0.5)]",
        spot: "rgba(251,191,36,0.13)",
        edge: "rgba(251,191,36,0.95)",
    },
    blue: {
        text: "text-blue-300",
        border: "hover:border-blue-400/40",
        glow: "from-blue-400/15 via-indigo-500/5 to-transparent",
        dot: "bg-blue-300",
        tile: "group-hover:border-blue-400/20",
        halo: "group-hover:shadow-[0_0_28px_-4px_rgba(96,165,250,0.55)]",
        spot: "rgba(96,165,250,0.14)",
        edge: "rgba(96,165,250,0.95)",
    },
    rose: {
        text: "text-rose-300",
        border: "hover:border-rose-400/40",
        glow: "from-rose-400/15 via-pink-500/5 to-transparent",
        dot: "bg-rose-300",
        tile: "group-hover:border-rose-400/20",
        halo: "group-hover:shadow-[0_0_28px_-4px_rgba(251,113,133,0.55)]",
        spot: "rgba(251,113,133,0.14)",
        edge: "rgba(251,113,133,0.95)",
    },
};

/* ------------------------------------------------------------------ */
/*  Derived data (nothing invented: counted from the groups above)     */
/* ------------------------------------------------------------------ */

type Chip = { name: string; dot: string };

const chips: Chip[] = Object.values(skillGroups).flatMap((group) =>
    group.skills.map((name) => ({
        name,
        dot: colorStyles[group.color].dot,
    })),
);

const rowA = chips.filter((_, i) => i % 2 === 0);
const rowB = chips.filter((_, i) => i % 2 === 1);
const areaCount = Object.keys(skillGroups).length;

const headingWords = ["Tools", "I", "use", "to"];
const headingAccent = ["bring", "ideas", "to", "life."];

const wordReveal: Variants = {
    hidden: { y: "115%" },
    show: { y: 0, transition: { duration: 0.8, ease: EASE } },
};

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */

/** Counts an integer up from 0 once it scrolls into view. */
function CountUp({ to }: { to: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true });
    const mv = useMotionValue(0);
    const text = useTransform(mv, (v) => Math.round(v).toString());

    useEffect(() => {
        if (!inView) return;
        const controls = animate(mv, to, { duration: 1.6, ease: EASE });
        return () => controls.stop();
    }, [inView, mv, to]);

    return <motion.span ref={ref}>{text}</motion.span>;
}

function Stat({ value, label }: { value: number; label: string }) {
    return (
        <div className="px-6 py-3 text-center sm:px-8">
            <div className="bg-gradient-to-br from-white to-slate-400 bg-clip-text text-2xl font-bold tabular-nums text-transparent sm:text-3xl">
                <CountUp to={value} />
            </div>
            <div className="mt-0.5 text-[11px] text-slate-500">{label}</div>
        </div>
    );
}

/**
 * One endless row of skill chips. Moves with the frame clock so it can ease
 * down to a crawl while hovered instead of snapping to a stop.
 */
function MarqueeRow({
    items,
    reverse = false,
    speed = 34,
}: {
    items: Chip[];
    reverse?: boolean;
    speed?: number;
}) {
    const reduce = useReducedMotion();
    const trackRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const pace = useSpring(1, { stiffness: 70, damping: 18 });
    const loop = [...items, ...items];

    useAnimationFrame((_, delta) => {
        if (reduce) return;
        const half = (trackRef.current?.scrollWidth ?? 0) / 2;
        if (!half) return;

        const step = speed * (Math.min(delta, 64) / 1000) * pace.get();
        let next = x.get() + (reverse ? step : -step);
        if (next <= -half) next += half;
        if (next > 0) next -= half;
        x.set(next);
    });

    return (
        <div
            onMouseEnter={() => pace.set(0.2)}
            onMouseLeave={() => pace.set(1)}
            className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
        >
            <motion.div ref={trackRef} style={{ x }} className="flex w-max">
                {loop.map((chip, i) => (
                    <span
                        key={`${chip.name}-${i}`}
                        className="mr-3 inline-flex shrink-0 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-slate-400 transition-colors duration-300 hover:border-white/20 hover:text-white"
                    >
                        <span className={`h-1.5 w-1.5 rounded-full ${chip.dot}`} />
                        {chip.name}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}

/**
 * Card shell: a soft fill and a hairline border light both follow the cursor,
 * and the card leans a few degrees toward the pointer.
 */
function GlowCard({
    colors,
    className = "",
    children,
}: {
    colors: ColorStyle;
    className?: string;
    children: ReactNode;
}) {
    const reduce = useReducedMotion();
    const range = reduce ? 0 : 3;

    const mx = useMotionValue(-400);
    const my = useMotionValue(-400);
    const px = useMotionValue(0);
    const py = useMotionValue(0);

    const spring = { stiffness: 200, damping: 24 };
    const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [range, -range]), spring);
    const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-range, range]), spring);

    const fill = useMotionTemplate`radial-gradient(380px circle at ${mx}px ${my}px, ${colors.spot}, transparent 70%)`;
    const edge = useMotionTemplate`radial-gradient(220px circle at ${mx}px ${my}px, ${colors.edge}, transparent 70%)`;

    const onMove = (e: MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        mx.set(x);
        my.set(y);
        px.set(x / rect.width - 0.5);
        py.set(y / rect.height - 0.5);
    };

    const onLeave = () => {
        px.set(0);
        py.set(0);
    };

    return (
        <motion.div
            variants={fadeUp}
            whileHover={{ y: -6 }}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ rotateX, rotateY, transformPerspective: 1100 }}
            className={`group relative isolate flex flex-col overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0c101c]/80 backdrop-blur-2xl transition-colors duration-500 hover:bg-[#111627] ${colors.border} ${className}`}
        >
            {/* Soft fill under the cursor */}
            <motion.span
                aria-hidden="true"
                style={{ background: fill }}
                className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Hairline border light (only the 1px ring is visible) */}
            <motion.span
                aria-hidden="true"
                style={{
                    background: edge,
                    padding: "1px",
                    WebkitMask:
                        "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                    WebkitMaskComposite: "xor",
                    mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                    maskComposite: "exclude",
                }}
                className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            {children}
        </motion.div>
    );
}

function SkillCard({
    group,
    variant = "compact",
    className = "",
}: {
    group: SkillGroup;
    variant?: Variant;
    className?: string;
}) {
    const Icon = group.icon;
    const colors = colorStyles[group.color];
    const isLarge = variant === "large";
    const isWide = variant === "wide";

    return (
        <GlowCard
            colors={colors}
            className={`${isLarge ? "p-5 sm:p-6 lg:p-7" : "p-4 sm:p-5"} ${className}`}
        >
            {/* Card glow */}
            <div
                className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${colors.glow} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
            />

            {/* Faded watermark icon (large cards only) */}
            {isLarge && (
                <Icon
                    className={`pointer-events-none absolute -bottom-8 -right-8 -z-10 h-44 w-44 ${colors.text} opacity-[0.045] transition-all duration-700 group-hover:rotate-[-8deg] group-hover:opacity-[0.08]`}
                />
            )}

            <div
                className={`relative flex h-full flex-1 ${isWide
                    ? "flex-col gap-5 lg:flex-row lg:items-center lg:gap-10"
                    : "flex-col"
                    }`}
            >
                {/* Header: icon + title inline to save height */}
                <div
                    className={`flex items-start gap-3.5 ${isWide ? "lg:w-[34%] lg:shrink-0" : ""
                        }`}
                >
                    <div
                        className={`flex shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] ${colors.text} transition-[transform,box-shadow] duration-500 group-hover:rotate-[-6deg] group-hover:scale-110 ${colors.halo} ${isLarge ? "h-12 w-12" : "h-10 w-10"
                            }`}
                    >
                        <Icon className={isLarge ? "h-6 w-6" : "h-5 w-5"} />
                    </div>

                    <div className="min-w-0 flex-1">
                        <h3
                            className={`font-semibold leading-snug tracking-tight text-white ${isLarge
                                ? "text-xl sm:text-2xl"
                                : "text-base sm:text-[17px]"
                                }`}
                        >
                            {group.title}
                        </h3>

                        <p className="mt-0.5 text-xs leading-5 text-slate-500 sm:text-[13px]">
                            {group.subtitle}
                        </p>
                    </div>

                    <span className="font-mono text-xs tracking-widest text-slate-600">
                        / {group.number}
                    </span>
                </div>

                {/* Divider draws itself in */}
                {!isWide && (
                    <motion.div
                        variants={{
                            hidden: { scaleX: 0 },
                            show: {
                                scaleX: 1,
                                transition: { duration: 0.9, delay: 0.15, ease: EASE },
                            },
                        }}
                        className="my-4 h-px origin-left bg-gradient-to-r from-white/15 via-white/[0.06] to-transparent"
                    />
                )}

                {/* Skills pop in one after another */}
                <div className={isWide ? "flex-1" : isLarge ? "flex-1" : ""}>
                    {isLarge ? (
                        <motion.div
                            variants={container(0.06, 0.25)}
                            className={`grid h-full auto-rows-fr gap-2.5 ${group.tileCols ?? "grid-cols-2"
                                }`}
                        >
                            {group.skills.map((skill) => (
                                <motion.div
                                    key={skill}
                                    variants={pop}
                                    whileHover={{ scale: 1.04 }}
                                    className={`group/tile flex items-center gap-2.5 rounded-2xl border border-white/[0.08] bg-white/[0.035] px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-300 hover:bg-white/[0.09] hover:text-white ${colors.tile}`}
                                >
                                    <span
                                        className={`h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover/tile:scale-[1.8] ${colors.dot}`}
                                    />
                                    <span className="truncate">{skill}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            variants={container(0.05, 0.2)}
                            className="flex flex-wrap gap-1.5"
                        >
                            {group.skills.map((skill) => (
                                <motion.span
                                    key={skill}
                                    variants={pop}
                                    whileHover={{ y: -2, scale: 1.06 }}
                                    className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.09] hover:text-white"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </motion.div>
                    )}
                </div>

                {/* Footer (large cards only) */}
                {isLarge && (
                    <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span
                                className={`h-1.5 w-1.5 rounded-full ${colors.dot}`}
                            />
                            <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500">
                                {group.skills.length} technologies · Always evolving
                            </span>
                        </div>

                        <ArrowUpRight
                            className={`h-4 w-4 ${colors.text} opacity-50 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100`}
                        />
                    </div>
                )}
            </div>
        </GlowCard>
    );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function Skills() {
    const g = skillGroups;

    // Cursor position inside the section: lights up the grid lines nearby
    const gx = useMotionValue(-400);
    const gy = useMotionValue(-400);
    const litMask = useMotionTemplate`radial-gradient(280px circle at ${gx}px ${gy}px, black, transparent)`;

    const onSectionMove = (e: MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        gx.set(e.clientX - rect.left);
        gy.set(e.clientY - rect.top);
    };

    return (
        <MotionConfig reducedMotion="user">
            <section
                id="skills"
                aria-labelledby="skills-heading"
                onMouseMove={onSectionMove}
                className="relative isolate overflow-hidden bg-[#070912] px-5 py-12 text-white sm:px-8 sm:py-16 lg:py-20"
            >
                {/* Ambient background */}
                <div className="pointer-events-none absolute inset-0 -z-10">
                    <motion.div
                        animate={{ x: ["-50%", "-44%", "-50%"] }}
                        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute left-1/2 top-0 h-[420px] w-[700px] max-w-full rounded-full bg-violet-600/[0.09] blur-[130px]"
                    />
                    <motion.div
                        animate={{ x: [0, 30, 0], y: [0, 24, 0] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -left-32 top-[45%] h-80 w-80 rounded-full bg-cyan-500/[0.07] blur-[120px]"
                    />
                    <motion.div
                        animate={{ x: [0, -28, 0], y: [0, -22, 0] }}
                        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-pink-500/[0.07] blur-[120px]"
                    />

                    {/* Base grid */}
                    <div
                        className="absolute inset-0 opacity-[0.12]"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)",
                            backgroundSize: "64px 64px",
                            maskImage:
                                "linear-gradient(to bottom, black, transparent 85%)",
                        }}
                    />

                    {/* Same grid, brighter, revealed only around the cursor */}
                    <motion.div
                        className="absolute inset-0 opacity-60"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(148,163,184,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.35) 1px, transparent 1px)",
                            backgroundSize: "64px 64px",
                            maskImage: litMask,
                            WebkitMaskImage: litMask,
                        }}
                    />
                </div>

                <div className="mx-auto max-w-7xl">
                    {/* Section heading */}
                    <motion.div
                        variants={container(0.1)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.3 }}
                        className="mx-auto mb-8 max-w-4xl text-center sm:mb-10 lg:mb-12"
                    >
                        <motion.div
                            variants={fadeUp}
                            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-xl"
                        >
                            <Layers3 className="h-4 w-4 text-cyan-300" />

                            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-300">
                                Tech Stack
                            </span>

                            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                        </motion.div>

                        <motion.h2
                            id="skills-heading"
                            variants={container(0.07)}
                            className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
                        >
                            {headingWords.map((word) => (
                                <span key={word}>
                                    <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
                                        <motion.span
                                            className="inline-block"
                                            variants={wordReveal}
                                        >
                                            {word}
                                        </motion.span>
                                    </span>{" "}
                                </span>
                            ))}
                            {headingAccent.map((word, i) => (
                                <span key={word + i}>
                                    <span className="inline-block overflow-hidden pb-[0.14em] align-bottom">
                                        <motion.span
                                            className="inline-block"
                                            variants={wordReveal}
                                        >
                                            <ShimmerText>{word}</ShimmerText>
                                        </motion.span>
                                    </span>
                                    {i < headingAccent.length - 1 ? " " : ""}
                                </span>
                            ))}
                        </motion.h2>

                        <motion.p
                            variants={fadeUp}
                            className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8"
                        >
                            A growing toolkit for building modern interfaces,
                            developing intelligent applications, and transforming
                            complex problems into meaningful solutions.
                        </motion.p>

                        {/* Numbers are counted from the data below */}
                        <motion.div
                            variants={fadeUp}
                            className="mt-7 inline-flex items-center divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl"
                        >
                            <Stat value={chips.length} label="Technologies" />
                            <Stat value={areaCount} label="Focus areas" />
                        </motion.div>
                    </motion.div>

                    {/* Two marquee rows drifting in opposite directions */}
                    <Reveal
                        delay={0.1}
                        className="mb-10 space-y-3 sm:mb-14"
                    >
                        <div aria-hidden="true" className="space-y-3">
                            <MarqueeRow items={rowA} />
                            <MarqueeRow items={rowB} reverse speed={28} />
                        </div>
                    </Reveal>

                    {/*
                      Bento layout (desktop, 12 columns):

                      Row 1:  [ Frontend (8)           ] [ Programming (4) ]
                              [  big card, full height ] [ AI & ML (4)     ]

                      Row 2:  [ Data Science (4) ] [ Backend (8)           ]
                              [ Databases (4)    ] [ big card, full height ]

                      Row 3:  [ Tools & Workflow (12, wide)                ]
                    */}
                    <motion.div
                        variants={container(0.1)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.05 }}
                        className="grid grid-cols-1 gap-3.5 sm:gap-4 lg:grid-cols-12"
                    >
                        {/* Row 1: Frontend (big) */}
                        <SkillCard
                            group={g.frontend}
                            variant="large"
                            className="lg:col-span-8"
                        />

                        {/* Row 1: stacked pair next to Frontend */}
                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-2">
                            <SkillCard group={g.programming} />
                            <SkillCard group={g.ai} />
                        </div>

                        {/* Row 2: stacked pair next to Backend */}
                        <div className="order-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:order-3 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-2">
                            <SkillCard group={g.data} />
                            <SkillCard group={g.databases} />
                        </div>

                        {/* Row 2: Backend (big) */}
                        <SkillCard
                            group={g.backend}
                            variant="large"
                            className="order-3 lg:order-4 lg:col-span-8"
                        />

                        {/* Row 3: Tools (wide) */}
                        <SkillCard
                            group={g.tools}
                            variant="wide"
                            className="order-5 lg:col-span-12"
                        />
                    </motion.div>

                    {/* Bottom statement */}
                    <Reveal className="relative mt-6 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-r from-cyan-400/[0.06] via-violet-400/[0.08] to-pink-400/[0.06] p-6 sm:mt-8 sm:p-8">
                        {/* Slow sheen passing across */}
                        <motion.span
                            aria-hidden="true"
                            animate={{ x: ["-120%", "420%"] }}
                            transition={{
                                duration: 3.2,
                                repeat: Infinity,
                                repeatDelay: 4,
                                ease: "easeInOut",
                            }}
                            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent"
                        />

                        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06]">
                                    <Terminal className="h-5 w-5 text-cyan-300" />
                                </div>

                                <div>
                                    <h3 className="text-base font-semibold text-white sm:text-lg">
                                        The stack keeps growing.
                                    </h3>

                                    <p className="mt-1 max-w-xl text-sm leading-6 text-slate-400">
                                        Every new concept is another opportunity to
                                        build something better.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 self-start rounded-full border border-violet-300/15 bg-violet-300/[0.06] px-4 py-2 text-xs font-medium text-violet-200 sm:self-auto">
                                <Layers3 className="h-4 w-4" />
                                <span>Learn · Build · Improve</span>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>
        </MotionConfig>
    );
}