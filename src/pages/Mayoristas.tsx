import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Store, Package, TrendingUp, Users } from "lucide-react";
import Footer from "@/components/Footer";
import packUfo from "@/assets/pack-ufo.webp";

export default function Mayoristas() {
  const benefits = [
    {
      icon: Store,
      title: "El Packaging Vende",
      description:
        "Nuestros empaques artísticos llaman la atención y se venden solos. Los clientes eligen Terrazul por su diseño único.",
    },
    {
      icon: Package,
      title: "Café de Calidad",
      description:
        "Café de especialidad tostado fresco, con trazabilidad completa y consistencia garantizada en cada lote.",
    },
    {
      icon: TrendingUp,
      title: "Márgenes Competitivos",
      description:
        "Precios mayoristas que te permiten mantener buenos márgenes mientras ofreces un producto premium.",
    },
    {
      icon: Users,
      title: "Soporte Constante",
      description:
        "Material de marketing, capacitación sobre los cafés y soporte directo para ayudarte a vender mejor.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-5xl md:text-6xl font-bold">
                Café para tu <span className="text-gradient">Cafetería</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Ofrece a tus clientes café de especialidad con empaques que destacan.
                Únete a las cafeterías que confían en Terrazul.
              </p>
            </div>
            <div className="relative animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-glow" />
              <img
                src={packUfo}
                alt="Terrazul Package"
                className="relative w-full h-auto hover-lift"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">¿Por qué elegir Terrazul?</h2>
              <p className="text-muted-foreground">
                Más que un proveedor, somos tu socio en ofrecer una experiencia única
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <Card
                  key={index}
                  className="p-6 bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover-lift animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center cosmic-glow">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Current Partners */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold">Nuestros Socios</h2>
            <p className="text-muted-foreground">
              Cafeterías en Santiago y otras ciudades ya confían en Terrazul para
              ofrecer café de especialidad a sus clientes. El packaging artístico
              genera conversación y aumenta las ventas.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 bg-card/80 backdrop-blur border-border/50">
              <div className="space-y-8">
                <div className="text-center space-y-4">
                  <h2 className="text-3xl font-bold">Solicita Información</h2>
                  <p className="text-muted-foreground">
                    Completa el formulario y nos pondremos en contacto contigo
                  </p>
                </div>

                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Nombre del Negocio</Label>
                      <Input
                        id="name"
                        placeholder="Café Ejemplo"
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact">Persona de Contacto</Label>
                      <Input
                        id="contact"
                        placeholder="Juan Pérez"
                        className="bg-background/50"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="contacto@ejemplo.com"
                        className="bg-background/50"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Teléfono</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+56 9 1234 5678"
                        className="bg-background/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Ciudad</Label>
                    <Input
                      id="location"
                      placeholder="Santiago"
                      className="bg-background/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Mensaje</Label>
                    <Textarea
                      id="message"
                      placeholder="Cuéntanos sobre tu cafetería y qué volumen aproximado necesitas..."
                      rows={5}
                      className="bg-background/50 resize-none"
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    Enviar Solicitud
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
