import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import packTrio from "@/assets/pack-trio.webp";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-background">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/30 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/30 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Café que une arte y exploración</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
              Donde el café
              <span className="block text-gradient">se encuentra con el arte</span>
            </h1>

            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              Cada taza es un viaje. Cada empaque, una obra de arte.
              Descubre cafés de especialidad ilustrados por artistas nacionales.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/colecciones">
                <Button size="lg" className="text-xl px-10 py-7 h-auto shadow-elegant hover:shadow-glow transition-all duration-300 w-full sm:w-auto">
                  Explorar Cafés
                  <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Product Image */}
          <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl" />
            <img
              src={packTrio}
              alt="Terrazul Coffee Packages"
              className="relative w-full h-auto hover-lift"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
};
