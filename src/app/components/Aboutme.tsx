"use client";

import { Bricolage_Grotesque } from "next/font/google";
import { MotionConfig, motion, type Variants } from "framer-motion";
import {
    Code2,
    Brain,
    Puzzle,
    Sparkles,
    Target,
    ArrowDownRight,
} from "lucide-react";
import {
    EASE,
    ShimmerText,
    SpotlightCard,
    container,
    fadeUp,
    viewportOnce,
} from "./motion-kit";

const font = Bricolage_Grotesque({
    subsets: ["latin"],
    display: "swap",
});

const journey = [
    {
        number: "01",
        title: "The Beginning",
        text: "Started with C and C++, learning programming logic, algorithms, and problem solving.",
        color: "#22D3EE",
        icon: Brain,
    },
    {
        number: "02",
        title: "The Web",
        text: "Discovered web development through HTML, CSS, JavaScript, React, and Next.js.",
        color: "#A78BFA",
        icon: Code2,
    },
    {
        number: "03",
        title: "Growing Further",
        text: "Exploring APIs, databases, authentication, and backend development.",
        color: "#F472B6",
        icon: Target,
    },
];

const interests = [
    {
        icon: Sparkles,
        title: "UI & UX",
        text: "Clean, responsive, user-friendly interfaces.",
        color: "#A78BFA",
    },
    {
        icon: Puzzle,
        title: "Problem Solving",
        text: "Breaking complex challenges into simple steps.",
        color: "#22D3EE",
    },
    {
        icon: Code2,
        title: "Continuous Learning",
        text: "Learning by building, experimenting, and improving.",
        color: "#F472B6",
    },
];

// transition-colors only: transforms are driven by Framer Motion
const glass =
    "rounded-2xl border border-white/[0.09] bg-white/[0.035] backdrop-blur-xl transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06]";

// The coloured line on top of each journey card draws itself in
const drawLine: Variants = {
    hidden: { scaleX: 0 },
    show: { scaleX: 1, transition: { duration: 1.1, delay: 0.3, ease: EASE } },
};

function SectionTitle({ children }: { children: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex items-center gap-4"
        >
            <h3 className="text-xl font-semibold sm:text-2xl">{children}</h3>

            <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={viewportOnce}
                transition={{ duration: 1, delay: 0.2, ease: EASE }}
                className="h-px flex-1 origin-left bg-gradient-to-r from-white/20 to-transparent"
            />
        </motion.div>
    );
}

export default function AboutMe() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                id="about"
                aria-labelledby="about-heading"
                className={`${font.className} relative isolate overflow-hidden bg-[#070B14] px-5 py-16 text-white sm:px-8 sm:py-20 lg:py-24`}
            >
                {/* Subtle colorful background, slowly drifting */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
                >
                    <motion.div
                        animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
                        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-violet-600/15 blur-[110px]"
                    />
                    <motion.div
                        animate={{ x: [0, -36, 0], y: [0, 26, 0] }}
                        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-cyan-500/10 blur-[110px]"
                    />
                    <motion.div
                        animate={{ x: [0, 30, 0], y: [0, -28, 0] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-pink-500/10 blur-[110px]"
                    />

                    <div className="absolute inset-0 bg-[#070B14]/30" />
                </div>

                <div className="mx-auto max-w-6xl">
                    {/* Introduction */}
                    <motion.div
                        variants={container(0.1)}
                        initial="hidden"
                        whileInView="show"
                        viewport={viewportOnce}
                        className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                    >
                        <div className="lg:col-span-8">
                            <motion.span
                                variants={fadeUp}
                                className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.07] px-4 py-2 text-xs font-medium text-cyan-200 sm:text-sm"
                            >
                                <motion.span
                                    animate={{ rotate: [0, 18, -12, 0] }}
                                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                                    className="flex"
                                >
                                    <Sparkles size={15} />
                                </motion.span>
                                CSE Student · Aspiring Full-Stack Developer
                            </motion.span>

                            <motion.h2
                                variants={fadeUp}
                                id="about-heading"
                                className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
                            >
                                A little about <ShimmerText>me.</ShimmerText>
                            </motion.h2>

                            <motion.p
                                variants={fadeUp}
                                className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base sm:leading-8"
                            >
                                I'm Ismail Hasan Takid, a CSE student passionate
                                about web development. I enjoy turning ideas into
                                useful digital experiences, solving problems, and
                                learning how things work. My goal is to grow into
                                a Full-Stack Developer who builds meaningful,
                                user-friendly applications.
                            </motion.p>

                            <motion.a
                                variants={fadeUp}
                                href="#my-journey"
                                whileHover={{ x: 4 }}
                                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition-colors hover:text-white"
                            >
                                Discover my journey
                                <motion.span
                                    animate={{ x: [0, 3, 0], y: [0, 3, 0] }}
                                    transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                                    className="flex"
                                >
                                    <ArrowDownRight size={17} />
                                </motion.span>
                            </motion.a>
                        </div>

                        {/* Short personal note: border light orbits the card */}
                        <motion.div variants={fadeUp} className="lg:col-span-4">
                            <div className="relative overflow-hidden rounded-2xl p-px">
                                <motion.span
                                    aria-hidden="true"
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                                    className="absolute -inset-[60%] bg-[conic-gradient(from_0deg,transparent_0_55%,#22D3EE_70%,#A78BFA_85%,#F472B6_100%)]"
                                />

                                <SpotlightCard
                                    glow="rgba(167,139,250,0.16)"
                                    className="relative rounded-[15px] bg-[#0b1020] p-6"
                                >
                                    <motion.div
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-300/20 bg-violet-300/10 text-violet-300"
                                    >
                                        <Brain size={22} />
                                    </motion.div>

                                    <h3 className="mt-4 text-xl font-semibold">
                                        My mindset
                                    </h3>

                                    <p className="mt-2 text-sm leading-7 text-white/60">
                                        Stay curious, solve problems step by step,
                                        and keep improving. Progress matters more
                                        than perfection.
                                    </p>
                                </SpotlightCard>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Programming journey */}
                    <div id="my-journey" className="mt-16 scroll-mt-24 sm:mt-20">
                        <SectionTitle>My programming journey</SectionTitle>

                        <motion.div
                            variants={container(0.15)}
                            initial="hidden"
                            whileInView="show"
                            viewport={viewportOnce}
                            className="mt-6 grid gap-4 md:grid-cols-3"
                        >
                            {journey.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <SpotlightCard
                                        key={item.number}
                                        variants={fadeUp}
                                        whileHover={{ y: -6 }}
                                        glow={`${item.color}26`}
                                        className={`${glass} overflow-hidden p-5`}
                                    >
                                        <motion.div
                                            variants={drawLine}
                                            className="absolute inset-x-0 top-0 h-px origin-left"
                                            style={{
                                                background: `linear-gradient(90deg, ${item.color}, transparent)`,
                                            }}
                                        />

                                        {/* Big faded step number */}
                                        <span
                                            aria-hidden="true"
                                            className="pointer-events-none absolute -bottom-6 -right-2 select-none text-8xl font-black leading-none opacity-[0.05]"
                                            style={{ color: item.color }}
                                        >
                                            {item.number}
                                        </span>

                                        <div className="flex items-center justify-between">
                                            <span
                                                className="text-xs font-semibold uppercase tracking-widest"
                                                style={{ color: item.color }}
                                            >
                                                {item.number}
                                            </span>

                                            <motion.span
                                                whileHover={{ rotate: 15, scale: 1.2 }}
                                                className="flex"
                                            >
                                                <Icon
                                                    size={20}
                                                    style={{ color: item.color }}
                                                />
                                            </motion.span>
                                        </div>

                                        <h4 className="mt-4 font-semibold">
                                            {item.title}
                                        </h4>

                                        <p className="mt-2 text-sm leading-6 text-white/60">
                                            {item.text}
                                        </p>
                                    </SpotlightCard>
                                );
                            })}
                        </motion.div>
                    </div>

                    {/* Work interests */}
                    <div className="mt-16 sm:mt-20">
                        <SectionTitle>What I enjoy</SectionTitle>

                        <motion.div
                            variants={container(0.12)}
                            initial="hidden"
                            whileInView="show"
                            viewport={viewportOnce}
                            className="mt-6 grid gap-4 sm:grid-cols-3"
                        >
                            {interests.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <SpotlightCard
                                        key={item.title}
                                        variants={fadeUp}
                                        whileHover={{ y: -5 }}
                                        glow={`${item.color}26`}
                                        className={`${glass} flex items-start gap-4 p-5`}
                                    >
                                        <motion.div
                                            whileHover={{ rotate: -8, scale: 1.12 }}
                                            transition={{ type: "spring", stiffness: 320, damping: 16 }}
                                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                                            style={{
                                                color: item.color,
                                                backgroundColor: `${item.color}15`,
                                            }}
                                        >
                                            <Icon size={20} />
                                        </motion.div>

                                        <div>
                                            <h4 className="text-sm font-semibold">
                                                {item.title}
                                            </h4>

                                            <p className="mt-1.5 text-sm leading-6 text-white/55">
                                                {item.text}
                                            </p>
                                        </div>
                                    </SpotlightCard>
                                );
                            })}
                        </motion.div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}