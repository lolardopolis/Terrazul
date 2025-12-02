import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Mail, Instagram, Facebook, Store, Package, TrendingUp, Users } from "lucide-react";
import Footer from "@/components/Footer";

export default function Contacto() {
  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "contacto@cafeterrazul.cl",
      link: "mailto:contacto@cafeterrazul.cl",
    },
    {
      icon: Instagram,
      title: "Instagram",
      content: "@cafeterrazul",
      link: "https://instagram.com/cafeterrazul",
    },
    {
      icon: Facebook,
      title: "Facebook",
      content: "/cafeterrazul",
      link: "https://facebook.com/cafeterrazul",
    },
  ];

  const stores = [
    {
      name: "Yamba Coffee",
      address: "Av Apoquindo 4800, Las Condes",
      city: "Santiago",
      instagram: "@yamba_coffee",
      instagramUrl: "https://instagram.com/yamba_coffee",
    },
    {
      name: "Lazzy Coffee",
      address: "Avenida Vicuña Mackenna Oriente 6510 Local 5",
      city: "Santiago",
      instagram: "@lazzy_coffee",
      instagramUrl: "https://instagram.com/lazzy_coffee",
    },
    {
      name: "Lyon Cafe",
      address: "Irarrázaval 3258, Ñuñoa",
      city: "Santiago",
      instagram: "@cafelyon.cl",
      instagramUrl: "https://instagram.com/cafelyon.cl",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-terrazul-light/10 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="text-gradient">Contáctanos</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Estamos aquí para responder tus preguntas y ayudarte a descubrir el café perfecto
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-[#0a1a4a] mb-4">Solicita Información</h2>
              <p className="text-slate-500">Completa el formulario y nos pondremos en contacto contigo</p>
            </div>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#0a1a4a]">Nombre del Negocio</label>
                  <Input placeholder="Café Ejemplo" className="bg-slate-50 border-slate-200" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#0a1a4a]">Persona de Contacto</label>
                  <Input placeholder="Juan Pérez" className="bg-slate-50 border-slate-200" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#0a1a4a]">Email</label>
                  <Input placeholder="contacto@ejemplo.com" type="email" className="bg-slate-50 border-slate-200" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#0a1a4a]">Teléfono</label>
                  <Input placeholder="+56 9 1234 5678" className="bg-slate-50 border-slate-200" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#0a1a4a]">Ciudad</label>
                <Input placeholder="Santiago" className="bg-slate-50 border-slate-200" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[#0a1a4a]">Mensaje</label>
                <Textarea
                  placeholder="Cuéntanos sobre tu cafetería y qué volumen aproximado necesitas..."
                  className="bg-slate-50 border-slate-200 min-h-[120px]"
                />
              </div>

              <Button className="w-full bg-[#0a1a4a] hover:bg-[#1539c0] text-white h-12 text-lg rounded-lg">
                Enviar Solicitud
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a1a4a] mb-4">¿Por qué elegir Terrazul?</h2>
            <p className="text-slate-500">Más que un proveedor, somos tu socio en ofrecer una experiencia única</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Store,
                title: "El Packaging Vende",
                desc: "Nuestros empaques artísticos llaman la atención y se venden solos. Los clientes eligen Terrazul por su diseño único."
              },
              {
                icon: Package,
                title: "Café de Calidad",
                desc: "Café de especialidad tostado fresco, con trazabilidad completa y consistencia garantizada en cada lote."
              },
              {
                icon: TrendingUp,
                title: "Márgenes Competitivos",
                desc: "Precios mayoristas que te permiten mantener buenos márgenes mientras ofreces un producto premium."
              },
              {
                icon: Users,
                title: "Soporte Constante",
                desc: "Material de marketing, capacitación sobre los cafés y soporte directo para ayudarte a vender mejor."
              }
            ].map((feature, index) => (
              <Card key={index} className="p-6 border-slate-100 shadow-lg hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 rounded-full bg-[#eef2ff] flex items-center justify-center mb-6">
                  <feature.icon className="w-6 h-6 text-[#1a47ea]" />
                </div>
                <h3 className="text-lg font-bold text-[#0a1a4a] mb-3">{feature.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Store Locations */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-terrazul-light/10 border border-terrazul-light/20">
                <MapPin className="w-4 h-4 text-terrazul-light" />
                <span className="text-sm text-terrazul-light">Puntos de Venta</span>
              </div>
              <h2 className="text-3xl font-bold">Encuéntranos en estas Cafeterías</h2>
              <p className="text-muted-foreground">
                Cafeterías socias que revenden nuestro café
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {stores.map((store, index) => (
                <Card
                  key={index}
                  className="p-6 bg-card/50 backdrop-blur border-border/50 hover:border-terrazul-light/50 transition-all duration-300 hover-lift animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="space-y-3">
                    <MapPin className="w-6 h-6 text-terrazul-light" />
                    <h3 className="text-lg font-bold">{store.name}</h3>
                    <p className="text-sm text-muted-foreground">{store.address}</p>
                    <p className="text-sm text-primary">{store.city}</p>
                    <a
                      href={store.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                      {store.instagram}
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Info */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-accent/5 border-border/50">
              <div className="space-y-6 text-center">
                <h2 className="text-2xl font-bold">Envíos a Todo Chile</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Realizamos envíos a todo el país. Los pedidos se procesan en 24-48 horas
                  y el tiempo de entrega depende de tu ubicación. Envío gratis en compras
                  sobre $30.000.
                </p>
                <Button size="lg" className="mt-4">
                  Ver Tienda Online
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Social CTA */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold">Síguenos en Redes Sociales</h2>
            <p className="text-muted-foreground">
              Contenido sobre café, arte, y la comunidad Terrazul
            </p>
            <div className="flex justify-center gap-4 pt-4">
              <Button
                variant="outline"
                size="lg"
                className="border-primary/30"
                asChild
              >
                <a
                  href="https://instagram.com/cafeterrazul"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="w-5 h-5 mr-2" />
                  Instagram
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary/30"
                asChild
              >
                <a
                  href="https://facebook.com/cafeterrazul"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Facebook className="w-5 h-5 mr-2" />
                  Facebook
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
