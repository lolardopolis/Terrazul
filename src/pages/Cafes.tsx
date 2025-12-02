import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Coffee, Droplet, Heart, Wind } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import Footer from "@/components/Footer";
import coffeeGuatemala from "@/assets/coffee-guatemala.webp";
import coffeeColombia from "@/assets/coffee-colombia.webp";
import coffeeBrazil from "@/assets/coffee-brazil.webp";
import coffeeBolivia from "@/assets/coffee-bolivia.webp";

export default function Cafes() {
  const { addToCart } = useCart();

  const coffees = [
    {
      id: 1,
      name: "Huehuetenango",
      origin: "Guatemala",
      variety: "Bourbon, Caturra, Sarchimor",
      process: "Lavado",
      notes: ["Manzana roja", "Chocolate", "Manzanilla"],
      image: coffeeGuatemala,
      roast: "Medio",
      acidity: 8,
      sweetness: 7,
      body: 6,
      bitterness: 4,
      price: 12990,
      artist: "Artista no identificado",
      story: "Un café brillante de las alturas de Guatemala, con notas frutales y florales que recuerdan a un jardín en la montaña.",
    },
    {
      id: 2,
      name: "Huila",
      origin: "Colombia",
      variety: "Bourbon Rosado",
      process: "Lavado",
      notes: ["Damasco", "Té negro", "Caramelo"],
      image: coffeeColombia,
      roast: "Medio",
      acidity: 7,
      sweetness: 8,
      body: 7,
      bitterness: 3,
      price: 13990,
      artist: "Artista no identificado",
      story: "De las tierras volcánicas de Huila, un café dulce y balanceado con toques de frutos de hueso.",
    },
    {
      id: 3,
      name: "Minas Gerais",
      origin: "Brasil",
      variety: "Mundo Novo, Bourbon Amarillo",
      process: "Natural",
      notes: ["Avellana", "Miel", "Cacao"],
      image: coffeeBrazil,
      roast: "Medio-Oscuro",
      acidity: 5,
      sweetness: 9,
      body: 8,
      bitterness: 5,
      price: 11990,
      artist: "Artista no identificado",
      story: "Un café clásico brasileño con cuerpo generoso y dulzor pronunciado, perfecto para espresso.",
    },
    {
      id: 4,
      name: "Kantutani",
      origin: "Bolivia",
      variety: "Bourbon Amarillo",
      process: "Lavado",
      notes: ["Caramelo", "Jazmín", "Jengibre", "Arándano"],
      image: coffeeBolivia,
      roast: "Medio-Claro",
      acidity: 7,
      sweetness: 8,
      body: 6,
      bitterness: 3,
      price: 14990,
      artist: "Artista no identificado",
      story: "Un café único de Bolivia con complejidad aromática y notas especiadas inolvidables.",
    },
  ];

  const handleAddToCart = (coffee: typeof coffees[0]) => {
    addToCart(coffee);
    toast.success(`${coffee.name} agregado al carrito`);
  };

  const renderLevel = (level: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full ${
              i < level ? "bg-primary" : "bg-muted"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-terrazul-deep/50 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold">
              Nuestros <span className="text-gradient">Cafés</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Arte y sabor en cada empaque. Explora nuestra selección de cafés de especialidad.
            </p>
          </div>
        </div>
      </section>

      {/* Coffee Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {coffees.map((coffee, index) => (
              <Card
                key={coffee.id}
                className="group overflow-hidden bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className="relative overflow-hidden aspect-[3/4]">
                  <img
                    src={coffee.image}
                    alt={coffee.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary/90 text-primary-foreground">
                      {coffee.roast}
                    </Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{coffee.name}</h3>
                    <p className="text-muted-foreground">{coffee.origin}</p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Variedad</p>
                      <p className="text-sm">{coffee.variety}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Proceso</p>
                      <p className="text-sm">{coffee.process}</p>
                    </div>
                  </div>

                  {/* Tasting Notes */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Notas de Cata</p>
                    <div className="flex flex-wrap gap-2">
                      {coffee.notes.map((note) => (
                        <Badge key={note} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                          {note}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Flavor Profile */}
                  <div className="space-y-3 pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Droplet className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Acidez</span>
                      </div>
                      {renderLevel(coffee.acidity)}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Dulzor</span>
                      </div>
                      {renderLevel(coffee.sweetness)}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Wind className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Cuerpo</span>
                      </div>
                      {renderLevel(coffee.body)}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Coffee className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">Amargor</span>
                      </div>
                      {renderLevel(coffee.bitterness)}
                    </div>
                  </div>

                  {/* Story */}
                  <p className="text-sm text-muted-foreground italic">
                    {coffee.story}
                  </p>

                  {/* Price and Add to Cart */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="text-2xl font-bold">${coffee.price.toLocaleString('es-CL')}</p>
                      <p className="text-xs text-muted-foreground">250g</p>
                    </div>
                    <Button 
                      className="flex-1 ml-4" 
                      size="lg"
                      onClick={() => handleAddToCart(coffee)}
                    >
                      Agregar al Carrito
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education CTA */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold">¿Primera vez con café de especialidad?</h2>
            <p className="text-muted-foreground">
              Aprende a elegir tu café perfecto y descubre cómo prepararlo
            </p>
            <Button variant="outline" size="lg" className="border-primary/30">
              Guía para Principiantes
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
