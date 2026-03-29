import { AnimatedGradientText } from "@workspace/ui/components/animated-gradient-text"
import { BlurFade } from "@workspace/ui/components/blur-fade"
import { BentoGrid, BentoCard } from "@workspace/ui/components/bento-grid"
import { Dock, DockIcon } from "@workspace/ui/components/dock"
import { IconCloud } from "@workspace/ui/components/icon-cloud"
import { AnimatedGridPattern } from "@workspace/ui/components/animated-grid-pattern"
import { Button } from "@workspace/ui/components/button"
import { AnimatedThemeToggler } from "@workspace/ui/components/animated-theme-toggler"
import {
  LayoutTemplate,
  Code2,
  Palette,
  Globe,
  Mail,
  GitBranch,
  Link,
  AtSign,
  ExternalLink,
  Sparkles,
  Cpu,
  Layers,
  Smartphone,
} from "lucide-react"

const skills = [
  <svg key="react" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="2" />
    <path d="M12 6c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6 2.69-6 6-6" />
    <path d="M12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2" />
  </svg>,
  <svg key="js" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16v16H4V4zm8 12h4M8 8v8" />
  </svg>,
  <svg key="ts" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16v16H4V4zm8 8h4m-4 4V8" />
  </svg>,
  <svg key="node" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" />
    <path d="M12 12l5-2.5" />
    <path d="M12 12V7" />
  </svg>,
  <svg key="python" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z" />
  </svg>,
  <svg key="docker" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M8 8h2v2H8V8zm4 0h2v2h-2V8zm4 0h2v2h-2V8z" />
  </svg>,
  <svg key="aws" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 12l6-6 6 6" />
    <path d="M12 18V6" />
  </svg>,
  <svg key="git" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M6 9v6" />
    <path d="M15 6h-3a3 3 0 0 0 0 6h3a3 3 0 0 1 0 6h-3" />
  </svg>,
  <svg key="figma" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="6" cy="6" r="3" />
    <path d="M9 6h6" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="6" cy="18" r="3" />
  </svg>,
  <svg key="sql" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <ellipse cx="12" cy="5" rx="9" ry="3" />
    <path d="M3 5v14" />
    <path d="M21 5v14" />
    <path d="M3 12c0 3 4 5 9 5s9-2 9-5" />
    <path d="M3 19c0 3 4 5 9 5s9-2 9-5" />
  </svg>,
  <svg key="css" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16l-2 14-6 2-6-2L4 4z" />
    <path d="M8 8h8" />
  </svg>,
  <svg key="html" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M4 4h16l-2 14-6 2-6-2L4 4z" />
    <path d="M12 8v8" />
  </svg>,
]

const projects = [
  {
    name: "E-Commerce Platform",
    description: "A full-stack e-commerce solution with real-time inventory and payment processing.",
    href: "#",
    cta: "View Project",
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 bg-linear-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
        <LayoutTemplate className="w-24 h-24 text-blue-500/40" />
      </div>
    ),
    Icon: Globe,
  },
  {
    name: "AI Dashboard",
    description: "Real-time analytics dashboard with machine learning insights and visualizations.",
    href: "#",
    cta: "View Project",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute inset-0 bg-linear-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center">
        <Cpu className="w-32 h-32 text-emerald-500/40" />
      </div>
    ),
    Icon: Sparkles,
  },
  {
    name: "Mobile Banking App",
    description: "Secure mobile banking application with biometric authentication and instant transfers.",
    href: "#",
    cta: "View Project",
    className: "col-span-3 lg:col-span-2",
    background: (
      <div className="absolute inset-0 bg-linear-to-br from-orange-500/20 to-red-500/20 flex items-center justify-center">
        <Smartphone className="w-32 h-32 text-orange-500/40" />
      </div>
    ),
    Icon: Layers,
  },
  {
    name: "Design System",
    description: "Comprehensive component library with 50+ reusable UI components and documentation.",
    href: "#",
    cta: "View Project",
    className: "col-span-3 lg:col-span-1",
    background: (
      <div className="absolute inset-0 bg-linear-to-br from-pink-500/20 to-rose-500/20 flex items-center justify-center">
        <Palette className="w-24 h-24 text-pink-500/40" />
      </div>
    ),
    Icon: Code2,
  },
]

export default function PortfolioPage() {
  return (
    <div className="relative min-h-screen bg-background">
      {/* Animated Grid Background */}
      <AnimatedGridPattern
        className="fixed inset-0 z-0 mask-[radial-gradient(ellipse_at_center,white,transparent)]"
        width={40}
        height={40}
        numSquares={80}
        maxOpacity={0.1}
        duration={3}
      />

      {/* Navigation Dock */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
        <Dock className="bg-background/80 border-border/50">
          <DockIcon>
            <a href="#hero" className="flex items-center justify-center w-full h-full">
              <Globe className="w-5 h-5" />
            </a>
          </DockIcon>
          <DockIcon>
            <a href="#projects" className="flex items-center justify-center w-full h-full">
              <LayoutTemplate className="w-5 h-5" />
            </a>
          </DockIcon>
          <DockIcon>
            <a href="#skills" className="flex items-center justify-center w-full h-full">
              <Code2 className="w-5 h-5" />
            </a>
          </DockIcon>
          <DockIcon>
            <a href="#contact" className="flex items-center justify-center w-full h-full">
              <Mail className="w-5 h-5" />
            </a>
          </DockIcon>
          <DockIcon>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full h-full">
              <GitBranch className="w-5 h-5" />
            </a>
          </DockIcon>
          <DockIcon>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full h-full">
              <Link className="w-5 h-5" />
            </a>
          </DockIcon>
        </Dock>
      </div>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <BlurFade delay={0.1}>
          <div className="text-center max-w-4xl mx-auto">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-sm">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <AnimatedGradientText
                  speed={2}
                  colorFrom="#22c55e"
                  colorTo="#3b82f6"
                >
                  Available for work
                </AnimatedGradientText>
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="block text-foreground">Hello, I&apos;m</span>
              <AnimatedGradientText
                speed={2}
                colorFrom="#ffaa40"
                colorTo="#9c40ff"
                className="font-bold"
              >
                Alex Developer
              </AnimatedGradientText>
            </h1>
            
            <BlurFade delay={0.2}>
              <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Full-stack developer crafting beautiful, performant web experiences with modern technologies.
              </p>
            </BlurFade>
            
            <BlurFade delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" asChild>
                  <a href="#projects">
                    View My Work
                    <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#contact">
                    Get in Touch
                  </a>
                </Button>
              </div>
            </BlurFade>
          </div>
        </BlurFade>
        
        <BlurFade delay={0.4} className="absolute top-6 right-6">
          <AnimatedThemeToggler className="fixed top-6 right-6 z-50 p-2 rounded-full bg-muted hover:bg-muted/80 transition-colors" />
        </BlurFade>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <BlurFade delay={0.1}>
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Projects</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                A selection of projects I&apos;ve worked on, showcasing my expertise in full-stack development.
              </p>
            </div>
          </BlurFade>
          
          <BlurFade delay={0.2}>
            <BentoGrid className="auto-rows-[20rem]">
              {projects.map((project, idx) => (
                <BentoCard
                  key={idx}
                  name={project.name}
                  className={project.className}
                  background={project.background}
                  Icon={project.Icon}
                  description={project.description}
                  href={project.href}
                  cta={project.cta}
                />
              ))}
            </BentoGrid>
          </BlurFade>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <BlurFade delay={0.1}>
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Tech Stack</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Technologies I use to build modern, scalable applications.
              </p>
            </div>
          </BlurFade>
          
          <BlurFade delay={0.2}>
            <div className="flex justify-center">
              <div className="relative">
                <IconCloud icons={skills} />
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <BlurFade delay={0.1}>
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">Let&apos;s Connect</h2>
              <p className="text-muted-foreground text-lg">
                Interested in working together? Let&apos;s discuss your project.
              </p>
            </div>
          </BlurFade>
          
          <BlurFade delay={0.2}>
            <div className="grid sm:grid-cols-2 gap-6">
              <a
                href="mailto:hello@example.com"
                className="group flex items-center gap-4 p-6 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-sm text-muted-foreground">hello@example.com</p>
                </div>
              </a>
              
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-6 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <GitBranch className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">GitBranch</h3>
                  <p className="text-sm text-muted-foreground">@alexdev</p>
                </div>
              </a>
              
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-6 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Link className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Link</h3>
                  <p className="text-sm text-muted-foreground">/in/alexdev</p>
                </div>
              </a>
              
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 p-6 rounded-xl bg-muted hover:bg-muted/80 transition-colors"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <AtSign className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">AtSign (Twitter)</h3>
                  <p className="text-sm text-muted-foreground">@alexdev</p>
                </div>
              </a>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2025 Alex Developer. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <GitBranch className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <Link className="w-5 h-5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <AtSign className="w-5 h-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
