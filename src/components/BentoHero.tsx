"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Shield, Scale, Play, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { track } from "@vercel/analytics";

export const BentoHero = () => {
    const [version, setVersion] = useState("v7.3.0");

    useEffect(() => {
        fetch("https://registry.npmjs.org/@rigour-labs/cli/latest")
            .then((res) => res.json())
            .then((data) => {
                if (data.version) {
                    setVersion(`v${data.version}`);
                }
            })
            .catch(() => { });
    }, []);

    return (
        <section className="pt-36 pb-24 px-6 max-w-6xl mx-auto">
            {/* Centered Hero */}
            <div className="text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium tracking-wide mb-8"
                >
                    <Shield className="w-3.5 h-3.5" />
                    Rigour {version} — PR review as a GitHub Action, in one command
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold font-outfit leading-[1.1] mb-6"
                >
                    Brief your coding agent<br />
                    <span className="gradient-text text-glow">before it edits.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="max-w-2xl mx-auto text-lg text-zinc-400 leading-relaxed mb-10"
                >
                    Rigour briefs your coding agent before it edits, using your team&apos;s own review history:
                    up to three items for that file, from your repository&apos;s rules and lessons from past reviews,
                    each with its source. Works with <strong className="text-zinc-200">Claude Code, Cursor and Codex</strong>.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
                >
                    <Link
                        href="/demo"
                        onClick={() => track('cta_live_demo', { location: 'hero' })}
                        className="px-8 py-3.5 bg-emerald-600 text-white rounded-2xl font-semibold text-lg flex items-center gap-2 hover:bg-emerald-500 transition-colors"
                    >
                        <Play className="w-5 h-5" />
                        Watch 30s Demo
                    </Link>
                    <Link
                        href="https://github.com/rigour-labs/rigour/blob/main/docs/QUICK_START.md"
                        target="_blank"
                        onClick={() => track('cta_get_started', { location: 'hero' })}
                        className="px-8 py-3.5 bg-accent text-white rounded-2xl font-semibold text-lg flex items-center gap-2 hover:bg-accent-bright transition-colors"
                    >
                        Get Started <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                        href="https://github.com/rigour-labs/rigour"
                        target="_blank"
                        onClick={() => track('cta_github', { location: 'hero' })}
                        className="px-8 py-3.5 border border-zinc-700 rounded-2xl font-semibold text-lg flex items-center gap-2 hover:bg-white/5 transition-colors text-zinc-300"
                    >
                        <Terminal className="w-5 h-5" /> GitHub
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-wrap justify-center gap-3"
                >
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/5 border border-accent/10 text-accent/80 text-xs font-medium">
                        <Scale className="w-3 h-3" /> MIT Licensed
                    </span>
                    <a
                        href="https://registry.modelcontextprotocol.io/v0.1/servers?search=rigour"
                        target="_blank"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/5 border border-accent/10 text-accent/80 text-xs font-medium hover:bg-accent/10 transition-colors"
                    >
                        MCP Registry Listed
                    </a>
                    <a
                        href="https://doi.org/10.5281/zenodo.18673564"
                        target="_blank"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/5 border border-accent/10 text-accent/80 text-xs font-medium hover:bg-accent/10 transition-colors"
                    >
                        Whitepaper (preprint)
                    </a>
                </motion.div>
            </div>

            {/* Install commands */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="max-w-2xl mx-auto mb-16 space-y-3"
            >
                <div className="bento-card p-4 flex items-center justify-between font-mono text-sm">
                    <div className="flex items-center gap-3">
                        <span className="text-accent">$</span>
                        <span className="text-zinc-300">npx @rigour-labs/cli review --base origin/main</span>
                    </div>
                    <span className="text-zinc-600 text-xs hidden sm:inline">try it, changes nothing</span>
                </div>
                <div className="bento-card p-4 flex items-center justify-between font-mono text-sm">
                    <div className="flex items-center gap-3">
                        <span className="text-accent">$</span>
                        <span className="text-zinc-300">rigour setup --github --open-pr</span>
                    </div>
                    <span className="text-zinc-600 text-xs hidden sm:inline">PR review, new in 7.3.0</span>
                </div>
            </motion.div>

            {/* Demo GIF */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bento-card p-0 overflow-hidden relative group"
            >
                <div className="bg-zinc-900/60 backdrop-blur-md px-4 py-2 border-b border-zinc-800/50 flex items-center justify-between">
                    <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                        <div className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                    </div>
                    <div className="text-[10px] font-mono text-zinc-500 flex items-center gap-2">
                        <Play className="w-3 h-3 text-accent" />
                        rigour demo --cinematic
                    </div>
                </div>
                <Image
                    src="/demo.gif"
                    alt="Rigour demo — AI agent writes code, hooks catch issues in real time, agent self-corrects"
                    width={1200}
                    height={600}
                    className="w-full h-auto"
                    unoptimized
                    priority
                />
            </motion.div>
        </section>
    );
};
