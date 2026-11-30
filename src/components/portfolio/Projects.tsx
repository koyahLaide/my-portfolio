"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import CustomerJourneyTimeline from "./CustomerJourneyTimeline";

type Project = {
  title: string;
  description: string;
  tags: string[];
  status: "Completed" | "Ongoing" | "Postponed";
  gradient: string;
  privateNote?: string;
  isPrivate?: boolean;
  githubUrl?: string;
  liveUrl?: string;
  details?: {
    highlights: string[];
    images: string[];
    demo?: "customer-journey";
  };
};

const projects: Project[] = [
  {
    title: "AI Voice Agent Demo",
    description:
      "A browser based AI voice agent built with Next.js and the Vapi Web SDK over WebRTC. It is deployed over HTTPS and wired for press-to-talk: press Start call, allow the microphone, and the transcript streams as the agent replies.",
    tags: ["Next.js 14", "TypeScript", "Vapi", "WebRTC", "Tailwind"],
    status: "Completed" as const,
    gradient: "from-rose-500/20 to-pink-600/20",
    githubUrl: "https://github.com/koyahLaide/voice-agent-demo",
    liveUrl: "https://voice-agent-demo-azure.vercel.app",
    details: {
      highlights: [
        "Built the call state machine and event wiring for a Vapi WebRTC session: call start and end, speech start and end, live input and output volume, and a clean teardown on unmount",
        "Configured the assistant inline (OpenAI gpt-4o-mini, ElevenLabs voice, Deepgram nova-2 transcription) so the demo runs with no dashboard state to manage",
        "Streamed the transcript as partial and final turns, with interrupting the agent mid reply ending its speech",
        "Handled microphone permission and missing-device cases up front, and made every error state tell the visitor what to do next",
        "Deployed on Vercel over HTTPS, because browsers only allow microphone access on a secure origin",
      ] as string[],
      images: [] as string[],
    },
  },
  {
    title: "Mvolo Dashboard — Organic Intelligence",
    description:
      "SEO analytics dashboard for an e-commerce SaaS, built during a frontend developer internship. Designed and built 8 fully-wired UI tabs from scratch — including loading skeletons and empty states — replacing 11 hardcoded mock values with live, real-time data.",
    tags: ["Next.js 14", "TypeScript", "Tailwind", "UI Components", "Data Visualization"],
    status: "Completed" as const,
    gradient: "from-blue-500/20 to-indigo-600/20",
    privateNote: "Private repository — internship project",
    isPrivate: true,
    details: {
      highlights: [] as string[],
      images: ["/mvolo-dashboard-overview.png", "/mvolo-dashboard-seo.png"] as string[],
    },
  },
  {
    title: "LayerFlow",
    description:
      "Shopify merchant analytics dashboard built during a frontend developer internship. Designed and built a Customer Journey Timeline UI inside the customer profile view — a vertical event timeline with typed icons and synced tab state — and shipped a full brand design system across the product.",
    tags: ["Next.js", "TypeScript", "Tailwind", "UI/UX", "Design Systems"],
    status: "Completed" as const,
    gradient: "from-amber-500/20 to-orange-600/20",
    privateNote: "Private repository — internship project",
    isPrivate: true,
    details: {
      highlights: [
        "Designed and built a Customer Journey Timeline UI for the customer profile view — a vertical event layout with typed icons and tab state synced to the active filter",
        "Shipped a full brand design system (color, type, spacing, and components) across the product's UI",
        "Contributed to a shared production codebase alongside 11 other contributors using Git and GitHub",
      ],
      images: [],
      demo: "customer-journey",
    },
  },
  {
    title: "HRIS Data Dashboard",
    description:
      "A real-time data dashboard for HRIS, developed as part of a larger e-commerce system. Fetches and displays live data through API integration with SQLite3 backend.",
    tags: ["Node", "SQLite3", "JavaScript", "API"],
    status: "Completed" as const,
    gradient: "from-violet-500/20 to-purple-600/20",
    githubUrl: "https://github.com/koyahLaide/HRIS",
    isPrivate: true,
    privateNote: "Private repository",
  },
  {
    title: "CvSU Facility Services and Maintenance Request System",
    description:
      "A capstone ticketing system for CvSU's General Services Office. Reports move through a 7-stage review and repair workflow across four role-based dashboards (Student, Faculty, GSO Staff, and Admin), built with Next.js, Prisma, SQLite, and NextAuth.",
    tags: ["Next.js", "TypeScript", "Prisma", "SQLite", "NextAuth", "Tailwind"],
    status: "Ongoing" as const,
    gradient: "from-emerald-500/20 to-teal-600/20",
    githubUrl: "https://github.com/koyahLaide/CvSU-Facility-Services-and-Maintenance-Request-System",
    liveUrl: "https://cvsu-facility-system.vercel.app",
    isPrivate: true,
    privateNote: "Private repository — capstone project",
    details: {
      highlights: [
        "Built a role-based system with four dashboards (Student, Faculty, GSO Staff, Admin) around a 7-stage report lifecycle, from submission through review to resolution",
        "Built a personnel scheduling feature with a weekly calendar view and server-side double-booking prevention for maintenance worker assignments",
        "Led a full authorization audit across all 12 API route handlers, fixing 2 critical and 2 high-severity access-control bugs, then verified every role's flow against the live dev database",
        "Implemented report CRUD with image and letter uploads, threaded internal and public comments, full status-change history, anonymous reporting, and an estimated resolution date",
        "Added an in-app notification center for report updates and assignments, plus an audit log that records who changed what",
        "Wired an AI assistant chatbot that answers reporting questions, persisting each chat session and its messages in the database",
      ] as string[],
      images: [
        "/cvsu-gso-dashboard.png",
        "/cvsu-admin-dashboard.png",
        "/cvsu-personnel-management.png",
        "/cvsu-student-report.png",
      ] as string[],
    },
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">My Projects</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Real-world systems I&apos;ve built and am currently working on.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
            >
              <Card className="h-full overflow-hidden group hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col">
                <div className={`h-32 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative`}>
                  <div className="text-5xl font-bold text-foreground/10 select-none">
                    {project.title.charAt(0)}
                  </div>
                  <Badge
                    className={`absolute top-3 right-3 ${
                      project.status === "Completed"
                        ? "bg-green-500/90 text-white"
                        : project.status === "Postponed"
                        ? "bg-zinc-500/90 text-white"
                        : "bg-amber-500/90 text-white"
                    }`}
                  >
                    {project.status}
                  </Badge>
                </div>
                <CardContent className="pt-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs font-normal">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex flex-wrap items-center gap-2">
                  {project.isPrivate ? (
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                      {project.privateNote ?? "Private repository"}
                    </span>
                  ) : (
                    <Button size="sm" variant="outline" className="gap-1.5" asChild>
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                      View on GitHub
                      </a>
                    </Button>
                  )}

                  {project.liveUrl && (
                    <Button size="sm" className="gap-1.5" asChild>
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 3l8 8-8 8" /><path d="M21 11H9" /></svg>
                        Open demo
                      </a>
                    </Button>
                  )}

                  {project.details && (
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="ghost" className="gap-1.5">
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>{project.title}</DialogTitle>
                          <DialogDescription>{project.description}</DialogDescription>
                        </DialogHeader>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs font-normal">{tag}</Badge>
                          ))}
                        </div>
                        {project.details.images.length > 0 && (
                          <div className="flex flex-col gap-3">
                            {project.details.images.map((src, idx) => (
                              <div key={idx} className="rounded-lg overflow-hidden border border-border">
                                <Image
                                  src={src}
                                  alt={`${project.title} screenshot ${idx + 1}`}
                                  width={1920}
                                  height={920}
                                  sizes="(max-width: 640px) 100vw, 640px"
                                  className="w-full h-auto"
                                />
                              </div>
                            ))}
                          </div>
                        )}
                        {project.details.demo === "customer-journey" && (
                          <div>
                            <h4 className="text-sm font-semibold mb-1">Interactive demo</h4>
                            <p className="text-xs text-muted-foreground mb-3">
                              A recreation of the Customer Journey Timeline I built for the customer profile view, running on sample data.
                            </p>
                            <CustomerJourneyTimeline />
                          </div>
                        )}
                        {project.details.highlights.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold mb-2">Key Contributions</h4>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                              {project.details.highlights.map((point, idx) => (
                                <li key={idx}>{point}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  )}
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}