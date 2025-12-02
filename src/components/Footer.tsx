import { Instagram, Facebook, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 border-t border-border bg-card/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Síguenos</h3>
            <div className="space-y-3">
              <a
                href="https://instagram.com/cafeterrazul"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
                @cafeterrazul
              </a>
              <a
                href="https://facebook.com/cafeterrazul"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <Facebook className="w-5 h-5" />
                /cafeterrazul
              </a>
            </div>
          </div>

          {/* Locations */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-lg font-bold">Dónde Encontrarnos</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Yamba Coffee</p>
                    <p className="text-xs text-muted-foreground">Av Apoquindo 4800, Las Condes</p>
                    <a
                      href="https://instagram.com/yamba_coffee"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 mt-1"
                    >
                      <Instagram className="w-3 h-3" />
                      @yamba_coffee
                    </a>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Lazzy Coffee</p>
                    <p className="text-xs text-muted-foreground">Av. Vicuña Mackenna Oriente 6510 Local 5</p>
                    <a
                      href="https://instagram.com/lazzy_coffee"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 mt-1"
                    >
                      <Instagram className="w-3 h-3" />
                      @lazzy_coffee
                    </a>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm">Lyon Cafe</p>
                    <p className="text-xs text-muted-foreground">Irarrázaval 3258, Ñuñoa</p>
                    <a
                      href="https://instagram.com/cafelyon.cl"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1 mt-1"
                    >
                      <Instagram className="w-3 h-3" />
                      @cafelyon.cl
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2024 Terrazul Café Club. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
