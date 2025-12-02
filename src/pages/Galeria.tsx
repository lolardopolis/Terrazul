import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Palette } from "lucide-react";
import Footer from "@/components/Footer";
import coffeeGuatemala from "@/assets/coffee-guatemala.webp";
import coffeeColombia from "@/assets/coffee-colombia.webp";
import coffeeColombiaAlt from "@/assets/coffee-colombia-alt.webp";
import coffeeBrazil from "@/assets/coffee-brazil.webp";
import coffeeBolivia from "@/assets/coffee-bolivia.webp";
import packTrio from "@/assets/pack-trio.webp";
import packUFO from "@/assets/pack-ufo.webp";

export default function Galeria() {
  const artworks = [
    {
      id: 1,
      image: coffeeGuatemala,
      title: "Huehuetenango",
      artist: "Artista por identificar",
      style: "Ilustración",
      coffee: "Guatemala",
    },
    {
      id: 2,
      image: coffeeColombia,
      title: "Huila",
      artist: "Artista por identificar",
      style: "Ilustración",
      coffee: "Colombia",
    },
    {
      id: 3,
      image: coffeeBrazil,
      title: "Minas Gerais",
      artist: "Artista por identificar",
      style: "Ilustración",
      coffee: "Brasil",
    },
    {
      id: 4,
      image: coffeeBolivia,
      title: "Kantutani",
      artist: "Artista por identificar",
      style: "Ilustración",
      coffee: "Bolivia",
    },
    {
      id: 5,
      image: coffeeColombiaAlt,
      title: "Colombia Especial",
      artist: "Artista por identificar",
      style: "Ilustración",
      coffee: "Colombia",
    },
    {
      id: 6,
      image: packTrio,
      title: "Pack Trio",
      artist: "Colección Terrazul",
      style: "Fotografía de Producto",
      coffee: "Multi-origen",
    },
    {
      id: 7,
      image: packUFO,
      title: "Edición UFO",
      artist: "Colección Terrazul",
      style: "Fotografía de Producto",
      coffee: "Edición Especial",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Palette className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Arte + Café</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold">
              Galería de <span className="text-gradient">Ilustraciones</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Cada empaque es una obra de arte única creada por talentosos artistas nacionales
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {artworks.map((artwork, index) => (
              <Card
                key={artwork.id}
                className="group overflow-hidden bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={artwork.image}
                    alt={artwork.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                      <Badge className="bg-primary/90 text-primary-foreground">
                        {artwork.style}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-bold">{artwork.title}</h3>
                  <p className="text-sm text-muted-foreground">{artwork.artist}</p>
                  <p className="text-sm text-primary">{artwork.coffee}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artists CTA */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-display font-bold">
              Conoce a Nuestros <span className="text-gradient">Artistas</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Cada ilustración cuenta una historia. Descubre a los artistas que dan vida a nuestros empaques.
            </p>
            <a href="/artistas">
              <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:shadow-elegant transition-all duration-300 font-semibold">
                Ver Artistas Destacados
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
