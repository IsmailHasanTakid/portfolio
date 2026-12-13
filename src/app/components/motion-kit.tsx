"use client";

import {
    motion,
    useMotionTemplate,
    useMotionValue,
    type HTMLMotionProps,
    type Variants,
} from "framer-motion";
import type { MouseEvent, ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Shared easing + variants                                           */
/* ------------------------------------------------------------------ */

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const viewportOnce = { once: true, amount: 0.15 } as const;

/** Parent variant: staggers its children. */
export const container = (stagger = 0.08, delay = 0): Variants => ({
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const pop: Variants = {
    hidden: { opacity: 0, scale: 0.85 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: EASE } },
};

/* ------------------------------------------------------------------ */
/*  Reveal: fade + rise when scrolled into view                        */
/* ------------------------------------------------------------------ */

export function Reveal({
    children,
    className,
    delay = 0,
    y = 24,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
}) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.7, delay, ease: EASE }}
        >
            {children}
        </motion.div>
    );
}

/* ------------------------------------------------------------------ */
/*  ShimmerText: gradient text with a slowly travelling highlight      */
/* ------------------------------------------------------------------ */

export function ShimmerText({
    children,
    colors = "#67e8f9,#c4b5fd,#f9a8d4,#c4b5fd,#67e8f9",
    className = "",
    duration = 8,
}: {
    children: ReactNode;
    /** Comma separated colors. First and last must match for a seamless loop. */
    colors?: string;
    className?: string;
    duration?: number;
}) {
    return (
        <motion.span
            className={`inline-block bg-clip-text text-transparent ${className}`}
            style={{
                backgroundImage: `linear-gradient(90deg, ${colors})`,
                backgroundSize: "200% auto",
            }}
            animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
            transition={{ duration, repeat: Infinity, ease: "linear" }}
        >
            {children}
        </motion.span>
    );
}

/* ------------------------------------------------------------------ */
/*  Spotlight: soft glow that follows the cursor inside an element     */
/* ------------------------------------------------------------------ */

export function useSpotlight(color: string, size = 320) {
    const mx = useMotionValue(-size);
    const my = useMotionValue(-size);

    const background = useMotionTemplate`radial-gradient(${size}px circle at ${mx}px ${my}px, ${color}, transparent 70%)`;

    const onMouseMove = (e: MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - rect.left);
        my.set(e.clientY - rect.top);
    };

    return { onMouseMove, background };
}

export function SpotlightCard({
    glow = "rgba(139,92,246,0.18)",
    size = 320,
    className = "",
    children,
    ...rest
}: Omit<HTMLMotionProps<"div">, "children"> & {
    children?: ReactNode;
    glow?: string;
    size?: number;
}) {
    const { onMouseMove, background } = useSpotlight(glow, size);

    return (
        <motion.div
            {...rest}
            onMouseMove={onMouseMove}
            className={`group/spot relative isolate ${className}`}
        >
            <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-px -z-10 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
                style={{ background }}
            />
            {children}
        </motion.div>
    );
}