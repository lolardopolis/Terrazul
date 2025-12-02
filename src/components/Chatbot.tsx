import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Sparkles, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { products } from "@/data/products";

type Message = {
    id: number;
    text: string;
    sender: "bot" | "user";
    isAction?: boolean;
};

export function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState("");
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "¡Hola! 👋 Bienvenido a Terrazul.", sender: "bot" },
        { id: 2, text: "¿En qué puedo ayudarte hoy? Estoy aquí para guiarte en el mundo del café.", sender: "bot" },
    ]);
    const navigate = useNavigate();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const findProductMatches = (query: string) => {
        const lowerQuery = query.toLowerCase();
        return products.filter((p) => {
            // Check if any note is mentioned in the query
            const noteMatch = p.notes.some(n => lowerQuery.includes(n.toLowerCase()));

            // Check if origin words are mentioned (e.g. "Colombia", "Brasil")
            // Filter out short words to avoid false positives like "de"
            const originWords = p.origin.toLowerCase().split(/[\s,]+/).filter(w => w.length > 3);
            const originMatch = originWords.some(w => lowerQuery.includes(w));

            // Check if roast is mentioned
            const roastMatch = lowerQuery.includes(p.roast.toLowerCase());

            // Check if name is mentioned
            const nameMatch = lowerQuery.includes(p.name.toLowerCase());

            return noteMatch || originMatch || roastMatch || nameMatch;
        });
    };

    const handleSendMessage = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!inputValue.trim()) return;

        const newUserMsg: Message = {
            id: Date.now(),
            text: inputValue,
            sender: "user",
        };

        setMessages((prev) => [...prev, newUserMsg]);
        setInputValue("");

        // Simulate bot response
        setTimeout(() => {
            const lowerInput = inputValue.toLowerCase();
            let botText = "";
            let showQuiz = false;

            // Simple keyword matching logic
            if (lowerInput.includes("hola") || lowerInput.includes("buenos días") || lowerInput.includes("buenas tardes")) {
                botText = "¡Hola! ¿Buscas algún café en particular? Puedo recomendarte por origen (ej: Colombia, Brasil) o por notas (ej: chocolate, frutal).";
            } else if (lowerInput.includes("precio") || lowerInput.includes("cuesta") || lowerInput.includes("valor")) {
                botText = "Nuestros precios varían entre $9.600 y $14.990 dependiendo del origen y la variedad. ¿Te interesa alguno en específico?";
            } else if (lowerInput.includes("envio") || lowerInput.includes("despacho")) {
                botText = "Hacemos envíos a todo Chile. El costo se calcula al finalizar tu compra según tu ubicación.";
            } else {
                const matches = findProductMatches(inputValue);

                if (matches.length > 0) {
                    const names = matches.map(p => p.name).join(", ");
                    botText = `¡Tengo excelentes opciones para ti! Basado en lo que buscas, te recomiendo: ${names}. ¿Te gustaría saber más detalles de alguno?`;
                } else {
                    botText = "Mmm, no estoy seguro de tener exactamente eso, pero tenemos una gran variedad de cafés de especialidad.";
                    showQuiz = true;
                }
            }

            const botResponse: Message = {
                id: Date.now() + 1,
                text: botText,
                sender: "bot",
            };

            setMessages((prev) => [...prev, botResponse]);

            if (showQuiz || lowerInput.includes("quiz") || lowerInput.includes("ayuda") || lowerInput.includes("no se")) {
                setTimeout(() => {
                    const quizOffer: Message = {
                        id: Date.now() + 2,
                        text: "¿Te gustaría descubrir tu perfil de café ideal con nuestro quiz?",
                        sender: "bot",
                        isAction: true,
                    };
                    setMessages((prev) => [...prev, quizOffer]);
                }, 500);
            }
        }, 1000);
    };

    return (
        <>
            {/* Help Badge */}
            {!isOpen && (
                <div className="fixed bottom-24 right-6 z-50 animate-bounce cursor-pointer" onClick={() => setIsOpen(true)}>
                    <div className="bg-white text-[#1a47ea] px-4 py-2 rounded-xl shadow-lg border border-[#1a47ea]/10 text-sm font-bold relative">
                        ¿Necesitas ayuda?
                        <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white transform rotate-45 border-b border-r border-[#1a47ea]/10"></div>
                    </div>
                </div>
            )}

            {/* Floating Button */}
            <Button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-xl z-50 transition-all duration-300 hover:scale-110 bg-[#1a47ea] hover:bg-[#1539c0] text-white ${isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
                    }`}
            >
                <MessageCircle className="h-7 w-7" />
            </Button>

            {/* Chat Window */}
            {isOpen && (
                <Card className="fixed bottom-6 right-6 w-[90vw] md:w-96 h-[500px] z-50 flex flex-col shadow-2xl animate-in slide-in-from-bottom-5 fade-in duration-300 border-border overflow-hidden">
                    {/* Header */}
                    <div className="p-4 bg-[#1a47ea] text-white flex justify-between items-center">
                        <div className="flex items-center gap-2">
                            <div className="bg-white/20 p-1.5 rounded-full">
                                <Sparkles className="h-4 w-4" />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">Asistente Terrazul</h3>
                                <p className="text-[10px] text-white/80 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
                                    En línea
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setIsOpen(false)}
                            className="h-8 w-8 hover:bg-white/20 text-white rounded-full"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Messages Area */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div className={`flex gap-2 max-w-[85%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                                    {msg.sender === "bot" && (
                                        <div className="w-8 h-8 rounded-full bg-[#1a47ea] flex items-center justify-center text-white flex-shrink-0 mt-1">
                                            <Sparkles className="h-4 w-4" />
                                        </div>
                                    )}

                                    <div
                                        className={`p-3 rounded-2xl text-sm ${msg.sender === "user"
                                            ? "bg-[#1a47ea] text-white rounded-tr-none"
                                            : "bg-white border border-slate-100 text-slate-700 rounded-tl-none shadow-sm"
                                            }`}
                                    >
                                        <p>{msg.text}</p>
                                        {msg.isAction && (
                                            <Button
                                                variant="outline"
                                                className="mt-3 w-full border-[#1a47ea] text-[#1a47ea] hover:bg-[#1a47ea] hover:text-white transition-colors h-auto py-2 px-3 text-xs"
                                                onClick={() => {
                                                    setIsOpen(false);
                                                    navigate("/quiz");
                                                }}
                                            >
                                                <Sparkles className="w-3 h-3 mr-2" />
                                                Realizar Quiz
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <form onSubmit={handleSendMessage} className="p-3 bg-white border-t border-slate-100 flex gap-2">
                        <Input
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Escribe un mensaje..."
                            className="flex-1 bg-slate-50 border-slate-200 focus-visible:ring-[#1a47ea]"
                        />
                        <Button type="submit" size="icon" className="bg-[#1a47ea] hover:bg-[#1539c0]">
                            <Send className="w-4 h-4" />
                        </Button>
                    </form>
                </Card>
            )}
        </>
    );
}
