"use client";

import type { CSSProperties } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
    Mail,
    Phone,
    MessageCircle,
    ArrowUpRight,
    Sparkles,
    Globe,
    Code2,
} from "lucide-react";
import {
    Reveal,
    ShimmerText,
    container,
    fadeUp,
    useSpotlight,
    viewportOnce,
} from "./motion-kit";

const contacts = [
    {
        title: "Email Me",
        description: "For inquiries & collaboration",
        value: "mdtakid62@gmail.com",
        href: "mailto:mdtakid62@gmail.com",
        icon: Mail,
        color: "#67E8F9",
        background: "rgba(34, 211, 238, 0.10)",
    },
    {
        title: "Call Me",
        description: "Direct phone contact",
        value: "+8801647273392",
        href: "tel:+8801647273392",
        icon: Phone,
        color: "#C4B5FD",
        background: "rgba(167, 139, 250, 0.12)",
    },
    {
        title: "WhatsApp",
        description: "Let's have a quick conversation",
        value: "Chat on WhatsApp",
        href: "https://wa.me/8801647273392",
        icon: MessageCircle,
        color: "#4ADE80",
        background: "rgba(74, 222, 128, 0.10)",
    },
    {
        title: "GitHub",
        description: "Explore my projects & code",
        value: "Visit my GitHub profile",
        href: "https://github.com/IsmailHasanTakid",
        icon: Code2,
        color: "#FFFFFF",
        background: "rgba(255, 255, 255, 0.08)",
    },
    {
        title: "LinkedIn",
        description: "Connect professionally",
        value: "Visit my LinkedIn profile",
        href: "https://www.linkedin.com/in/ismail-hasan-takid/",
        icon: Globe,
        color: "#F0ABFC",
        background: "rgba(232, 121, 249, 0.10)",
    },
];

type Contact = (typeof contacts)[number];

function ContactItem({
    contact,
    index,
    total,
}: {
    contact: Contact;
    index: number;
    total: number;
}) {
    const Icon = contact.icon;
    const { onMouseMove, background } = useSpotlight(`${contact.color}1f`, 280);

    const isExternal =
        contact.title === "GitHub" || contact.title === "LinkedIn";

    // With an odd count the last row would sit alone in a 2-column grid, so let it span both
    const spansTwo = index === total - 1 && total % 2 === 1;

    return (
        <motion.a
            href={contact.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            aria-label={`${contact.title}: ${contact.value}`}
            variants={fadeUp}
            onMouseMove={onMouseMove}
            className={`group relative isolate flex items-center gap-3 py-4 transition-colors duration-300 hover:bg-white/[0.025] sm:gap-5 sm:py-5 ${index < total - 1 ? "border-b border-white/[0.08]" : ""
                } ${spansTwo ? "sm:col-span-2" : ""}`}
            style={
                {
                    "--contact-color": contact.color,
                } as CSSProperties
            }
        >
            {/* Cursor glow in the brand colour of this row */}
            <motion.span
                aria-hidden="true"
                style={{ background }}
                className="pointer-events-none absolute -inset-x-4 inset-y-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Icon */}
            <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:h-12 sm:w-12"
                style={{ backgroundColor: contact.background }}
            >
                <Icon
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    style={{ color: contact.color }}
                />
            </div>

            {/* Contact information */}
            <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-white transition-colors group-hover:text-[var(--contact-color)] sm:text-base">
                    {contact.title}
                </h3>

                <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                    {contact.description}
                </p>

                <p className="mt-1 break-all text-xs font-medium text-slate-300 sm:text-sm">
                    {contact.value}
                </p>
            </div>

            {/* Arrow */}
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 group-hover:text-[var(--contact-color)] sm:h-10 sm:w-10">
                <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
        </motion.a>
    );
}

export default function ContactSection() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                id="contact"
                className="relative isolate overflow-hidden border-t border-white/[0.07] bg-[#080A12] px-4 py-12 sm:px-8 sm:py-16 lg:px-12"
            >
                {/* Background glow */}
                <motion.div
                    aria-hidden="true"
                    animate={{ x: [0, 40, 0], y: [0, 30, 0] }}
                    transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute -left-40 top-10 -z-10 h-80 w-80 rounded-full bg-violet-600/15 blur-[120px]"
                />

                <motion.div
                    aria-hidden="true"
                    animate={{ x: [0, -36, 0], y: [0, -26, 0] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                    className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]"
                />

                <div className="relative mx-auto w-full max-w-4xl">
                    {/* Compact heading */}
                    <Reveal className="mb-7 text-center sm:mb-9">
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-3 py-1.5">
                            <motion.span
                                animate={{ rotate: [0, 20, -14, 0], scale: [1, 1.15, 1] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                className="flex"
                            >
                                <Sparkles className="h-4 w-4 text-violet-300" />
                            </motion.span>

                            <span className="text-xs font-semibold tracking-[0.16em] text-violet-200">
                                LET&apos;S CONNECT
                            </span>
                        </div>

                        <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
                            Let&apos;s build something{" "}
                            <ShimmerText>great together.</ShimmerText>
                        </h2>

                        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:mt-4 sm:text-base">
                            Have a project idea or want to collaborate?
                            Choose your preferred way to reach me.
                        </p>

                        <div className="mt-4 inline-flex items-center gap-2 text-xs text-slate-400 sm:text-sm">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                            </span>

                            Open to connections & collaboration
                        </div>
                    </Reveal>

                    {/* Wide contact panel, rows rise in one after another */}
                    <motion.div
                        variants={container(0.09)}
                        initial="hidden"
                        whileInView="show"
                        viewport={viewportOnce}
                        className="grid grid-cols-1 gap-x-6 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] px-4 sm:grid-cols-2 sm:px-7"
                    >
                        {contacts.map((contact, index) => (
                            <ContactItem
                                key={contact.title}
                                contact={contact}
                                index={index}
                                total={contacts.length}
                            />
                        ))}
                    </motion.div>

                    {/* Footer */}
                    <Reveal
                        delay={0.2}
                        className="mt-6 border-t border-white/[0.06] pt-4"
                    >
                        <p className="text-center text-xs text-slate-500">
                            Every great connection starts with a conversation.
                        </p>
                    </Reveal>
                </div>
            </section>
        </MotionConfig>
    );
}