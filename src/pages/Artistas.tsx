import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, ExternalLink, Palette } from "lucide-react";
import Footer from "@/components/Footer";
import artist1 from "@/assets/artist-1.jpg";
import artist2 from "@/assets/artist-2.jpg";
import artist3 from "@/assets/artist-3.jpg";
import artist4 from "@/assets/artist-4.jpg";

export default function Artistas() {
  const artists = [
    {
      name: "Artista 1",
      style: "Ilustración Sci-Fi",
      description:
        "Especializado en crear mundos futuristas con una paleta de colores vibrantes. Su trabajo explora la intersección entre lo cósmico y lo terrenal.",
      instagram: "@artista1",
      coffeeDesigned: "Huehuetenango, Guatemala",
      image: artist1,
    },
    {
      name: "Artista 2",
      style: "Arte Espacial",
      description:
        "Su trabajo captura la sensación de exploración y aventura. Cada ilustración cuenta una historia sobre viajes interestelares y descubrimientos.",
      instagram: "@artista2",
      coffeeDesigned: "Huila, Colombia",
      image: artist2,
    },
    {
      name: "Artista 3",
      style: "Ilustración Contemporánea",
      description:
        "Combina elementos surrealistas con referencias de la cultura pop. Su estilo único aporta frescura y dinamismo a cada diseño.",
      instagram: "@artista3",
      coffeeDesigned: "Minas Gerais, Brasil",
      image: artist3,
    },
    {
      name: "Artista 4",
      style: "Arte Narrativo",
      description:
        "Crea escenas que invitan a imaginar historias completas. Su uso del color y la composición genera atmósferas únicas y memorables.",
      instagram: "@artista4",
      coffeeDesigned: "Kantutani, Bolivia",
      image: artist4,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cosmic-purple/20 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cosmic-purple/10 border border-cosmic-purple/20">
              <Palette className="w-4 h-4 text-cosmic-purple" />
              <span className="text-sm text-cosmic-purple">Colaboración Artística</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold">
              Los <span className="text-gradient">Artistas</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Cada empaque es una obra de arte. Conoce a los creadores detrás de nuestras ilustraciones.
            </p>
          </div>
        </div>
      </section>

      {/* About Artists Section */}
      <section className="py-12 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h2 className="text-2xl font-bold">Arte Colaborativo</h2>
            <p className="text-muted-foreground leading-relaxed">
              En Terrazul creemos que el café es más que una bebida: es una experiencia sensorial completa.
              Por eso colaboramos con artistas emergentes de Chile para crear empaques únicos que cuentan historias
              visuales inspiradas en exploración, ciencia ficción y cultura alternativa.
            </p>
          </div>
        </div>
      </section>

      {/* Artists Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {artists.map((artist, index) => (
              <Card
                key={index}
                className="group overflow-hidden bg-card/50 backdrop-blur border-border/50 hover:border-cosmic-purple/50 transition-all duration-300 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-8 space-y-6">
                  {/* Artist Image Placeholder */}
                  <div className="aspect-square bg-muted rounded-lg mb-6 flex items-center justify-center overflow-hidden relative group-hover:shadow-lg transition-all">
                    {artist.image ? (
                      <img src={artist.image} alt={artist.name} className="w-full h-full object-cover object-top" />
                    ) : (
                      <Palette className="w-12 h-12 text-muted-foreground/30" />
                    )}
                  </div>

                  {/* Artist Header */}
                  <div className="space-y-2 text-center">
                    <h3 className="text-2xl font-bold mb-1">{artist.name}</h3>
                    <p className="text-sm text-cosmic-purple font-medium">{artist.instagram}</p>
                    <p className="text-xs text-muted-foreground">{artist.style}</p>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {artist.description}
                  </p>

                  {/* Coffee Designed */}
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">Diseñó el empaque de:</p>
                    <p className="font-semibold text-primary">{artist.coffeeDesigned}</p>
                  </div>

                  {/* Social Link */}
                  <Button
                    variant="outline"
                    className="w-full border-cosmic-purple/30 hover:bg-cosmic-purple/10"
                    asChild
                  >
                    <a
                      href={`https://instagram.com/${artist.instagram.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <span>Ver Portfolio</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Artists */}
      <section className="py-20 bg-gradient-to-br from-cosmic-purple/10 to-primary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Palette className="w-12 h-12 text-cosmic-purple mx-auto" />
            <h2 className="text-3xl font-bold">¿Eres Artista?</h2>
            <p className="text-lg text-muted-foreground">
              Siempre estamos buscando nuevos talentos para colaborar. Si tu estilo encaja
              con nuestra visión cósmica y artística, nos encantaría conocer tu trabajo.
            </p>
            <Button size="lg" className="mt-4">
              Colabora con Nosotros
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
