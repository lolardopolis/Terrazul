import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { GraduationCap, Coffee, Thermometer, Droplet, Clock } from "lucide-react";
import Footer from "@/components/Footer";

export default function Guia() {
    const guides = [
        {
            icon: Coffee,
            title: "¿Qué es el Café de Especialidad?",
            description:
                "El café de especialidad es café de la más alta calidad, con una puntuación superior a 80 puntos (sobre 100) según la Specialty Coffee Association. Se cultiva en condiciones óptimas, se procesa con cuidado y se tuesta para resaltar sus características únicas.",
        },
        {
            icon: Droplet,
            title: "Entendiendo los Sabores",
            description:
                "Los sabores del café provienen de múltiples factores: origen, variedad, altura de cultivo, proceso, tueste. La acidez no es algo malo - es lo que da vida y brillo al café. El dulzor equilibra la acidez, el cuerpo es la sensación en boca, y el amargor debe estar balanceado.",
        },
        {
            icon: Thermometer,
            title: "Métodos de Preparación",
            description:
                "Cada método extrae el café de manera diferente. El espresso es concentrado e intenso. El filtrado (V60, Chemex) resalta la claridad y las notas delicadas. La prensa francesa da más cuerpo. El cold brew es suave y dulce. Experimenta y encuentra tu favorito.",
        },
        {
            icon: Clock,
            title: "Frescura y Almacenamiento",
            description:
                "El café es mejor consumido dentro de 2-4 semanas después de tostado. Almacénalo en un lugar fresco, seco y oscuro, en un recipiente hermético. Evita el refrigerador ya que la humedad afecta el sabor. Muele justo antes de preparar para máxima frescura.",
        },
    ];

    const faqs = [
        {
            question: "¿Por qué algunos cafés saben más ácidos?",
            answer:
                "La acidez en el café es una característica deseable que aporta brillo y vivacidad. Los cafés cultivados en altitudes más elevadas tienden a ser más ácidos. No confundas acidez con amargor - son conceptos diferentes. Una buena acidez es como la de una fruta fresca.",
        },
        {
            question: "¿Qué tueste debo elegir?",
            answer:
                "Los tuestes claros resaltan el origen y las características únicas del café. Los tuestes medios equilibran origen y dulzor. Los tuestes oscuros tienen más cuerpo y notas tostadas. Si te gusta explorar sabores únicos, prueba tuestes más claros. Si prefieres algo más tradicional, prueba tuestes medios a oscuros.",
        },
        {
            question: "¿Cómo preparar un buen filtrado?",
            answer:
                "Usa agua a 92-96°C, proporción 1:15 (ej: 20g café / 300ml agua), muele medio-fino. Pre-humedece el filtro. Vierte el agua en círculos suaves, comenzando desde el centro. El tiempo total debe ser 2:30-3:30 minutos. Lo más importante: experimenta hasta encontrar tu punto.",
        },
        {
            question: "¿Cómo elegir mi café perfecto?",
            answer:
                "Si te gusta lo frutal y brillante: cafés africanos o centroamericanos con tueste claro. Si prefieres dulzor y cuerpo: cafés sudamericanos con tueste medio. Si buscas intensidad: cafés brasileños o indonesios con tueste oscuro. Pero la mejor forma de aprender es probando diferentes orígenes y procesos.",
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            <Navigation />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-accent/10 to-background" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
                            <GraduationCap className="w-4 h-4 text-accent" />
                            <span className="text-sm text-accent">Educación Cafetera</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold">
                            Guía <span className="text-gradient">Cafetera</span>
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            Guías simples para entender y disfrutar mejor tu café de especialidad
                        </p>
                    </div>
                </div>
            </section>

            {/* Guides Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {guides.map((guide, index) => (
                            <Card
                                key={index}
                                className="p-8 bg-card/50 backdrop-blur border-border/50 hover:border-accent/50 transition-all duration-300 hover-lift animate-fade-in"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                                            <guide.icon className="w-6 h-6 text-accent" />
                                        </div>
                                    </div>
                                    <div className="space-y-3">
                                        <h3 className="text-xl font-bold">{guide.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed">
                                            {guide.description}
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-card/30">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto space-y-8">
                        <div className="text-center space-y-4">
                            <h2 className="text-3xl font-bold">Preguntas Frecuentes</h2>
                            <p className="text-muted-foreground">
                                Las respuestas a las dudas más comunes sobre café de especialidad
                            </p>
                        </div>

                        <Accordion type="single" collapsible className="space-y-4">
                            {faqs.map((faq, index) => (
                                <AccordionItem
                                    key={index}
                                    value={`item-${index}`}
                                    className="border border-border/50 rounded-lg px-6 bg-card/50 backdrop-blur"
                                >
                                    <AccordionTrigger className="text-left hover:no-underline">
                                        <span className="font-semibold">{faq.question}</span>
                                    </AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                                        {faq.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                </div>
            </section>

            {/* Resources Section */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto text-center space-y-6">
                        <Coffee className="w-12 h-12 text-primary mx-auto" />
                        <h2 className="text-3xl font-bold">Sigue Aprendiendo</h2>
                        <p className="text-muted-foreground">
                            El mundo del café de especialidad es fascinante. Cada taza es una oportunidad
                            para descubrir nuevos sabores y perfeccionar tu técnica.
                        </p>
                        <p className="text-sm text-muted-foreground italic">
                            ¿Tienes más preguntas? Contáctanos o síguenos en redes sociales para más contenido educativo.
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
