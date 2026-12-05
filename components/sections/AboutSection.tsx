"use client";

import { motion } from "framer-motion";
import CinematicPretextBio from "./CinematicPretextBio";
import { useResumeModal } from "@/components/ResumeModalProvider";

const skills = [
    "SPRING BOOT", "NEXT.JS", "NODE.JS", "REACT.JS", "MONGODB", "POSTGRESQL", "KAFKA", "REDIS", "DOCKER", "AWS", "JAVA", "PYTHON"
];

const stats = [
    { num: "9.39", label: "SGPA / TOP 5-10%" },
    { num: "08+", label: "PLATFORMS / SHIPPED" }
];

export default function AboutSection() {
    const { openResumeModal } = useResumeModal();
    return (
        <section
            id="about"
            className="relative min-h-screen bg-white transition-colors duration-700 dark:bg-black text-black dark:text-white flex items-center px-5 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-20 overflow-hidden"
        >
            {/* Background Watermark 02 */}
            <div className="absolute bottom-[-10%] right-[-5%] md:right-[-10%] leading-none select-none pointer-events-none z-0 overflow-hidden opacity-50 dark:opacity-100">
                <span className="font-sans font-black text-[clamp(250px,45vw,700px)] text-neutral-100/60 dark:text-neutral-900/40 transition-colors duration-700 block translate-x-[15%]">
                    02
                </span>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto w-full">
                {/* Section Label */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="font-mono text-[10px] tracking-[0.3em] uppercase text-neutral-400 mb-8"
                >
                    01 / ABOUT
                </motion.p>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-20 items-start">

                    {/* Left Column: Title & Description */}
                    <div className="lg:col-span-6 space-y-8 sm:space-y-12">
                        <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl tracking-tight uppercase text-accent mb-4">
                            SHVET GHARE
                        </h2>
                        <h2 className="font-sans font-black text-7xl sm:text-8xl md:text-9xl lg:text-[120px] tracking-tighter uppercase leading-[0.8] text-black dark:text-white">
                            ABOUT
                        </h2>

                        <div className="space-y-8 sm:space-y-10 max-w-lg">
                            <CinematicPretextBio
                                text="Backend and Distributed Systems Engineer (9.39 SGPA, Top 5–10%) with 4 production-grade projects spanning distributed systems, AI-integrated fintech, and accessible EdTech. Proficient in Java Spring Boot, MERN stack, Python, Apache Kafka, Redis, PostgreSQL, Docker, and AWS. Proven ability to architect high-concurrency backends, design event-driven microservices, and ship AI-powered products end-to-end."
                                font='500 18px Inter, -apple-system, system-ui, sans-serif'
                                lineHeight={28}
                                className="font-sans text-[#2A2A2A] dark:text-[#C0C0C0] font-medium"
                            />

                            {/* <div className="flex items-center gap-3">
                                <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse flex-shrink-0" />
                                <span className="font-mono text-[10px] font-black tracking-[0.2em] uppercase text-neutral-400 dark:text-neutral-500">
                                    AVAILABLE FOR PROJECTS
                                </span>
                            </div> */}
                        </div>
                    </div>

                    {/* Right Column: Stats & Skills Grid */}
                    <div className="lg:col-span-6 flex flex-col gap-8 sm:gap-10 lg:gap-12 lg:pl-10">

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-6 sm:gap-10">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="font-sans font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-accent leading-none">
                                        {stat.num}
                                    </div>
                                    <div className="font-mono text-[9px] sm:text-[10px] md:text-[11px] font-black uppercase tracking-[0.25em] sm:tracking-[0.3em] text-[#2A2A2A]/70 dark:text-[#C0C0C0] mt-3 sm:mt-5 leading-tight">
                                        {stat.label.split(' / ').map((line, idx) => (
                                            <div key={idx}>{line}</div>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="w-full h-px bg-[#C0C0C0]/40 dark:bg-neutral-800 border-none" />

                        {/* Skills Grid */}
                        <div className="grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-4 gap-2">
                            {skills.map((skill, i) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    viewport={{ once: true }}
                                    className="border border-[#C0C0C0]/50 dark:border-neutral-700 bg-white dark:bg-[#2A2A2A] text-[#2A2A2A] dark:text-[#C0C0C0] px-2 sm:px-3 py-3 sm:py-3.5 flex items-center justify-center text-center transition-all hover:border-accent hover:text-accent cursor-default font-mono text-[9px] sm:text-[10px] font-black tracking-widest uppercase"
                                >
                                    {skill}
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA Button */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 }}
                            viewport={{ once: true }}
                            className="mt-2 sm:mt-4 flex flex-wrap gap-3"
                        >
                            <button
                                type="button"
                                onClick={openResumeModal}
                                className="inline-block bg-accent text-white font-mono font-black text-[10px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] px-8 sm:px-12 py-4 sm:py-5 uppercase transition-all hover:translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#2A2A2A] sm:hover:shadow-[10px_10px_0_0_#2A2A2A] dark:hover:shadow-[8px_8px_0_0_#C0C0C0] sm:dark:hover:shadow-[10px_10px_0_0_#C0C0C0]"
                            >
                                VIEW_RESUME
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
