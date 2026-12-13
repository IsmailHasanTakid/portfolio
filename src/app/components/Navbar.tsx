"use client";

import { useEffect, useState } from "react";
import {
    AnimatePresence,
    MotionConfig,
    motion,
    useScroll,
    useSpring,
} from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { EASE } from "./motion-kit";

const links = [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Skills", href: "/#skills" },
    { label: "Projects", href: "/#projects" },
    { label: "Contact", href: "/#contact" },
];

const logoLetters = [
    { char: "T", gradient: "from-cyan-300 via-blue-400 to-violet-500" },
    { char: "A", gradient: "from-fuchsia-400 via-violet-400 to-cyan-300" },
    { char: "K", gradient: "from-amber-300 via-pink-400 to-rose-500" },
    { char: "I", gradient: "from-emerald-300 via-cyan-400 to-blue-500" },
    { char: "D", gradient: "from-violet-300 via-purple-400 to-pink-400" },
];

const logoPaths = ["m8 17-5-5 5-5", "m16 7 5 5-5 5", "m14 4-4 16"];

export default function Navbar() {
    const [active, setActive] = useState("Home");
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Reading progress bar along the bottom edge of the navbar
    const { scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 28,
        restDelta: 0.001,
    });

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            <motion.header
                initial={{ y: -90, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="fixed inset-x-0 top-0 z-50"
            >
                <nav
                    className={`relative mx-auto flex h-[76px] w-full items-center justify-between border-b border-white/[0.12] px-5 text-white backdrop-blur-2xl transition-[background-color,box-shadow] duration-500 sm:px-12 lg:px-24 xl:px-24 ${scrolled
                        ? "bg-[#080D1B]/90 shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
                        : "bg-[#080D1B]/65 shadow-[0_8px_35px_rgba(0,0,0,0.2)]"
                        }`}
                >
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent"
                    />

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-cyan-500/[0.035] via-transparent to-violet-500/[0.05]"
                    />

                    {/* Scroll progress */}
                    <motion.span
                        aria-hidden="true"
                        style={{ scaleX: progress }}
                        className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left bg-gradient-to-r from-cyan-300 via-violet-400 to-pink-400"
                    />

                    {/* Logo */}
                    <motion.a
                        href="#home"
                        onClick={() => {
                            setActive("Home");
                            setMenuOpen(false);
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                        className="group inline-flex shrink-0 items-center gap-2"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/15 via-blue-500/10 to-violet-500/20 shadow-[0_0_18px_rgba(34,211,238,0.12)] transition-[border-color,box-shadow] duration-300 group-hover:border-cyan-300/60 group-hover:shadow-[0_0_25px_rgba(34,211,238,0.3)]">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="21"
                                height="21"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="url(#takid-icon-gradient)"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <defs>
                                    <linearGradient
                                        id="takid-icon-gradient"
                                        x1="0%"
                                        y1="0%"
                                        x2="100%"
                                        y2="100%"
                                    >
                                        <stop offset="0%" stopColor="#22D3EE" />
                                        <stop offset="50%" stopColor="#3B82F6" />
                                        <stop offset="100%" stopColor="#A78BFA" />
                                    </linearGradient>
                                </defs>
                                {/* The </> mark draws itself once on load */}
                                {logoPaths.map((d, i) => (
                                    <motion.path
                                        key={d}
                                        d={d}
                                        initial={{ pathLength: 0, opacity: 0 }}
                                        animate={{ pathLength: 1, opacity: 1 }}
                                        transition={{
                                            duration: 0.9,
                                            delay: 0.5 + i * 0.18,
                                            ease: EASE,
                                        }}
                                    />
                                ))}
                            </svg>
                        </span>

                        <span className="flex items-center text-[30px] font-black leading-none tracking-[-1.8px] sm:text-[34px]">
                            {logoLetters.map((letter, i) => (
                                <motion.span
                                    key={letter.char + i}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            delay: 0.35 + i * 0.07,
                                            duration: 0.5,
                                            ease: EASE,
                                        },
                                    }}
                                    whileHover={{ y: -4 }}
                                    className={`inline-block bg-gradient-to-br bg-clip-text text-transparent ${letter.gradient}`}
                                >
                                    {letter.char}
                                </motion.span>
                            ))}
                        </span>
                    </motion.a>

                    {/* Desktop links */}
                    <ul className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1 lg:flex">
                        {links.map((item, i) => {
                            const isActive = active === item.label;

                            return (
                                <motion.li
                                    key={item.label}
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{
                                        opacity: 1,
                                        y: 0,
                                        transition: {
                                            delay: 0.4 + i * 0.07,
                                            duration: 0.5,
                                            ease: EASE,
                                        },
                                    }}
                                >
                                    <a
                                        href={item.href}
                                        onClick={() => setActive(item.label)}
                                        aria-current={isActive ? "page" : undefined}
                                        className={`group relative flex h-11 items-center px-4 text-sm font-medium transition-colors duration-300 xl:px-5 ${isActive
                                            ? "text-cyan-300"
                                            : "text-slate-300 hover:text-white"
                                            }`}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-pill"
                                                aria-hidden="true"
                                                className="absolute inset-x-1 inset-y-0.5 rounded-lg bg-cyan-400/[0.09] ring-1 ring-cyan-300/20"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 380,
                                                    damping: 32,
                                                }}
                                            />
                                        )}

                                        <span className="relative z-10">
                                            {item.label}
                                        </span>

                                        {isActive ? (
                                            <motion.span
                                                layoutId="nav-underline"
                                                aria-hidden="true"
                                                className="absolute inset-x-3 bottom-0 h-[2px] bg-gradient-to-r from-cyan-300 to-blue-500"
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 380,
                                                    damping: 32,
                                                }}
                                            />
                                        ) : (
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-x-3 bottom-0 h-[2px] origin-center scale-x-0 bg-white/30 transition-transform duration-300 group-hover:scale-x-75"
                                            />
                                        )}
                                    </a>
                                </motion.li>
                            );
                        })}
                    </ul>

                    {/* Availability */}
                    <motion.div
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9, duration: 0.6, ease: EASE }}
                        className="hidden items-center gap-2 text-xs text-slate-400 xl:flex"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        <span>Available for opportunities</span>
                    </motion.div>

                    {/* Mobile toggle */}
                    <motion.button
                        type="button"
                        onClick={() => setMenuOpen((open) => !open)}
                        whileTap={{ scale: 0.9 }}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        aria-label={
                            menuOpen
                                ? "Close navigation menu"
                                : "Open navigation menu"
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.14] bg-white/[0.04] text-slate-200 transition-colors duration-300 hover:border-cyan-300/40 hover:bg-cyan-400/[0.08] hover:text-cyan-200 lg:hidden"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={menuOpen ? "close" : "open"}
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.18 }}
                                className="flex"
                            >
                                {menuOpen ? (
                                    <X className="h-5 w-5" />
                                ) : (
                                    <Menu className="h-5 w-5" />
                                )}
                            </motion.span>
                        </AnimatePresence>
                    </motion.button>

                    {/* Mobile menu */}
                    <AnimatePresence>
                        {menuOpen && (
                            <motion.div
                                key="mobile-menu"
                                id="mobile-menu"
                                initial={{ opacity: 0, y: -14 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -14 }}
                                transition={{ duration: 0.28, ease: EASE }}
                                className="absolute inset-x-0 top-full border-b border-white/[0.12] bg-[#080D1B]/95 px-4 pb-4 pt-3 shadow-[0_20px_40px_rgba(0,0,0,0.35)] backdrop-blur-2xl lg:hidden"
                            >
                                <div className="mb-2 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

                                <motion.ul
                                    initial="hidden"
                                    animate="show"
                                    variants={{
                                        hidden: {},
                                        show: {
                                            transition: {
                                                staggerChildren: 0.06,
                                                delayChildren: 0.05,
                                            },
                                        },
                                    }}
                                    className="flex flex-col"
                                >
                                    {links.map((item) => {
                                        const isActive = active === item.label;

                                        return (
                                            <motion.li
                                                key={item.label}
                                                variants={{
                                                    hidden: { opacity: 0, x: -18 },
                                                    show: {
                                                        opacity: 1,
                                                        x: 0,
                                                        transition: {
                                                            duration: 0.35,
                                                            ease: EASE,
                                                        },
                                                    },
                                                }}
                                            >
                                                <a
                                                    href={item.href}
                                                    onClick={() => {
                                                        setActive(item.label);
                                                        setMenuOpen(false);
                                                    }}
                                                    aria-current={
                                                        isActive ? "page" : undefined
                                                    }
                                                    className={`flex min-h-12 items-center justify-between border-b border-white/[0.05] px-3 text-sm font-medium transition-colors ${isActive
                                                        ? "text-cyan-300"
                                                        : "text-slate-300 hover:text-white"
                                                        }`}
                                                >
                                                    {item.label}

                                                    {isActive && (
                                                        <ArrowUpRight className="h-4 w-4 text-cyan-300" />
                                                    )}
                                                </a>
                                            </motion.li>
                                        );
                                    })}
                                </motion.ul>

                                <p className="px-3 pt-4 text-xs text-slate-500">
                                    Portfolio · Design · Development
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </nav>
            </motion.header>

            <div aria-hidden="true" className="h-[76px]" />
        </MotionConfig>
    );
}