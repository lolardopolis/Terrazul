import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { Coffee, Zap, Heart } from "lucide-react";
import Footer from "@/components/Footer";

interface QuizAnswers {
  intensity: string;
  equipment: string;
  taste: string;
}

export default function Quiz() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({
    intensity: "",
    equipment: "",
    taste: "",
  });

  const questions = [
    {
      id: "intensity",
      question: "¿Qué intensidad de café prefieres?",
      icon: Zap,
      options: [
        { value: "suave", label: "Suave y Delicado", description: "Notas florales y afrutadas" },
        { value: "medio", label: "Equilibrado", description: "Balance entre dulzor y cuerpo" },
        { value: "intenso", label: "Intenso y Robusto", description: "Cuerpo pronunciado y notas chocolate" },
      ],
    },
    {
      id: "equipment",
      question: "¿Cómo preparas tu café?",
      icon: Coffee,
      options: [
        { value: "filtrado", label: "Filtrado / Pour Over", description: "V60, Chemex, cafetera italiana" },
        { value: "espresso", label: "Espresso / Moka", description: "Cafetera express o moka" },
        { value: "prensa", label: "Prensa Francesa", description: "Inmersión total" },
      ],
    },
    {
      id: "taste",
      question: "¿Qué sabores te atraen más?",
      icon: Heart,
      options: [
        { value: "floral", label: "Florales y Cítricos", description: "Jazmín, manzana, té" },
        { value: "dulce", label: "Dulces y Frutales", description: "Caramelo, miel, frutos rojos" },
        { value: "chocolate", label: "Chocolate y Frutos Secos", description: "Cacao, avellana, nuez" },
      ],
    },
  ];

  const currentQuestion = questions[currentStep];
  const Icon = currentQuestion.icon;

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    } else {
      // Calcular recomendación y redirigir
      setTimeout(() => {
        const recommendation = calculateRecommendation(newAnswers);
        navigate(`/resultado-curado?coffee=${recommendation}`);
      }, 300);
    }
  };

  const calculateRecommendation = (answers: QuizAnswers): string => {
    // Lógica simple de recomendación
    if (answers.intensity === "suave" && answers.taste === "floral") {
      return "huehuetenango";
    } else if (answers.intensity === "medio" && answers.taste === "dulce") {
      return "huila";
    } else if (answers.intensity === "intenso" || answers.taste === "chocolate") {
      return "minas-gerais";
    } else {
      return "kantutani";
    }
  };

  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12 space-y-4">
              <h1 className="text-4xl md:text-5xl font-display font-bold">
                Encuentra tu <span className="text-gradient">Sensación</span>
              </h1>
              <p className="text-xl text-muted-foreground">
                Responde 3 preguntas simples y te recomendaremos el café perfecto para ti
              </p>
            </div>

            {/* Progress Bar */}
            <div className="mb-12">
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-center text-sm text-muted-foreground mt-2">
                Pregunta {currentStep + 1} de {questions.length}
              </p>
            </div>

            {/* Question Card */}
            <Card className="p-8 md:p-12 shadow-elegant animate-fade-in">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">{currentQuestion.question}</h2>
              </div>

              <RadioGroup
                value={answers[currentQuestion.id as keyof QuizAnswers]}
                onValueChange={handleAnswer}
                className="space-y-4"
              >
                {currentQuestion.options.map((option, index) => (
                  <div
                    key={option.value}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <Label
                      htmlFor={option.value}
                      className="flex items-start gap-4 p-6 rounded-lg border-2 border-border hover:border-primary/50 transition-all cursor-pointer hover:shadow-elegant"
                    >
                      <RadioGroupItem value={option.value} id={option.value} className="mt-1" />
                      <div className="flex-1">
                        <p className="font-semibold text-lg mb-1">{option.label}</p>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                      </div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </Card>

            {/* Navigation */}
            {currentStep > 0 && (
              <div className="mt-8 text-center">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(currentStep - 1)}
                >
                  Anterior
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
