import { Button } from "@/components/ui/button";
import { Mail, MapPin, Linkedin, ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(222_47%_12%)_0%,hsl(222_47%_5%)_70%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl bg-accent/5" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl bg-accent/5" />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(222_30%_18%/0.3)_1px,transparent_1px),linear-gradient(90deg,hsl(222_30%_18%/0.3)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />

      <div className="relative z-10 section-container text-center">
        {/* Status Badge */}
        <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400"></span>
          </span>
          <span className="text-sm text-muted-foreground">Open to opportunities</span>
        </div>

        {/* Main Content */}
        <h1 className="animate-fade-up animation-delay-100 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
          <span className="text-foreground">Sharn</span>{" "}
          <span className="gradient-text">Simon</span>
        </h1>

        <p className="animate-fade-up animation-delay-200 text-xl md:text-2xl text-muted-foreground mb-4 font-light">
          Cloud and DevOps Engineer
        </p>

        <p className="animate-fade-up animation-delay-300 text-base text-muted-foreground/80 max-w-2xl mx-auto mb-8">
          Building secure, resilient, and high-performance cloud infrastructure
        </p>

        {/* Location & Contact */}
        <div className="animate-fade-up animation-delay-400 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground mb-10">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Leicester, UK</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary" />
            <a href="mailto:sharnjackson2002@gmail.com" className="hover:text-primary transition-colors">
              sharnjackson2002@gmail.com
            </a>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="animate-fade-up animation-delay-500 flex flex-wrap items-center justify-center gap-4">
          <Button variant="hero" size="lg" asChild>
            <a href="#contact">
              <Mail className="w-5 h-5" />
              Get In Touch
            </a>
          </Button>
          <Button variant="heroOutline" size="lg" asChild>
            <a href="https://linkedin.com/in/sharn-simon" target="_blank" rel="noopener noreferrer">
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
          <ChevronDown className="w-8 h-8" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
