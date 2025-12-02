import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Coffee, Palette, Sparkles, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import coffeeGuatemala from "@/assets/coffee-guatemala.webp";
import coffeeColombia from "@/assets/coffee-colombia.webp";
import coffeeBrazil from "@/assets/coffee-brazil.webp";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
              Elige tu <span className="text-gradient">Experiencia</span>
            </h2>
            <p className="text-center text-muted-foreground mb-12 text-lg">
              Tres caminos para descubrir tu café perfecto
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <Link to="/quiz">
                <Card className="p-8 text-center bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover-lift animate-fade-in cursor-pointer h-full">
                  <Coffee className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Encuentra tu Sensación</h3>
                  <p className="text-muted-foreground mb-4">
                    Responde 3 preguntas y te recomendaremos el café ideal para ti
                  </p>
                  <Button variant="outline" className="mt-4">Comenzar Quiz</Button>
                </Card>
              </Link>

              <Link to="/artistas">
                <Card className="p-8 text-center bg-card/50 backdrop-blur border-border/50 hover:border-secondary/50 transition-all duration-300 hover-lift animate-fade-in cursor-pointer h-full" style={{ animationDelay: "0.1s" }}>
                  <Palette className="w-12 h-12 text-secondary mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Galería de Arte</h3>
                  <p className="text-muted-foreground mb-4">
                    Ilustraciones únicas de artistas chilenos en cada empaque
                  </p>
                  <Button variant="outline" className="mt-4">Ver Galería</Button>
                </Card>
              </Link>

              <Link to="/colecciones">
                <Card className="p-8 text-center bg-card/50 backdrop-blur border-border/50 hover:border-accent/50 transition-all duration-300 hover-lift animate-fade-in cursor-pointer h-full" style={{ animationDelay: "0.2s" }}>
                  <Sparkles className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">Explorar Variedades</h3>
                  <p className="text-muted-foreground mb-4">
                    Descubre todos nuestros orígenes y perfiles de sabor
                  </p>
                  <Button variant="outline" className="mt-4">Ver Cafés</Button>
                </Card>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Coffees */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold">
                Cafés <span className="text-gradient">Destacados</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Explora nuestras variedades más populares
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Huehuetenango", origin: "Guatemala", image: coffeeGuatemala },
                { name: "Huila", origin: "Colombia", image: coffeeColombia },
                { name: "Minas Gerais", origin: "Brasil", image: coffeeBrazil },
              ].map((coffee, index) => (
                <Card
                  key={index}
                  className="group overflow-hidden bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover-lift animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative overflow-hidden aspect-[3/4]">
                    <img
                      src={coffee.image}
                      alt={coffee.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl font-bold">{coffee.name}</h3>
                      <p className="text-muted-foreground">{coffee.origin}</p>
                    </div>
                    <Button className="w-full" variant="outline">
                      Ver Detalles
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Link to="/colecciones">
                <Button size="lg" className="group shadow-elegant hover:shadow-glow">
                  Explorar Cafés
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Story Preview */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-cosmic-purple/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold">
              El Planeta <span className="text-gradient">Terrazul</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              En algún lugar del universo existe un planeta donde el café crece bajo cielos
              azules infinitos. Un lugar donde arte y sabor se encuentran en cada taza. Este
              planeta se llama Terrazul, y su exploración comienza aquí.
            </p>
            <Link to="/origen">
              <Button size="lg" className="shadow-elegant hover:shadow-glow transition-all duration-300">
                Descubre Nuestra Historia
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
