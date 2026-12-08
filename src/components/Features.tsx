"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Brain, Lock, Zap, Users, Building2 } from "lucide-react";

const pillars = [
    {
        icon: Brain,
        title: "Brief before the edit",
        subtitle: "Your team's word on each file",
        description: "Before an agent edits a file, Rigour tells it what your team asks of that file: the rules your repository wrote for it and the lessons learned in past reviews. Up to three items, each with its source. Nothing when nothing applies.",
        details: ["Up to three items per file", "Each item cited to its source", "Repo rules and review lessons", "Claude Code hooks or MCP"],
        color: "from-indigo-500/20 to-purple-500/10",
    },
    {
        icon: Shield,
        title: "Learn from outcomes",
        subtitle: "A person decides what becomes a lesson",
        description: "After a merge, a later fix on the same lines or a revert is brought to a person as evidence. They decide what becomes a lesson; nothing is promoted on its own. What the team keeps goes into the next briefing and the next review.",
        details: ["Later fixes on the same lines", "Reverts", "Shown to a person to decide", "Never promoted on its own"],
        color: "from-violet-500/20 to-fuchsia-500/10",
    },
    {
        icon: Lock,
        title: "Team memory",
        subtitle: "In your own Postgres",
        description: "Lessons live on each machine by default. Point Rigour at your own PostgreSQL database and lessons one person's agent learns reach the whole team, after someone approves them.",
        details: ["Your own PostgreSQL", "Approval before sharing", "Only your team's repositories", "Optional: local by default"],
        color: "from-purple-500/20 to-pink-500/10",
    },
];

const extras = [
    { icon: Zap, label: "New in 7.3.0: PR review as a GitHub Action, one command" },
    { icon: Users, label: "Works with Claude Code, Cursor and Codex" },
    { icon: Building2, label: "MIT licensed, open source" },
];

export const Features = () => {
    return (
        <section id="features" className="py-24 px-6">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4">Your team&apos;s review history, before every edit.</h2>
                    <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                        What your reviewers already said reaches the agent before it writes, and what happens after the merge decides what it learns next.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bento-card p-8 flex flex-col relative overflow-hidden"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${pillar.color} opacity-30 pointer-events-none`} />
                            <div className="relative z-10">
                                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                                    <pillar.icon className="w-6 h-6 text-accent" />
                                </div>
                                <h3 className="text-xl font-bold font-outfit mb-1">{pillar.title}</h3>
                                <p className="text-sm text-accent/70 font-medium mb-4">{pillar.subtitle}</p>
                                <p className="text-zinc-400 text-sm leading-relaxed mb-6">{pillar.description}</p>
                                <div className="mt-auto space-y-2">
                                    {pillar.details.map((detail, i) => (
                                        <div key={i} className="flex items-center gap-2 text-xs text-zinc-500">
                                            <span className="text-accent">&#x2713;</span>
                                            <span>{detail}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Extra features strip */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-4"
                >
                    {extras.map((extra, i) => (
                        <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.02] border border-zinc-800/50 text-sm text-zinc-400">
                            <extra.icon className="w-4 h-4 text-accent/60" />
                            {extra.label}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
