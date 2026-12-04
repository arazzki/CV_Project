"use client";

import { motion } from "framer-motion";
import { ChevronRight, Lock, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import Image from "next/image";
import ShinyText from "./ShinyText";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./SocialIcons";
import { usePrefersReducedMotion } from "@/lib/usePrefersReducedMotion";

const roles = ["Full-stack Developer", "Cloud Enthusiast", "Tech Explorer"];

export default function Hero() {
  const reduceMotion = usePrefersReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayText, setDisplayText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;
    const currentRole = roles[roleIdx];
    let timeout: NodeJS.Timeout;
    if (!isDeleting && displayText.length < currentRole.length) {
      timeout = setTimeout(
        () => setDisplayText(currentRole.slice(0, displayText.length + 1)),
        100,
      );
    } else if (!isDeleting && displayText.length === currentRole.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 60);
    } else if (isDeleting && displayText.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % roles.length);
      }, 0);
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIdx, reduceMotion]);

  return (
    <section className="min-h-dvh flex items-center pt-24 pb-16 px-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/3 w-[30vw] h-[30vw] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="col-span-1 lg:col-span-7 space-y-7">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass text-xs font-medium mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative rounded-full h-2 w-2 bg-accent" />
              </span>
              <ShinyText
                text="Open to opportunities"
                disabled={reduceMotion}
                speed={3}
                className="text-accent"
              />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.12] tracking-tight mb-4 text-text">
              Muhammad Ariq Azzaki
            </h1>

            <p className="text-lg md:text-xl font-mono text-muted h-7">
              <span aria-hidden="true">
                <span data-testid="hero-role">{reduceMotion ? roles[0] : displayText}</span>
                <span className="text-accent animate-pulse">_</span>
              </span>
              <span className="sr-only">{roles.join(", ")}</span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-muted max-w-xl leading-relaxed"
          >
            Mahasiswa S1 Teknologi Informasi di Universitas Telkom yang
            passionate membangun produk digital end-to-end — dari frontend
            interaktif hingga backend yang scalable, didukung minat kuat pada
            cloud computing dan keamanan siber.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-3 pt-1"
          >
            <a
              href="#projects"
              className="bg-accent text-bg min-h-11 px-5 rounded-lg font-semibold text-sm flex items-center gap-2 hover:brightness-110 transition-all"
            >
              View Work <ChevronRight size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex gap-3 pt-3"
          >
            {[
              {
                Icon: GithubIcon,
                href: "https://github.com/arazzki",
                label: "GitHub",
              },
              {
                Icon: LinkedinIcon,
                href: "https://www.linkedin.com/in/muhammad-ariq-azzaki-513244331/",
                label: "LinkedIn",
              },
              {
                Icon: InstagramIcon,
                href: "https://instagram.com/arazzki",
                label: "Instagram",
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-11 h-11 rounded-lg glass flex items-center justify-center text-muted hover:text-accent hover:border-accent/30 transition-all"
              >
                <s.Icon />
              </a>
            ))}
            <a
              href="mailto:ariq23azzaky@gmail.com"
              aria-label="Email"
              className="w-11 h-11 rounded-lg glass flex items-center justify-center text-muted hover:text-accent hover:border-accent/30 transition-all"
            >
              <Mail size={18} aria-hidden="true" />
            </a>
          </motion.div>
        </div>
        <motion.div
          className="col-span-1 lg:col-span-5 order-first lg:order-none"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="w-28 lg:w-full lg:max-w-xs lg:mx-auto relative lg:mb-14">
            <div className="glass rounded-full lg:rounded-2xl p-1">
              <div className="w-full aspect-square lg:aspect-[4/5] rounded-full lg:rounded-xl overflow-hidden relative">
                <Image
                  src="/profile.jpg"
                  alt="Muhammad Ariq Azzaki"
                  fill
                  sizes="(min-width: 1024px) 320px, 112px"
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3.5,
                ease: "easeInOut",
              }}
              className="hidden lg:flex absolute -bottom-8 -right-3 glass px-4 py-2.5 rounded-xl items-center gap-3 shadow-lg z-20"
            >
              <Lock size={20} className="text-accent" aria-hidden="true" />
              <div>
                <p className="text-xs text-muted font-medium uppercase tracking-wider">
                  Exploring
                </p>
                <p className="text-sm text-text font-semibold">
                  Cyber Security
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
