"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
    MotionConfig,
    motion,
    useScroll,
    useTransform,
} from "framer-motion";
import {
    ArrowUpRight,
    Mail,
    Heart,
    MoveUpRight,
} from "lucide-react";
import { container, fadeUp, viewportOnce } from "./motion-kit";

const navigation = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

export default function Footer() {
    const [currentYear, setCurrentYear] = useState<number | null>(null);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    // Big outlined watermark rises into place as the footer scrolls into view
    const footerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ["start end", "end end"],
    });
    const watermarkY = useTransform(scrollYProgress, [0, 1], [90, 0]);

    return (
        <MotionConfig reducedMotion="user">
            <footer
                ref={footerRef}
                className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#080A12] text-white"
            >
                {/* Ambient background glow */}
                <motion.div
                    aria-hidden="true"
                    animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute -left-24 top-0 -z-10 h-48 w-48 rounded-full bg-violet-600/15 blur-[100px] sm:-left-32 sm:h-72 sm:w-72 sm:blur-[120px]"
                />

                <motion.div
                    aria-hidden="true"
                    animate={{ x: [0, -28, 0], y: [0, -18, 0] }}
                    transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-48 w-48 rounded-full bg-cyan-500/10 blur-[100px] sm:-right-32 sm:h-72 sm:w-72 sm:blur-[120px]"
                />

                {/* Outlined watermark */}
                <motion.div
                    aria-hidden="true"
                    style={{ y: watermarkY }}
                    className="pointer-events-none absolute inset-x-0 -bottom-[7vw] -z-10 select-none text-center text-[26vw] font-black leading-none tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.06)]"
                >
                    TAKID
                </motion.div>

                <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 md:px-8 lg:px-12">
                    {/* Main footer */}
                    <motion.div
                        variants={container(0.12)}
                        initial="hidden"
                        whileInView="show"
                        viewport={viewportOnce}
                        className="grid grid-cols-1 gap-8 py-10 text-center sm:gap-10 sm:py-12 md:grid-cols-2 md:gap-x-10 md:gap-y-12 md:text-left lg:grid-cols-[1.5fr_0.8fr_1fr] lg:gap-12 lg:py-16 xl:gap-16"
                    >
                        {/* Brand */}
                        <motion.div
                            variants={fadeUp}
                            className="flex min-w-0 flex-col items-center md:items-start"
                        >
                            <Link
                                href="#home"
                                className="group inline-flex max-w-full items-center gap-2.5 sm:gap-3"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.08, rotate: -6 }}
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-gradient-to-br from-cyan-400/15 to-violet-500/20 shadow-[0_0_30px_rgba(34,211,238,0.08)] sm:h-11 sm:w-11"
                                >
                                    <span className="bg-gradient-to-br from-cyan-300 to-violet-300 bg-clip-text text-xl font-bold text-transparent">
                                        T
                                    </span>
                                </motion.div>

                                <div className="text-left">
                                    <h2 className="text-base font-bold tracking-[0.14em] sm:text-lg sm:tracking-[0.16em]">
                                        TAKID
                                    </h2>
                                    <p className="mt-0.5 text-[9px] tracking-[0.15em] text-slate-500 sm:text-[10px] sm:tracking-[0.2em]">
                                        DEVELOPER PORTFOLIO
                                    </p>
                                </div>
                            </Link>

                            <p className="mt-4 max-w-sm text-[13px] leading-6 text-slate-400 sm:mt-5 sm:text-sm sm:leading-7">
                                I build modern digital experiences with clean
                                code, creative ideas, and a passion for solving
                                real-world problems.
                            </p>

                            <div className="mt-4 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-2 sm:mt-5">
                                <span className="relative flex h-2 w-2 shrink-0">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                                </span>

                                <span className="text-xs text-emerald-300">
                                    Open to opportunities
                                </span>
                            </div>
                        </motion.div>

                        {/* Quick links */}
                        <motion.div
                            variants={fadeUp}
                            className="flex min-w-0 flex-col items-center md:items-start"
                        >
                            <h3 className="text-xs font-semibold tracking-[0.2em] text-slate-300">
                                QUICK LINKS
                            </h3>

                            <ul className="mt-4 flex flex-col items-center space-y-3 sm:mt-5 md:items-start">
                                {navigation.map((item) => (
                                    <li key={item.label}>
                                        <Link
                                            href={item.href}
                                            className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors duration-200 hover:text-cyan-300"
                                        >
                                            <span className="h-1 w-1 shrink-0 rounded-full bg-slate-600 transition-colors group-hover:bg-cyan-300" />

                                            {item.label}

                                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        {/* Connect */}
                        <motion.div
                            variants={fadeUp}
                            className="flex min-w-0 flex-col items-center md:col-span-2 md:items-start lg:col-span-1"
                        >
                            <h3 className="text-xs font-semibold tracking-[0.2em] text-slate-300">
                                LET&apos;S CONNECT
                            </h3>

                            <p className="mt-4 max-w-md text-center text-[13px] leading-6 text-slate-400 sm:mt-5 sm:text-sm md:text-left">
                                Have an idea or an exciting project? Let&apos;s
                                make something meaningful together.
                            </p>

                            <a
                                href="mailto:mdtakid62@gmail.com"
                                className="group mt-4 inline-flex max-w-full items-center justify-center gap-2 text-sm font-medium text-cyan-300 transition-colors hover:text-violet-300"
                            >
                                <Mail className="h-4 w-4 shrink-0" />

                                <span className="min-w-0 break-all">
                                    mdtakid62@gmail.com
                                </span>

                                <MoveUpRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>

                            <div className="mt-5 flex items-center justify-center gap-3">
                                <motion.a
                                    href="https://github.com/IsmailHasanTakid"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="GitHub profile"
                                    whileHover={{ y: -4, scale: 1.06 }}
                                    whileTap={{ scale: 0.94 }}
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="h-[18px] w-[18px] fill-current"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.76 2.03 3.35 1.55.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.25-5.11 5.52.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                                    </svg>
                                </motion.a>

                                <motion.a
                                    href="https://www.linkedin.com/in/ismail-hasan-takid/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn profile"
                                    whileHover={{ y: -4, scale: 1.06 }}
                                    whileTap={{ scale: 0.94 }}
                                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition-colors duration-300 hover:border-cyan-300/30 hover:bg-cyan-400/[0.08] hover:text-cyan-300"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="h-[18px] w-[18px] fill-current"
                                        aria-hidden="true"
                                    >
                                        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8 18H5V9h3v9ZM6.5 7.73a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 18h-3v-4.38c0-1.05-.02-2.4-1.46-2.4-1.46 0-1.68 1.14-1.68 2.32V18h-3V9h2.88v1.23h.04c.4-.71 1.38-1.46 2.84-1.46C18.66 8.77 19 10.7 19 13.2V18Z" />
                                    </svg>
                                </motion.a>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Bottom bar */}
                    <div className="flex flex-col items-center gap-4 border-t border-white/[0.08] py-5 sm:gap-3 md:flex-row md:items-center md:justify-between">
                        <p className="text-center text-xs leading-5 text-slate-500 md:text-left">
                            © {currentYear ?? "2026"} Ismail Hasan Takid.
                            All rights reserved.
                        </p>

                        <p className="flex flex-wrap items-center justify-center gap-1.5 text-center text-xs leading-5 text-slate-500">
                            Crafted with
                            <motion.span
                                animate={{ scale: [1, 1.3, 1, 1.2, 1] }}
                                transition={{
                                    duration: 1.6,
                                    repeat: Infinity,
                                    repeatDelay: 0.6,
                                    ease: "easeInOut",
                                }}
                                className="inline-flex"
                            >
                                <Heart className="h-3.5 w-3.5 shrink-0 fill-pink-400 text-pink-400" />
                            </motion.span>
                            and a passion for code
                        </p>

                        <motion.div
                            whileHover={{ y: -4 }}
                            whileTap={{ scale: 0.92 }}
                            className="mx-auto shrink-0 md:mx-0"
                        >
                            <Link
                                href="#home"
                                aria-label="Back to top"
                                className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-cyan-300/30 hover:text-cyan-300"
                            >
                                <ArrowUpRight className="h-4 w-4 -rotate-45" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </footer>
        </MotionConfig>
    );
}