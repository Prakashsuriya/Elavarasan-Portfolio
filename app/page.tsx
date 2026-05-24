"use client";

import Image from "next/image";
import { AnimatePresence, animate, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  Activity,
  Award,
  Bot,
  BrainCircuit,
  BriefcaseMedical,
  CalendarDays,
  CheckCircle2,
  Download,
  GraduationCap,
  Globe2,
  HeartPulse,
  Mail,
  MapPin,
  MessageCircle,
  Mic2,
  Moon,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Sun,
  Syringe,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const skills = [
  ["Hemodialysis Procedures", 94, Activity],
  ["Patient Care & Vital Signs Monitoring", 92, HeartPulse],
  ["Dialysis Machine Calibration & Handling", 90, Stethoscope],
  ["CRRT", 82, Waves],
  ["Plasmapheresis", 80, Sparkles],
  ["Hemoperfusion", 78, ShieldCheck],
  ["Peritoneal Dialysis Assistance", 84, Activity],
  ["Vascular Access & Catheter Assistance", 88, Syringe],
  ["Emergency Handling During Dialysis Sessions", 89, BriefcaseMedical],
  ["Renal Physiology & Dialysis Technology", 87, BrainCircuit],
  ["Clinical Documentation", 86, CheckCircle2],
  ["Infection Control", 91, ShieldCheck],
] as const;

const stats = [
  { label: "GPA", value: 8, suffix: ".0", detail: "B.Sc Dialysis Technology" },
  { label: "Internship Months", value: 10, suffix: "+", detail: "Aug 2025 to present" },
  { label: "Certifications", value: 5, suffix: "", detail: "Clinical learning milestones" },
  { label: "Conferences", value: 3, suffix: "", detail: "Renal care participation" },
];

const certifications = [
  {
    title: "Foundation Certificate in Palliative Care (SILVER)",
    issuer: "NPTEL",
    date: "Jan 2025 - Apr 2025",
  },
  {
    title: "Basics of Biology",
    issuer: "NPTEL",
    date: "Jan 2025 - Apr 2025",
  },
  {
    title: "DIACON 2024 - PD Demystified",
    issuer: "PSG Institute of Medical Science",
    date: "2024",
  },
  {
    title: "National Conference on CRRT - CRRTCON 2K25",
    issuer: "SRM College, Trichy",
    date: "2025",
  },
  {
    title: "SIMATS DIACON 2025",
    issuer: "Saveetha University",
    date: "2025",
  },
];

const conferences = [
  {
    title: "DIACON 2024 - PD Demystified",
    detail: "Organized by PSG Institute of Medical Science",
  },
  {
    title: "National Conference on CRRT - CRRTCON 2K25",
    detail: "Organized by SRM College, Trichy",
  },
  {
    title: "SIMATS DIACON 2025",
    detail: "By Saveetha University",
  },
];

const contacts: Array<{
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}> = [
  {
    icon: Mail,
    label: "Email",
    value: "elavarasanelavarasan1718@gmail.com",
    href: "mailto:elavarasanelavarasan1718@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9080112796",
    href: "tel:+919080112796",
  },
  {
    icon: Globe2,
    label: "Website",
    value: "elavarasan-portfolio-nu.vercel.app",
    href: "https://elavarasan-portfolio-nu.vercel.app",
    external: true,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Vellore, Tamil Nadu 635805",
    href: "https://maps.google.com/?q=Vellore,Tamil%20Nadu%20635805",
    external: true,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  visible: { opacity: 1, y: 0 },
};

function useSmoothScrollAndGsap() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    const context = gsap.context(() => {
      gsap.to(".ambient-orb", {
        y: -28,
        scale: 1.08,
        duration: 4,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true,
      });

      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 84%",
            },
          },
        );
      });
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      context.revert();
    };
  }, []);
}

function AnimatedLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-[90] grid place-items-center bg-slate-950"
      exit={{ opacity: 0, transition: { duration: 0.55 } }}
    >
      <div className="relative grid h-40 w-40 place-items-center">
        <motion.div
          className="absolute inset-0 rounded-full border border-cyan-300/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 4, ease: "linear", repeat: Infinity }}
        />
        <motion.div
          className="absolute h-28 w-28 rounded-full border border-blue-400/30"
          animate={{ rotate: -360 }}
          transition={{ duration: 3, ease: "linear", repeat: Infinity }}
        />
        <HeartPulse className="h-12 w-12 text-cyan-200 drop-shadow-[0_0_24px_rgba(34,211,238,0.8)]" />
        <span className="absolute -bottom-8 text-xs uppercase tracking-[0.5em] text-cyan-100/70">
          Renal Sync
        </span>
      </div>
    </motion.div>
  );
}

function AnimatedCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 500, damping: 36 });
  const springY = useSpring(cursorY, { stiffness: 500, damping: 36 });

  useEffect(() => {
    const updateCursor = (event: MouseEvent) => {
      cursorX.set(event.clientX - 8);
      cursorY.set(event.clientY - 8);
    };

    window.addEventListener("mousemove", updateCursor);
    return () => window.removeEventListener("mousemove", updateCursor);
  }, [cursorX, cursorY]);

  return <motion.div className="custom-cursor" style={{ x: springX, y: springY }} />;
}

function TypingText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = window.setInterval(() => {
      setDisplayed(text.slice(0, index + 1));
      index += 1;

      if (index >= text.length) {
        window.clearInterval(interval);
      }
    }, 34);

    return () => window.clearInterval(interval);
  }, [text]);

  return (
    <span>
      {displayed}
      <span className="ml-1 animate-pulse text-cyan-300">|</span>
    </span>
  );
}

function AnimatedCounter({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    suffix === ".0" ? `${latest.toFixed(1)}` : `${Math.round(latest)}${suffix}`,
  );

  useEffect(() => {
    const controls = animate(count, value, { duration: 1.7, ease: "easeOut" });
    return controls.stop;
  }, [count, value]);

  return (
    <div>
      <motion.span className="font-display text-3xl font-bold text-white md:text-4xl">{rounded}</motion.span>
      <p className="mt-1 text-xs uppercase tracking-[0.28em] text-cyan-100/60">{label}</p>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <motion.div
      className="mx-auto mb-12 max-w-3xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.65 }}
      variants={fadeUp}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.45em] text-cyan-500 dark:text-cyan-200/70">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold tracking-tight text-slate-950 dark:text-white md:text-6xl">
        {title}
      </h2>
      {children ? <p className="mx-auto mt-5 max-w-2xl text-slate-600 dark:text-slate-300">{children}</p> : null}
    </motion.div>
  );
}

function CircularProgress({ value }: { value: number }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;

  return (
    <svg className="h-20 w-20 -rotate-90" viewBox="0 0 72 72" aria-label={`${value}% skill progress`}>
      <circle cx="36" cy="36" r={radius} fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="7" />
      <motion.circle
        cx="36"
        cy="36"
        r={radius}
        fill="none"
        stroke="url(#skillGradient)"
        strokeLinecap="round"
        strokeWidth="7"
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: circumference - (value / 100) * circumference }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        strokeDasharray={circumference}
      />
      <defs>
        <linearGradient id="skillGradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return null;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      aria-label="Toggle color theme"
      className="fixed right-5 top-5 z-50"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      size="icon"
      variant="ghost"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4 text-slate-950" />}
    </Button>
  );
}

function ChatbotAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi, I am Ela's portfolio assistant. Ask about skills, internship, certifications, or contact details.",
    },
  ]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = input.trim();

    if (!question) {
      return;
    }

    const lower = question.toLowerCase();
    let answer =
      "K. Elavarasan is a Dialysis Technologist focused on compassionate renal care, hemodialysis support, and modern dialysis technology.";

    if (lower.includes("contact") || lower.includes("email") || lower.includes("phone")) {
      answer =
        "You can contact him at elavarasanelavarasan1718@gmail.com or +91 9080112796. He is based in Vellore, Tamil Nadu 635805.";
    } else if (lower.includes("skill")) {
      answer =
        "Core strengths include hemodialysis procedures, patient care and vital signs monitoring, dialysis machine calibration and handling, CRRT, plasmapheresis, infection control, and emergency support.";
    } else if (lower.includes("intern") || lower.includes("experience")) {
      answer =
        "He is a Dialysis Technologist Intern at Saveetha Medical College and Hospital from Aug 2025 to present.";
    } else if (lower.includes("education") || lower.includes("gpa")) {
      answer = "He is pursuing B.Sc Dialysis Technology at Saveetha University with a GPA of 8.0.";
    }

    setMessages((current) => [
      ...current,
      { role: "user", text: question },
      { role: "assistant", text: answer },
    ]);
    setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {open ? (
          <motion.div
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="mb-4 w-[calc(100vw-2.5rem)] max-w-sm rounded-[1.5rem] border border-cyan-300/20 bg-slate-950/90 p-4 text-white shadow-[0_0_60px_rgba(34,211,238,0.22)] backdrop-blur-2xl"
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-cyan-300 text-slate-950">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">AI Portfolio Assistant</p>
                <p className="text-xs text-cyan-100/60">Clinical profile guide</p>
              </div>
            </div>
            <div className="max-h-64 space-y-3 overflow-y-auto pr-1">
              {messages.map((message, index) => (
                <div
                  className={cn(
                    "rounded-2xl px-3 py-2 text-sm",
                    message.role === "assistant"
                      ? "bg-white/10 text-slate-100"
                      : "ml-auto bg-cyan-300 text-slate-950",
                  )}
                  key={`${message.role}-${index}`}
                >
                  {message.text}
                </div>
              ))}
            </div>
            <form className="mt-4 flex gap-2" onSubmit={handleSubmit}>
              <input
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/10 px-4 text-sm outline-none ring-cyan-300/30 transition focus:ring-2"
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask a question..."
                value={input}
              />
              <Button size="icon" type="submit">
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <Button onClick={() => setOpen((current) => !current)} size="icon">
        <MessageCircle className="h-5 w-5" />
      </Button>
    </div>
  );
}

function speakIntroduction() {
  if (!("speechSynthesis" in window)) {
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(
    "Hello, I am K. Elavarasan, Dialysis Technologist. I deliver compassionate renal care through clinical excellence and modern dialysis technology.",
  );
  utterance.rate = 0.92;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

export default function Home() {
  const [loading, setLoading] = useState(true);

  useSmoothScrollAndGsap();

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 1200);
    return () => window.clearTimeout(timeout);
  }, []);

  const floatingParticles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${(index * 23) % 100}%`,
        delay: index * 0.25,
        duration: 8 + (index % 5),
      })),
    [],
  );

  return (
    <>
      <AnimatePresence>{loading ? <AnimatedLoader /> : null}</AnimatePresence>
      <AnimatedCursor />
      <ThemeToggle />
      <ChatbotAssistant />
      <div className="noise-overlay" />

      <motion.main
        animate={{ opacity: 1 }}
        className="page-snap relative overflow-hidden"
        initial={{ opacity: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="ambient-orb absolute left-[8%] top-[12%] h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
          <div className="ambient-orb absolute right-[4%] top-[42%] h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
          {floatingParticles.map((particle) => (
            <motion.span
              animate={{ y: [-30, -130], opacity: [0, 0.8, 0] }}
              className="absolute bottom-0 h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.95)]"
              key={particle.id}
              style={{ left: particle.left }}
              transition={{
                delay: particle.delay,
                duration: particle.duration,
                ease: "easeInOut",
                repeat: Infinity,
              }}
            />
          ))}
        </div>

        <section className="section-shell medical-grid relative z-10 grid items-center overflow-hidden pt-28">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
            <motion.div
              animate="visible"
              className="space-y-8"
              initial="hidden"
              transition={{ staggerChildren: 0.12 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-white/50 px-4 py-2 text-sm text-cyan-700 backdrop-blur-xl dark:bg-white/5 dark:text-cyan-100"
                variants={fadeUp}
              >
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.9)]" />
                Futuristic renal care portfolio
              </motion.div>
              <motion.div className="space-y-5" variants={fadeUp}>
                <h1 className="font-display text-5xl font-black tracking-[-0.06em] text-slate-950 dark:text-white md:text-7xl xl:text-8xl">
                  K. <span className="glow-text text-cyan-500 dark:text-cyan-200">Elavarasan</span>
                </h1>
                <p className="text-xl font-semibold text-cyan-700 dark:text-cyan-100 md:text-2xl">
                  Dialysis Technologist
                </p>
                <p className="min-h-16 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                  <TypingText text="Delivering compassionate renal care through clinical excellence and modern dialysis technology." />
                </p>
              </motion.div>
              <motion.div className="flex flex-wrap gap-4" variants={fadeUp}>
                <Button asChild size="lg">
                  <a download="K-Elavarasan-Resume.pdf" href="/resume">
                    <Download className="h-5 w-5" />
                    Download Resume
                  </a>
                </Button>
                <Button asChild size="lg" variant="ghost">
                  <a href="#contact">Contact Me</a>
                </Button>
                <Button onClick={speakIntroduction} size="lg" variant="outline">
                  <Mic2 className="h-5 w-5" />
                  Voice Intro
                </Button>
              </motion.div>
              <motion.div className="grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4" variants={fadeUp}>
                {stats.map((stat) => (
                  <div className="glass-panel rounded-3xl p-4" key={stat.label}>
                    <AnimatedCounter label={stat.label} suffix={stat.suffix} value={stat.value} />
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              animate={{ opacity: 1, scale: 1 }}
              className="glass-panel relative overflow-hidden rounded-[2.5rem]"
              initial={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              <div className="absolute left-6 top-6 z-10 rounded-full border border-cyan-300/25 bg-slate-950/50 px-4 py-2 text-xs uppercase tracking-[0.25em] text-cyan-100 backdrop-blur-xl">
                3D Medical Hologram
              </div>
              <div className="relative h-[420px] overflow-hidden md:h-[560px]">
                <Image
                  alt="K. Elavarasan standing beside a futuristic dialysis machine in a cinematic medical hologram scene"
                  className="object-cover"
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  src="/hero-background.gif"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-cyan-300/10" />
                <div className="absolute bottom-6 left-6 right-6 rounded-3xl border border-cyan-300/20 bg-slate-950/45 p-4 text-cyan-50 shadow-[0_0_45px_rgba(34,211,238,0.18)] backdrop-blur-xl">
                  <p className="text-xs uppercase tracking-[0.28em] text-cyan-100/70">Dialysis Tech Interface</p>
                  <p className="mt-2 font-display text-xl font-semibold">Immersive renal care visualization</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section-shell relative z-10" id="about">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Clinical Profile" title="About Elavarasan">
              Motivated Dialysis Technologist with hands-on training in hemodialysis procedures, patient care, and
              dialysis machine handling.
            </SectionHeading>
            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <motion.div
                className="glass-panel gsap-reveal rounded-[2rem] p-8 md:p-10"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={fadeUp}
              >
                <p className="text-xl leading-9 text-slate-700 dark:text-slate-200">
                  Motivated Dialysis Technologist with hands-on training in hemodialysis procedures, patient care, and
                  dialysis machine handling. Strong knowledge of clinical protocols, patient monitoring, and emergency
                  support with a commitment to delivering quality healthcare services.
                </p>
              </motion.div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {stats.map((stat, index) => (
                  <motion.div
                    className="glass-panel gsap-reveal rounded-3xl p-6"
                    initial={{ opacity: 0, x: 30 }}
                    key={stat.label}
                    transition={{ delay: index * 0.08 }}
                    viewport={{ once: true }}
                    whileInView={{ opacity: 1, x: 0 }}
                  >
                    <AnimatedCounter label={stat.label} suffix={stat.suffix} value={stat.value} />
                    <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{stat.detail}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section-shell relative z-10" id="skills">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Competency Matrix" title="Technical Skills">
              Animated clinical skill cards with glowing progress rings and healthcare dashboard styling.
            </SectionHeading>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {skills.map(([skill, value, Icon], index) => (
                <motion.div
                  className="glass-panel group rounded-[1.75rem] p-5 transition duration-300 hover:-translate-y-2 hover:border-cyan-300/50 hover:shadow-[0_0_60px_rgba(34,211,238,0.18)]"
                  initial={{ opacity: 0, y: 28 }}
                  key={skill}
                  transition={{ delay: index * 0.035, duration: 0.55 }}
                  viewport={{ once: true, amount: 0.3 }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-6 flex items-start justify-between gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/15 text-cyan-500 transition group-hover:bg-cyan-300 group-hover:text-slate-950 dark:text-cyan-100">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="relative">
                      <CircularProgress value={value} />
                      <span className="absolute inset-0 grid place-items-center text-sm font-bold text-cyan-600 dark:text-cyan-100">
                        {value}
                      </span>
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">{skill}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    Clinical workflow awareness, patient-first execution, and protocol-focused support.
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell relative z-10" id="experience">
          <div className="mx-auto max-w-5xl">
            <SectionHeading eyebrow="Experience Timeline" title="Internship">
              A futuristic vertical timeline of dialysis technology training and supervised clinical exposure.
            </SectionHeading>
            <div className="relative pl-8 before:absolute before:left-3 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-cyan-300 before:via-blue-500 before:to-transparent">
              <motion.div
                className="glass-panel gsap-reveal relative rounded-[2rem] p-8"
                initial={{ opacity: 0, x: 40 }}
                viewport={{ once: true }}
                whileInView={{ opacity: 1, x: 0 }}
              >
                <span className="absolute -left-[2.15rem] top-9 h-5 w-5 rounded-full border-4 border-slate-950 bg-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.9)]" />
                <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-cyan-500 dark:text-cyan-200/70">
                      Saveetha Medical College and Hospital
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold text-slate-950 dark:text-white">
                      Dialysis Technologist Intern
                    </h3>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-700 dark:text-cyan-100">
                    <CalendarDays className="h-4 w-4" />
                    Aug 2025 - Present
                  </div>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {[
                    "Performed supervised hemodialysis procedures, including case initiation and termination",
                    "Monitored patients during dialysis sessions",
                    "Dialysis-related complication management",
                    "Assisted in IJV and femoral catheter insertion procedures",
                    "Supported CRRT, plasmapheresis, hemoperfusion, and peritoneal dialysis procedures under supervision",
                  ].map((item) => (
                    <div className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4" key={item}>
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                      <span className="text-slate-700 dark:text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section-shell relative z-10" id="education">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Education" title="Academic Foundation" />
            <motion.div
              className="glass-panel gsap-reveal relative overflow-hidden rounded-[2.25rem] p-8 md:p-12"
              initial={{ opacity: 0, y: 30 }}
              viewport={{ once: true }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <motion.div
                animate={{ y: [0, -16, 0], rotate: [-4, 4, -4] }}
                className="absolute right-8 top-8 hidden rounded-3xl bg-cyan-300/15 p-6 text-cyan-300 md:block"
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <GraduationCap className="h-16 w-16" />
              </motion.div>
              <p className="text-sm uppercase tracking-[0.4em] text-cyan-500 dark:text-cyan-200/70">
                Saveetha University
              </p>
              <h3 className="mt-4 font-display text-4xl font-bold text-slate-950 dark:text-white">
                B.Sc Dialysis Technology
              </h3>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-3xl border border-white/10 bg-white/10 p-5">
                  <p className="text-sm text-slate-500 dark:text-slate-400">GPA</p>
                  <p className="mt-2 font-display text-3xl font-bold text-cyan-500 dark:text-cyan-200">8.0</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/10 p-5">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Duration</p>
                  <p className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">
                    Aug 2022 - Aug 2026
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/10 p-5">
                  <p className="text-sm text-slate-500 dark:text-slate-400">Focus</p>
                  <p className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-white">Renal Care</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section-shell relative z-10" id="certifications">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Credentials" title="Certifications">
              Hover-reactive cards for professional development and conference-linked learning.
            </SectionHeading>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
              {certifications.map((certificate, index) => (
                <motion.div
                  className="glass-panel group min-h-48 rounded-[1.75rem] p-6 transition duration-300 hover:-translate-y-2 hover:border-cyan-300/60"
                  initial={{ opacity: 0, y: 30 }}
                  key={certificate.title}
                  transition={{ delay: index * 0.06 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <Award className="mb-8 h-9 w-9 text-cyan-500 transition group-hover:scale-110 dark:text-cyan-200" />
                  <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                    {certificate.title}
                  </h3>
                  <p className="mt-4 text-sm font-semibold text-cyan-600 dark:text-cyan-200">{certificate.issuer}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                    {certificate.date}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell relative z-10" id="conferences">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Conferences" title="Medical Learning Network" />
            <div className="grid gap-5 md:grid-cols-3">
              {conferences.map((conference, index) => (
                <motion.div
                  className="glass-panel rounded-[1.75rem] p-6"
                  initial={{ opacity: 0, y: 30 }}
                  key={conference.title}
                  transition={{ delay: index * 0.08 }}
                  viewport={{ once: true }}
                  whileInView={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-cyan-300/15 text-cyan-500 dark:text-cyan-100">
                    <BriefcaseMedical className="h-7 w-7" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-950 dark:text-white">
                    {conference.title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {conference.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell relative z-10" id="contact">
          <div className="mx-auto max-w-6xl">
            <SectionHeading eyebrow="Contact" title="Let's Connect">
              Available for dialysis technology roles, clinical training opportunities, and healthcare collaborations.
            </SectionHeading>
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="glass-panel gsap-reveal rounded-[2rem] p-8">
                {contacts.map(({ external, href, icon: Icon, label, value }) => (
                  <a
                    className="group flex items-center gap-4 rounded-3xl border border-white/10 p-4 transition hover:bg-cyan-300/10"
                    href={href}
                    key={label}
                    rel="noreferrer"
                    target={external ? "_blank" : undefined}
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/15 text-cyan-500 transition group-hover:bg-cyan-300 group-hover:text-slate-950 dark:text-cyan-100">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                        {label}
                      </span>
                      <span className="mt-1 block font-semibold break-all text-slate-950 dark:text-white">{value}</span>
                    </span>
                  </a>
                ))}
              </div>
              <div className="glass-panel gsap-reveal rounded-[2rem] p-8">
                <h3 className="font-display text-3xl font-bold text-slate-950 dark:text-white">Send a clinical note</h3>
                <p className="mt-3 text-slate-600 dark:text-slate-300">
                  This quick contact panel opens your email client with a ready-to-send message.
                </p>
                <div className="mt-8 grid gap-4">
                  <input
                    className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none ring-cyan-300/30 transition focus:ring-2"
                    placeholder="Your name"
                  />
                  <textarea
                    className="min-h-36 resize-none rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none ring-cyan-300/30 transition focus:ring-2"
                    placeholder="Your message"
                  />
                  <Button asChild className="w-fit" size="lg">
                    <a href="mailto:elavarasanelavarasan1718@gmail.com?subject=Portfolio%20Contact">
                      <Send className="h-5 w-5" />
                      Send Message
                    </a>
                  </Button>
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" variant="ghost">
                    Preview Resume
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>K. Elavarasan Resume</DialogTitle>
                    <DialogDescription>
                      Preview the original resume PDF and download it directly from the portfolio.
                    </DialogDescription>
                  </DialogHeader>
                  <iframe className="h-[62vh] w-full rounded-3xl border border-white/10" src="/resume" title="Resume PDF" />
                  <Button asChild className="w-fit">
                    <a download="K-Elavarasan-Resume.pdf" href="/resume">
                      <Download className="h-4 w-4" />
                      Download Resume
                    </a>
                  </Button>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </section>
      </motion.main>
    </>
  );
}
