import { Github, Instagram, Linkedin } from "lucide-react";
import { Button } from "./ui/button";
import heroBg from "../assets/hero-bg.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Hero background"
          className="w-full h-full object-cover opacity-20 dark:opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Hi, I'm <span className="gradient-text">Sanaullah</span>
          </h1>
          <p
            className="text-xl md:text-2xl text-muted-foreground mb-4 font-semibold animate-fade-in"
            style={{ animationDelay: "0.2s", opacity: 0, animationFillMode: "forwards" }}
          >
            Frontend Developer | Student Developer | ML Enthusiast
          </p>
          <p
            className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in"
            style={{ animationDelay: "0.4s", opacity: 0, animationFillMode: "forwards" }}
          >
            Building elegant web solutions with <strong>Python</strong>, <strong>C++</strong>, <strong>Java</strong>, and modern frontend technologies. Passionate about code, music, and the future of machine learning.
          </p>

          {/* Social Links */}
          <div
            className="flex gap-4 justify-center mb-12 animate-scale-in"
            style={{ animationDelay: "0.6s", opacity: 0, animationFillMode: "forwards" }}
          >
            {/* Instagram */}
            <Button
              size="icon"
              className="rounded-full group border border-border text-foreground bg-transparent 
                         hover:bg-purple-600 hover:scale-110 
                         hover:shadow-[0_0_15px_#a855f7] transition-all duration-300"
              asChild
            >
              <a
                href="https://instagram.com/itz_sanaullah.khan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </Button>

            {/* GitHub */}
            <Button
              size="icon"
              className="rounded-full group border border-border text-foreground bg-transparent 
                         hover:bg-purple-600 hover:scale-110 
                         hover:shadow-[0_0_15px_#a855f7] transition-all duration-300"
              asChild
            >
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </Button>

            {/* LinkedIn */}
            <Button
              size="icon"
              className="rounded-full group border border-border text-foreground bg-transparent 
                         hover:bg-purple-600 hover:scale-110 
                         hover:shadow-[0_0_15px_#a855f7] transition-all duration-300"
              asChild
            >
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
          </div>

          {/* CTA Button */}
          <div className="animate-scale-in" style={{ animationDelay: "0.8s", opacity: 0, animationFillMode: "forwards" }}>
            <Button size="lg" className="rounded-full gradient-primary text-white font-semibold px-8 hover:scale-110 hover:shadow-2xl transition-all duration-300">
              View My Work
            </Button>
          </div>
        </div>
      </div>

      {/* Simple down arrow scroll indicator — horizontally centered */}
      <div className="absolute bottom-8 left-1/ -translate-x-1/2 animate-bounce">
        <button
          aria-label="Scroll down"
          className="w-12 h-12 rounded-full bg-[#9333ea] flex items-center justify-center shadow-md hover:shadow-lg transition-shadow duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="white"
            strokeWidth={2}
            className="w-6 h-6"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
