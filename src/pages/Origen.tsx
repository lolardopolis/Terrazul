import { Navigation } from "@/components/Navigation";
import { Rocket, Heart, Users, Sparkles } from "lucide-react";
import Footer from "@/components/Footer";

export default function Origen() {
    const milestones = [
        {
            icon: Heart,
            title: "El Origen en Perú",
            description:
                "Todo comenzó en las montañas de Perú, donde los recolectores veían el cielo azul al amanecer. De ahí nace el nombre Terrazul: tierra bajo el cielo azul.",
            year: "Origen",
        },
        {
            icon: Users,
            title: "El Sueño del Padre",
            description:
                "El padre de uno de nuestros socios quiso emprender con café de calidad. Aunque el proyecto se pausó, la semilla ya estaba plantada.",
            year: "2000s",
        },
        {
            icon: Rocket,
            title: "Renacimiento 2021",
            description:
                "Tres socios jóvenes decidieron revivir Terrazul con una visión diferente: combinar café de especialidad con arte contemporáneo.",
            year: "2021",
        },
        {
            icon: Sparkles,
            title: "El Planeta Terrazul",
            description:
                "Creamos una narrativa ficcional: un planeta donde el café y el arte coexisten. Cada empaque es ilustrado por un artista nacional diferente.",
            year: "Hoy",
        },
    ];

    return (
        <div className="min-h-screen bg-background">
            <Navigation />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-terrazul-deep/50 to-background" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
                        <h1 className="text-5xl md:text-7xl font-bold">
                            Nuestro <span className="text-gradient">Origen</span>
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            Un viaje desde las montañas de Perú hasta crear un ecosistema cultural
                        </p>
                    </div>
                </div>
            </section>

            {/* Story Content */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto space-y-20">
                        {milestones.map((milestone, index) => (
                            <div
                                key={index}
                                className="flex flex-col md:flex-row gap-8 items-start animate-fade-in"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="flex-shrink-0">
                                    <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center cosmic-glow">
                                        <milestone.icon className="w-8 h-8 text-primary" />
                                    </div>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
                                        {milestone.year}
                                    </div>
                                    <h3 className="text-3xl font-bold text-foreground">
                                        {milestone.title}
                                    </h3>
                                    <p className="text-lg text-muted-foreground leading-relaxed">
                                        {milestone.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission Section */}
            <section className="py-20 bg-card/50">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto space-y-8 text-center">
                        <h2 className="text-4xl font-bold">Más que Café</h2>
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            Nuestra misión no es solo vender café. Queremos crear un{" "}
                            <span className="text-primary font-semibold">ecosistema cultural</span>{" "}
                            donde el arte, la música, la ilustración y la comunidad se encuentren.
                        </p>
                        <p className="text-lg text-muted-foreground">
                            Comenzamos como un café para "coffee geeks", pero evolucionamos hacia algo
                            más inclusivo: democratizar el café de calidad sin perder nuestra esencia
                            artística. Cada empaque es una colaboración con artistas emergentes, cada
                            taza es una invitación a explorar.
                        </p>
                    </div>
                </div>
            </section>

            {/* Footer CTA */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto text-center space-y-6 animate-fade-in">
                        <h2 className="text-3xl font-bold">Únete a la Exploración</h2>
                        <p className="text-muted-foreground">
                            Descubre nuestros cafés y conoce a los artistas detrás de cada empaque
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
