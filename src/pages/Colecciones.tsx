import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Coffee, Droplet, Heart, Wind, Search, SlidersHorizontal, Zap } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export default function Colecciones() {
    const { addToCart } = useCart();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState("");
    const [roastFilter, setRoastFilter] = useState("all");

    const filteredCoffees = products.filter((coffee) => {
        const matchesSearch =
            coffee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            coffee.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
            coffee.notes.some((note) =>
                note.toLowerCase().includes(searchTerm.toLowerCase())
            );

        const matchesRoast =
            roastFilter === "all" || coffee.roast.toLowerCase().includes(roastFilter.toLowerCase());

        return matchesSearch && matchesRoast;
    });

    const handleAddToCart = (e: React.MouseEvent, coffee: typeof products[0]) => {
        e.stopPropagation();
        addToCart(coffee);
        toast.success(`${coffee.name} agregado al carrito`);
    };

    const renderLevel = (level: number) => {
        return (
            <div className="flex gap-0.5">
                {[...Array(10)].map((_, i) => (
                    <div
                        key={i}
                        className={`h-1.5 w-1.5 rounded-full ${i < level ? "bg-[#1a47ea]" : "bg-gray-300"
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
            <section className="relative pt-32 pb-12 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-terrazul-deep/50 to-background" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
                        <h1 className="text-4xl md:text-6xl font-bold">
                            Nuestras <span className="text-gradient">Colecciones</span>
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Arte y sabor en cada empaque. Explora nuestra selección.
                        </p>
                    </div>
                </div>
            </section>

            {/* Filters Section */}
            <section className="pb-8 sticky top-16 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-4 border-b border-border/50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto items-center justify-between">
                        <div className="relative w-full md:w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                            <Input
                                placeholder="Buscar por nombre, origen o notas..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9"
                            />
                        </div>

                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <SlidersHorizontal className="w-4 h-4 text-muted-foreground" />
                            <Select value={roastFilter} onValueChange={setRoastFilter}>
                                <SelectTrigger className="w-full md:w-[180px]">
                                    <SelectValue placeholder="Tipo de Tueste" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Todos los tuestes</SelectItem>
                                    <SelectItem value="claro">Tueste Claro</SelectItem>
                                    <SelectItem value="medio">Tueste Medio</SelectItem>
                                    <SelectItem value="oscuro">Tueste Oscuro</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </section>

            {/* Coffee Grid */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
                        {filteredCoffees.map((coffee, index) => (
                            <Card
                                key={coffee.id}
                                className="group overflow-hidden bg-card/50 backdrop-blur border-border/50 hover:border-primary/50 transition-all duration-300 hover-lift animate-fade-in flex flex-col cursor-pointer"
                                style={{ animationDelay: `${index * 0.1}s` }}
                                onClick={() => navigate(`/product/${coffee.id}`)}
                            >
                                {/* Image */}
                                <div className="relative overflow-hidden aspect-square">
                                    <img
                                        src={coffee.image}
                                        alt={coffee.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-3 right-3">
                                        <Badge className="bg-primary/90 text-primary-foreground text-xs">
                                            {coffee.roast}
                                        </Badge>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-4 space-y-4 flex-1 flex flex-col">
                                    <div>
                                        <h3 className="text-xl font-bold mb-1">{coffee.name}</h3>
                                        <p className="text-sm text-muted-foreground line-clamp-1">{coffee.origin}</p>
                                    </div>

                                    {/* Tasting Notes */}
                                    <div className="flex flex-wrap gap-1.5">
                                        {coffee.notes.slice(0, 3).map((note) => (
                                            <Badge key={note} variant="secondary" className="bg-primary/5 text-primary border-primary/10 text-[10px] px-1.5 py-0.5">
                                                {note}
                                            </Badge>
                                        ))}
                                    </div>

                                    {/* Flavor Profile - Compact */}
                                    <div className="space-y-2 pt-3 border-t border-border mt-auto">
                                        <div className="grid grid-cols-1 gap-y-1">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-1.5">
                                                    <Droplet className="w-3 h-3 text-muted-foreground" />
                                                    <span className="text-xs text-muted-foreground">Acidez</span>
                                                </div>
                                                {renderLevel(coffee.acidity)}
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-1.5">
                                                    <Zap className="w-3 h-3 text-muted-foreground" />
                                                    <span className="text-xs text-muted-foreground">Intensidad</span>
                                                </div>
                                                {renderLevel(coffee.intensity)}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Price and Add to Cart */}
                                    <div className="flex items-center justify-between pt-3 border-t border-border gap-3">
                                        <div>
                                            <p className="text-lg font-bold">${coffee.price.toLocaleString('es-CL')}</p>
                                            <p className="text-[10px] text-muted-foreground">250g</p>
                                        </div>
                                        <Button
                                            className="flex-1 h-9 text-sm"
                                            size="sm"
                                            onClick={(e) => handleAddToCart(e, coffee)}
                                        >
                                            Agregar
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>

                    {filteredCoffees.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-muted-foreground text-lg">No se encontraron cafés con esos filtros.</p>
                            <Button
                                variant="link"
                                onClick={() => {
                                    setSearchTerm("");
                                    setRoastFilter("all");
                                }}
                                className="mt-2"
                            >
                                Limpiar filtros
                            </Button>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
}
