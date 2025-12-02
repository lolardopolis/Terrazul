import coffeeGuatemala from "@/assets/coffee-guatemala.webp";
import coffeeColombia from "@/assets/coffee-colombia.webp";
import coffeeBrazil from "@/assets/coffee-brazil.webp";
import coffeeBolivia from "@/assets/coffee-bolivia.webp";
import coffeeMinasNew from "@/assets/coffee-minas-gerais-new.png";

export const products = [
    {
        id: 5,
        name: "Minas Gerais, Brasil",
        origin: "Sur de Minas Gerais, Caetano",
        variety: "Mundo Novo, Bourbon Amarillo",
        process: "Natural",
        notes: ["Nueces", "Cacao", "Vainilla"],
        image: coffeeMinasNew,
        roast: "Medio-Oscuro",
        acidity: 3,
        intensity: 8,
        body: 8,
        bitterness: 4,
        price: 9600,
        artist: "Terrazul Café Club",
        description: "Tostado en batch de 700 gr. en tostadora Kaleido Sniper M10, con una metodología de limpieza de grano en verde y post tueste, para la eliminación de granos defectuosos.",
        specs: {
            type: "Café 100% arábico",
            origin: "Sur de Minas Gerais, Caetano",
            altitude: "950 - 1200 msnm",
            variety: "Mundo Novo, Bourbon Amarillo",
            process: "Natural",
            notes: "Nueces, retrogusto a Cacao y Vainilla. Acidez baja."
        }
    },
    {
        id: 2,
        name: "Huila, Colombia",
        origin: "Huila, Colombia",
        variety: "Bourbon Rosado",
        process: "Lavado",
        notes: ["Damasco", "Té negro", "Caramelo"],
        image: coffeeColombia,
        roast: "Medio",
        acidity: 7,
        intensity: 6,

        body: 7,
        bitterness: 3,
        price: 13100,
        artist: "Artista no identificado",
        description: "Tostado en batch de 700 gr. en tostadora Kaleido Sniper M10, con una metodología de limpieza de grano en verde y post tueste, para la eliminación de granos defectuosos.",
        specs: {
            type: "Café 100% arábico",
            origin: "Huila, Colombia",
            producer: "Familia Zambrano",
            altitude: "1900 - 2000 msnm",
            variety: "Bourbon Rosado",
            process: "Lavado",
            notes: "Damasco, té negro, caramelo"
        }
    },
    {
        id: 1,
        name: "Huehuetenango",
        origin: "Guatemala",
        variety: "Bourbon, Caturra, Sarchimor",
        process: "Lavado",
        notes: ["Manzana roja", "Chocolate", "Manzanilla"],
        image: coffeeGuatemala,
        roast: "Medio",
        acidity: 8,
        intensity: 5,

        body: 6,
        bitterness: 4,
        price: 12990,
        artist: "Artista no identificado",
        description: "Un café brillante de las alturas de Guatemala, con notas frutales y florales que recuerdan a un jardín en la montaña.",
        specs: {
            type: "Café 100% arábico",
            origin: "Huehuetenango, Guatemala",
            altitude: "1600 - 1800 msnm",
            variety: "Bourbon, Caturra, Sarchimor",
            process: "Lavado",
            notes: "Manzana roja, Chocolate, Manzanilla"
        }
    },
    {
        id: 3,
        name: "Minas Gerais",
        origin: "Brasil",
        variety: "Mundo Novo, Bourbon Amarillo",
        process: "Natural",
        notes: ["Avellana", "Miel", "Cacao"],
        image: coffeeBrazil,
        roast: "Medio-Oscuro",
        acidity: 5,
        intensity: 7,

        body: 8,
        bitterness: 5,
        price: 11990,
        artist: "Artista no identificado",
        description: "Un café clásico brasileño con cuerpo generoso y dulzor pronunciado, perfecto para espresso.",
        specs: {
            type: "Café 100% arábico",
            origin: "Minas Gerais, Brasil",
            altitude: "900 - 1100 msnm",
            variety: "Mundo Novo, Bourbon Amarillo",
            process: "Natural",
            notes: "Avellana, Miel, Cacao"
        }
    },
    {
        id: 4,
        name: "Kantutani",
        origin: "Bolivia",
        variety: "Bourbon Amarillo",
        process: "Lavado",
        notes: ["Caramelo", "Jazmín", "Jengibre", "Arándano"],
        image: coffeeBolivia,
        roast: "Medio-Claro",
        acidity: 7,
        intensity: 4,

        body: 6,
        bitterness: 3,
        price: 14990,
        artist: "Artista no identificado",
        description: "Un café único de Bolivia con complejidad aromática y notas especiadas inolvidables.",
        specs: {
            type: "Café 100% arábico",
            origin: "Kantutani, Bolivia",
            altitude: "1500 - 1700 msnm",
            variety: "Bourbon Amarillo",
            process: "Lavado",
            notes: "Caramelo, Jazmín, Jengibre, Arándano"
        }
    },
];
