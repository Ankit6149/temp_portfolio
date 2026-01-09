"use client"

import { ArrowDown, Github, Linkedin, Instagram } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center relative px-6">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center pt-20">
        {/* Left Column - Info */}
        <div className="space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">Ankit Bhardwaj</h1>
          <p className="text-xl text-primary font-medium">Full Stack Developer</p>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
            I build accessible, responsive web applications and explore machine learning for real-world impact.
          </p>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-3 pt-8">
            <Link
              href="#about"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <span className="w-8 h-px bg-muted-foreground group-hover:w-16 group-hover:bg-foreground transition-all" />
              <span className="text-sm tracking-widest uppercase">About</span>
            </Link>
            <Link
              href="#skills"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <span className="w-8 h-px bg-muted-foreground group-hover:w-16 group-hover:bg-foreground transition-all" />
              <span className="text-sm tracking-widest uppercase">Skills</span>
            </Link>
            <Link
              href="#projects"
              className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors group"
            >
              <span className="w-8 h-px bg-muted-foreground group-hover:w-16 group-hover:bg-foreground transition-all" />
              <span className="text-sm tracking-widest uppercase">Projects</span>
            </Link>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-5 pt-8">
            <a
              href="https://github.com/Ankit6149"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/ankit-bhardwaj-6b9b62221/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6" />
            </a>
            <a
              href="https://www.instagram.com/ankit.bh_/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a
              href="https://leetcode.com/u/ankit_bh_/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LeetCode"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Right Column - Content */}
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            I'm a developer passionate about crafting{" "}
            <span className="text-foreground font-medium">responsive, user-friendly</span> web applications that blend
            thoughtful design with robust engineering. My favorite work lies at the intersection of design and
            development, creating experiences that not only look great but are meticulously built for performance and
            usability.
          </p>
          <p>
            I'm a <span className="text-foreground font-medium">recent graduate</span> from{" "}
            <span className="text-primary">Netaji Subhas University of Technology</span>, with a degree in
            Instrumentation and Control (Dec 2025).
          </p>
          <p>
            I enjoy building with <span className="text-foreground font-medium">React, Next.js, and Node.js</span>, and
            I'm actively exploring{" "}
            <span className="text-foreground font-medium">Deep Learning, NLP, and AI-driven solutions</span>.
          </p>
          <p>
            In my spare time, I'm usually playing <span className="text-foreground font-medium">basketball</span>,
            sketching, or solving DSA problems on <span className="text-primary">LeetCode</span>.
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-5 h-5 text-muted-foreground" />
      </div>
    </section>
  )
}
