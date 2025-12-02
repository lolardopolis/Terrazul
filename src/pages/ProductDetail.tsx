import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";
import Footer from "@/components/Footer";
import { products } from "@/data/products";
import { Minus, Plus, ArrowLeft } from "lucide-react";

export default function ProductDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [grindType, setGrindType] = useState("Grano entero (recomendado)");

    const product = products.find((p) => p.id === Number(id));

    if (!product) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center space-y-4">
                    <h2 className="text-2xl font-bold">Producto no encontrado</h2>
                    <Button onClick={() => navigate("/colecciones")}>Volver a Colecciones</Button>
                </div>
            </div>
        );
    }

    const handleAddToCart = () => {
        // In a real app, we would pass the quantity and grind type to the cart
        addToCart(product);
        toast.success(`${product.name} agregado al carrito (${quantity} unidades, ${grindType})`);
    };

    const grindOptions = [
        "Grano entero (recomendado)",
        "Molido fino",
        "Molido grueso",
        "Molido medio",
    ];

    return (
        <div className="min-h-screen bg-background">
            <Navigation />

            <div className="container mx-auto px-4 pt-32 pb-20">
                <Button
                    variant="ghost"
                    className="mb-8 pl-0 hover:bg-transparent hover:text-primary"
                    onClick={() => navigate("/colecciones")}
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Volver a Colecciones
                </Button>

                <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
                    {/* Product Image */}
                    <div className="relative aspect-square bg-card/30 rounded-3xl overflow-hidden p-8 flex items-center justify-center">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-contain hover:scale-105 transition-transform duration-500"
                        />
                    </div>

                    {/* Product Info */}
                    <div className="space-y-8">
                        <div>
                            <p className="text-muted-foreground mb-2">Mi tienda</p>
                            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                                {product.name}
                            </h1>
                            <p className="text-3xl font-medium text-foreground">
                                ${product.price.toLocaleString("es-CL")}
                            </p>
                            <p className="text-sm text-muted-foreground mt-2">
                                Los <span className="underline cursor-pointer">gastos de envío</span> se calculan en la pantalla de pago.
                            </p>
                        </div>

                        {/* Selectors */}
                        <div className="space-y-6">
                            <div>
                                <label className="text-sm font-medium mb-2 block text-muted-foreground">Peso</label>
                                <div className="inline-flex items-center justify-center px-6 py-2 bg-[#1a1f36] text-white rounded-full text-sm font-medium">
                                    250g
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium mb-3 block text-muted-foreground">Tipo de molienda</label>
                                <div className="flex flex-wrap gap-3">
                                    {grindOptions.map((option) => (
                                        <button
                                            key={option}
                                            onClick={() => setGrindType(option)}
                                            className={`px-4 py-2 rounded-full text-sm transition-all border ${grindType === option
                                                    ? "bg-[#1a1f36] text-white border-[#1a1f36]"
                                                    : "bg-transparent text-foreground border-border hover:border-primary/50"
                                                }`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-sm font-medium mb-2 block text-muted-foreground">Cantidad</label>
                                <div className="inline-flex items-center border border-border rounded-full">
                                    <button
                                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        className="p-3 hover:text-primary transition-colors"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="w-12 text-center font-medium">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(quantity + 1)}
                                        className="p-3 hover:text-primary transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="space-y-3 pt-4">
                            <Button
                                variant="outline"
                                className="w-full h-12 rounded-full text-base border-foreground/20 hover:bg-accent/5"
                                onClick={handleAddToCart}
                            >
                                Agregar al carrito
                            </Button>
                            <Button
                                className="w-full h-12 rounded-full text-base bg-[#4361ee] hover:bg-[#3a53d0] text-white"
                                onClick={() => {
                                    handleAddToCart();
                                    // In a real app, navigate to checkout
                                }}
                            >
                                Comprar ahora
                            </Button>
                        </div>

                        {/* Description & Specs */}
                        <div className="space-y-6 pt-8 border-t border-border/50">
                            <p className="text-muted-foreground leading-relaxed">
                                {product.description}
                            </p>

                            <ul className="space-y-2 text-muted-foreground">
                                {product.specs.type && (
                                    <li className="flex items-start gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                        <span>{product.specs.type}</span>
                                    </li>
                                )}
                                {product.specs.origin && (
                                    <li className="flex items-start gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                        <span>Origen: {product.specs.origin}</span>
                                    </li>
                                )}
                                {product.specs.producer && (
                                    <li className="flex items-start gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                        <span>Productor: {product.specs.producer}</span>
                                    </li>
                                )}
                                {product.specs.altitude && (
                                    <li className="flex items-start gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                        <span>Altura: {product.specs.altitude}</span>
                                    </li>
                                )}
                                {product.specs.variety && (
                                    <li className="flex items-start gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                        <span>Varietal: {product.specs.variety}</span>
                                    </li>
                                )}
                                {product.specs.process && (
                                    <li className="flex items-start gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                        <span>Proceso: {product.specs.process}</span>
                                    </li>
                                )}
                                {product.specs.notes && (
                                    <li className="flex items-start gap-2">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                                        <span>Notas de cata: {product.specs.notes}</span>
                                    </li>
                                )}
                            </ul>

                            <p className="text-sm text-muted-foreground pt-4">
                                Tipo molido: Grano entero (recomendado), Molido fino, Molido grueso, Molido medio
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
