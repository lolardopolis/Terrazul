import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, Music, MapPin, Quote } from "lucide-react";
import Footer from "@/components/Footer";

export default function Comunidad() {
  const testimonials = [
    {
      id: 1,
      name: "María González",
      role: "Barista",
      text: "Terrazul no es solo café, es una experiencia cultural. Los empaques ilustrados son obras de arte que conservo.",
      rating: 5,
    },
    {
      id: 2,
      name: "Carlos Muñoz",
      role: "Diseñador",
      text: "La combinación de café de especialidad con arte local es genial. Cada compra apoya a artistas chilenos.",
      rating: 5,
    },
    {
      id: 3,
      name: "Sofía Ramírez",
      role: "Coffee Lover",
      text: "Descubrí sabores que no conocía. El quiz me ayudó a encontrar mi café perfecto.",
      rating: 5,
    },
  ];

  const events = [
    {
      id: 1,
      title: "Taller de Cata",
      date: "15 Enero 2025",
      location: "Yamba Coffee, Las Condes",
      description: "Aprende a identificar notas de cata y descubre los perfiles de nuestros cafés.",
      type: "Taller",
    },
    {
      id: 2,
      title: "Encuentro con Artistas",
      date: "28 Enero 2025",
      location: "Lazzy Coffee, La Florida",
      description: "Conoce a los ilustradores detrás de nuestros empaques y su proceso creativo.",
      type: "Evento",
    },
    {
      id: 3,
      title: "Música + Café",
      date: "10 Febrero 2025",
      location: "Lyon Cafe, Ñuñoa",
      description: "Tarde de música en vivo con bandas locales mientras disfrutas de café de especialidad.",
      type: "Concierto",
    },
  ];

  const collaborations = [
    {
      id: 1,
      title: "Colaboración con Galerías",
      description: "Exponemos las ilustraciones originales de nuestros empaques en galerías de arte locales.",
      icon: Users,
    },
    {
      id: 2,
      title: "Ferias de Diseño",
      description: "Participamos en ferias de diseño y arte independiente por todo Chile.",
      icon: MapPin,
    },
    {
      id: 3,
      title: "Sesiones de Música",
      description: "Organizamos sesiones acústicas con artistas emergentes en cafeterías aliadas.",
      icon: Music,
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
              <Users className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">Somos comunidad</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold">
              Comunidad <span className="text-gradient">Terrazul</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Un espacio donde el café, el arte y la música se encuentran
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
              Lo que dice nuestra <span className="text-gradient">comunidad</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={testimonial.id}
                  className="p-8 bg-card/50 backdrop-blur hover:shadow-elegant transition-all animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Quote className="w-8 h-8 text-primary mb-4" />
                  <p className="text-foreground/80 mb-6 leading-relaxed">{testimonial.text}</p>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-primary">★</span>
                    ))}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-4">
              Próximos <span className="text-gradient">Eventos</span>
            </h2>
            <p className="text-center text-muted-foreground mb-12 text-lg">
              Únete a nuestros talleres, catas y encuentros culturales
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {events.map((event, index) => (
                <Card
                  key={event.id}
                  className="overflow-hidden hover:shadow-elegant transition-all animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="p-6 space-y-4">
                    <Badge className="bg-primary/10 text-primary border-primary/20">
                      {event.type}
                    </Badge>
                    <h3 className="text-xl font-bold">{event.title}</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <p className="text-sm text-foreground/70">{event.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Collaborations */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
              Colaboraciones y <span className="text-gradient">Proyectos</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {collaborations.map((collab, index) => {
                const Icon = collab.icon;
                return (
                  <Card
                    key={collab.id}
                    className="p-8 text-center hover:shadow-elegant transition-all animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{collab.title}</h3>
                    <p className="text-muted-foreground">{collab.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
