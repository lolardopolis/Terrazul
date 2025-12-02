import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import { Sparkles, Coffee, Droplet, Heart, Wind, ArrowRight } from "lucide-react";
import Footer from "@/components/Footer";
import coffeeGuatemala from "@/assets/coffee-guatemala.webp";
import coffeeColombia from "@/assets/coffee-colombia.webp";
import coffeeBrazil from "@/assets/coffee-brazil.webp";
import coffeeBolivia from "@/assets/coffee-bolivia.webp";

export default function ResultadoCurado() {
  const [searchParams] = useSearchParams();
  const { addToCart } = useCart();
  const coffeeId = searchParams.get("coffee") || "huehuetenango";

  const coffeeDatabase = {
    huehuetenango: {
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
      description: "Un café brillante de las alturas de Guatemala, con notas frutales y florales que recuerdan a un jardín en la montaña.",
      brewing: "Ideal para métodos de filtrado como V60 o Chemex que resaltan su claridad y acidez brillante.",
    },
    huila: {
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
      description: "De las tierras volcánicas de Huila, un café dulce y balanceado con toques de frutos de hueso.",
      brewing: "Versátil, funciona perfecto en espresso, filtrado o prensa francesa.",
    },
    "minas-gerais": {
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
      description: "Un café clásico brasileño con cuerpo generoso y dulzor pronunciado, perfecto para espresso.",
      brewing: "Excelente para espresso y moka, donde su cuerpo y dulzor brillan.",
    },
    kantutani: {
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
      description: "Un café único de Bolivia con complejidad aromática y notas especiadas inolvidables.",
      brewing: "Perfecto para pour over y métodos que destaquen su complejidad aromática.",
    },
  };

  const recommendedCoffee = coffeeDatabase[coffeeId as keyof typeof coffeeDatabase] || coffeeDatabase.huehuetenango;

  // Sugerencias secundarias
  const otherCoffees = Object.values(coffeeDatabase).filter(
    (coffee) => coffee.id !== recommendedCoffee.id
  ).slice(0, 2);

  const renderLevel = (level: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full ${i < level ? "bg-primary" : "bg-muted"}`}
          />
        ))}
      </div>
    );
  };

  const handleAddToCart = () => {
    addToCart(recommendedCoffee);
    toast.success(`${recommendedCoffee.name} agregado al carrito`);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Tu café perfecto</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold">
              Recomendado <span className="text-gradient">para ti</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Basado en tus preferencias, creemos que este café te encantará
            </p>
          </div>
        </div>
      </section>

      {/* Recommended Coffee */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Card className="max-w-5xl mx-auto overflow-hidden shadow-elegant">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative aspect-[3/4] md:aspect-auto">
                <img
                  src={recommendedCoffee.image}
                  alt={recommendedCoffee.name}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                  {recommendedCoffee.roast}
                </Badge>
              </div>

              {/* Details */}
              <div className="p-8 md:p-12 space-y-6">
                <div>
                  <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">
                    {recommendedCoffee.name}
                  </h2>
                  <p className="text-lg text-muted-foreground">{recommendedCoffee.origin}</p>
                </div>

                <p className="text-foreground/80 leading-relaxed">
                  {recommendedCoffee.description}
                </p>

                {/* Notas */}
                <div>
                  <p className="text-sm font-semibold mb-3">Notas de Cata</p>
                  <div className="flex flex-wrap gap-2">
                    {recommendedCoffee.notes.map((note) => (
                      <Badge key={note} variant="secondary" className="bg-primary/10 text-primary">
                        {note}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Perfil */}
                <div className="space-y-3 pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Droplet className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Acidez</span>
                    </div>
                    {renderLevel(recommendedCoffee.acidity)}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Dulzor</span>
                    </div>
                    {renderLevel(recommendedCoffee.sweetness)}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wind className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Cuerpo</span>
                    </div>
                    {renderLevel(recommendedCoffee.body)}
                  </div>
                </div>

                {/* Preparación */}
                <div className="pt-4 border-t border-border">
                  <p className="text-sm font-semibold mb-2">Cómo prepararlo</p>
                  <p className="text-sm text-muted-foreground">{recommendedCoffee.brewing}</p>
                </div>

                {/* Price & CTA */}
                <div className="pt-6 space-y-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold">${recommendedCoffee.price.toLocaleString('es-CL')}</span>
                    <span className="text-sm text-muted-foreground">/ 250g</span>
                  </div>
                  <Button className="w-full" size="lg" onClick={handleAddToCart}>
                    Agregar al Carrito
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Other Suggestions */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-12">
              También te podrían gustar
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {otherCoffees.map((coffee) => (
                <Card key={coffee.id} className="overflow-hidden hover:shadow-elegant transition-all">
                  <div className="aspect-[3/2]">
                    <img src={coffee.image} alt={coffee.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6 space-y-4">
                    <div>
                      <h4 className="text-xl font-bold">{coffee.name}</h4>
                      <p className="text-muted-foreground">{coffee.origin}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {coffee.notes.slice(0, 3).map((note) => (
                        <Badge key={note} variant="secondary" className="text-xs">
                          {note}
                        </Badge>
                      ))}
                    </div>
                    <Link to="/cafes">
                      <Button variant="outline" className="w-full">
                        Ver Detalles
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link to="/cafes">
                <Button size="lg" variant="outline" className="group">
                  Ver Todas las Variedades
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
