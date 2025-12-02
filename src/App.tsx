import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "@/contexts/CartContext";
import Index from "./pages/Index";
import Historia from "./pages/Historia";
import Cafes from "./pages/Cafes";
import Quiz from "./pages/Quiz";
import ResultadoCurado from "./pages/ResultadoCurado";
import Galeria from "./pages/Galeria";
import Comunidad from "./pages/Comunidad";
import Artistas from "./pages/Artistas";
import Aprende from "./pages/Aprende";
import Mayoristas from "./pages/Mayoristas";
import Contacto from "./pages/Contacto";
import NotFound from "./pages/NotFound";
import Guia from "./pages/Guia";
import Colecciones from "./pages/Colecciones";
import Origen from "./pages/Origen";

import ProductDetail from "./pages/ProductDetail";
import { Chatbot } from "./components/Chatbot";

import ScrollToTop from "./components/ScrollToTop";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <CartProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/historia" element={<Historia />} />
            <Route path="/cafes" element={<Cafes />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/resultado-curado" element={<ResultadoCurado />} />
            <Route path="/galeria" element={<Galeria />} />
            <Route path="/comunidad" element={<Comunidad />} />
            <Route path="/artistas" element={<Artistas />} />
            <Route path="/aprende" element={<Aprende />} />
            <Route path="/mayoristas" element={<Mayoristas />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/guia" element={<Guia />} />
            <Route path="/colecciones" element={<Colecciones />} />
            <Route path="/origen" element={<Origen />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Chatbot />
        </BrowserRouter>
      </TooltipProvider>
    </CartProvider>
  </QueryClientProvider>
);

export default App;
