"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { Atom, Braces, Database, GitBranch, Layers, Server, Wind } from "lucide-react";
import { featuredSkills } from "@/data/profile";

const icons: Record<string, ComponentType<{ className?: string }>> = {
  "Next.js": Layers,
  TypeScript: Braces,
  "React.js": Atom,
  "Tailwind CSS": Wind,
  "Prisma ORM": Database,
  SQLite: Server,
  Git: GitBranch,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">My Skills</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">What I Work With</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {featuredSkills.map((skill, i) => {
            const Icon = icons[skill.name] ?? Layers;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -4 }}
                className="p-5 rounded-xl border border-border bg-background hover:border-primary/30 hover:shadow-md transition-all group cursor-default"
              >
                <Icon className="h-8 w-8 text-primary/70 group-hover:text-primary transition-colors mb-3" />
                <h3 className="font-bold mb-1">{skill.name}</h3>
                <p className="text-sm text-muted-foreground">{skill.note}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
