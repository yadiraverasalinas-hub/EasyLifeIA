// Base de datos local de recetas para EasyLife AI MVP
// Contiene recetas con ingredientes, tiempos, porciones y pasos

export interface Recipe {
  id: string;
  name: string;
  description: string;
  emoji: string;
  timeMinutes: number;
  servings: number;
  difficulty: "Fácil" | "Medio" | "Difícil";
  category: string;
  requiredIngredients: string[]; // Nombres de ingredientes clave (lowercase)
  optionalIngredients: string[];
  steps: string[];
  tips?: string;
  nutrition?: {
    calories: number; // por porción
    protein: number; // gramos
    carbs: number; // gramos
    fat: number; // gramos
  };
  premium?: boolean;
}

export const RECIPES: Recipe[] = [
  {
    id: "r1",
    name: "Arroz Chaufa",
    description: "El clásico arroz frito peruano con sabor a soya y aceite de ajonjolí.",
    emoji: "🍚",
    timeMinutes: 20,
    servings: 2,
    difficulty: "Fácil",
    category: "Arroz",
    requiredIngredients: ["arroz", "huevo", "aceite"],
    optionalIngredients: ["cebolla china", "pollo", "jamón", "soya"],
    steps: [
      "Cocinar el arroz con anticipación y dejar enfriar.",
      "Calentar aceite en un wok o sartén grande a fuego alto.",
      "Añadir el arroz frío y mezclar bien.",
      "Hacer espacio en el centro y agregar los huevos batidos. Revolver constantemente.",
      "Incorporar la cebolla china picada y soya al gusto.",
      "Mezclar todo por 3–4 minutos hasta integrar bien. Servir caliente."
    ],
    tips: "El truco está en usar arroz frío del día anterior para que quede graneado.",
    nutrition: { calories: 350, protein: 12, carbs: 45, fat: 14 }
  },
  {
    id: "r2",
    name: "Tortilla de Huevo con Tomate",
    description: "Una tortilla esponjosa con tomate fresco, perfecta para cualquier momento del día.",
    emoji: "🍳",
    timeMinutes: 10,
    servings: 1,
    difficulty: "Fácil",
    category: "Huevos",
    requiredIngredients: ["huevo", "tomate"],
    optionalIngredients: ["cebolla", "sal", "aceite", "queso"],
    steps: [
      "Batir 2–3 huevos con sal y pimienta.",
      "Picar el tomate en cubos pequeños.",
      "Calentar aceite en una sartén a fuego medio.",
      "Verter los huevos y cuando empiecen a cuajar, agregar el tomate.",
      "Doblar la tortilla por la mitad y cocinar 1 minuto más.",
      "Servir caliente."
    ],
    nutrition: { calories: 280, protein: 18, carbs: 8, fat: 20 }
  },
  {
    id: "r3",
    name: "Pollo a la Plancha con Arroz",
    description: "Pollo jugoso y bien sazonado acompañado de arroz blanco esponjoso.",
    emoji: "🍗",
    timeMinutes: 30,
    servings: 2,
    difficulty: "Fácil",
    category: "Pollo",
    requiredIngredients: ["pollo", "arroz"],
    optionalIngredients: ["ajo", "limón", "sal", "pimienta", "aceite"],
    steps: [
      "Sazonar el pollo con sal, pimienta y ajo al gusto.",
      "Dejar marinar por al menos 10 minutos.",
      "Calentar aceite en una plancha o sartén a fuego medio-alto.",
      "Cocinar el pollo 7–8 min por cada lado hasta dorar.",
      "Mientras tanto, cocer el arroz con sal al gusto.",
      "Servir el pollo sobre el arroz con rodajas de limón."
    ],
    nutrition: { calories: 450, protein: 35, carbs: 50, fat: 12 }
  },
  {
    id: "r4",
    name: "Sopa de Pollo Casera",
    description: "Reconfortante sopa con verduras frescas y pollo tierno.",
    emoji: "🍲",
    timeMinutes: 45,
    servings: 4,
    difficulty: "Medio",
    category: "Sopas",
    requiredIngredients: ["pollo", "zanahoria", "papa"],
    optionalIngredients: ["apio", "cebolla", "ajo", "fideos", "sal"],
    steps: [
      "Hervir el pollo en agua con sal por 20 minutos.",
      "Retirar el pollo, deshebrar y reservar el caldo.",
      "En el mismo caldo, agregar zanahoria y papa en cubos.",
      "Cocinar por 15 minutos a fuego medio.",
      "Añadir los fideos y el pollo deshebrado.",
      "Cocinar 5 minutos más. Rectificar sal y servir."
    ],
    tips: "Añade unas gotas de limón al servir para darle frescura.",
    nutrition: { calories: 320, protein: 28, carbs: 35, fat: 10 }
  },
  {
    id: "r5",
    name: "Ensalada Fresca de Tomate",
    description: "Ensalada colorida y nutritiva lista en minutos.",
    emoji: "🥗",
    timeMinutes: 10,
    servings: 2,
    difficulty: "Fácil",
    category: "Ensaladas",
    requiredIngredients: ["tomate", "cebolla"],
    optionalIngredients: ["lechuga", "limón", "aceite", "sal", "pepino"],
    steps: [
      "Cortar el tomate en rodajas o gajos.",
      "Cortar la cebolla en julianas finas.",
      "Mezclar en un bowl.",
      "Aderezar con limón, aceite de oliva y sal.",
      "Servir fresco."
    ],
    nutrition: { calories: 120, protein: 3, carbs: 12, fat: 7 }
  },
  {
    id: "r6",
    name: "Huevos Revueltos con Jamón",
    description: "Desayuno rápido y proteico para empezar el día con energía.",
    emoji: "🥚",
    timeMinutes: 8,
    servings: 1,
    difficulty: "Fácil",
    category: "Desayuno",
    requiredIngredients: ["huevo", "jamón"],
    optionalIngredients: ["sal", "pimienta", "mantequilla", "queso"],
    steps: [
      "Batir los huevos con sal y pimienta.",
      "Cortar el jamón en trozos pequeños.",
      "Derretir mantequilla en sartén a fuego bajo.",
      "Agregar los huevos y remover suavemente con espátula.",
      "Antes de que cuajen del todo, añadir el jamón.",
      "Servir inmediatamente."
    ],
    nutrition: { calories: 320, protein: 22, carbs: 4, fat: 24 }
  },
  {
    id: "r7",
    name: "Pasta con Salsa de Tomate",
    description: "Pasta italiana con salsa de tomate casera y hierbas aromáticas.",
    emoji: "🍝",
    timeMinutes: 25,
    servings: 2,
    difficulty: "Fácil",
    category: "Pastas",
    requiredIngredients: ["pasta", "tomate"],
    optionalIngredients: ["ajo", "cebolla", "aceite", "albahaca", "queso parmesano"],
    steps: [
      "Hervir agua con sal y cocinar la pasta al dente.",
      "Sofreír ajo y cebolla en aceite de oliva.",
      "Agregar tomate picado o triturado.",
      "Cocinar la salsa por 15 minutos a fuego bajo.",
      "Mezclar la pasta escurrida con la salsa.",
      "Servir con queso rallado y albahaca."
    ],
    nutrition: { calories: 380, protein: 14, carbs: 65, fat: 8 }
  },
  {
    id: "r8",
    name: "Puré de Papa",
    description: "Cremoso puré de papa, perfecto como acompañamiento.",
    emoji: "🥔",
    timeMinutes: 25,
    servings: 4,
    difficulty: "Fácil",
    category: "Guarniciones",
    requiredIngredients: ["papa"],
    optionalIngredients: ["mantequilla", "leche", "sal", "pimienta"],
    steps: [
      "Pelar y cortar las papas en cubos.",
      "Hervir las papas en agua con sal hasta que estén blandas (15 min).",
      "Escurrir y aplastar con un aplastador de papas.",
      "Añadir mantequilla y leche caliente.",
      "Mezclar hasta obtener una consistencia cremosa.",
      "Salpimentar al gusto y servir."
    ],
    nutrition: { calories: 180, protein: 4, carbs: 30, fat: 6 }
  },
  {
    id: "r9",
    name: "Lomo Saltado",
    description: "El emblemático salteado peruano con carne, tomate y papa.",
    emoji: "🥩",
    timeMinutes: 30,
    servings: 2,
    difficulty: "Medio",
    category: "Carnes",
    requiredIngredients: ["carne", "tomate", "papa", "cebolla"],
    optionalIngredients: ["ajo", "soya", "vinagre", "perejil", "arroz"],
    steps: [
      "Cortar la carne en tiras. Sazonar con sal, pimienta y ajo.",
      "Freír las papas en bastones hasta dorar. Reservar.",
      "En wok o sartén caliente con aceite, sellar la carne a fuego alto.",
      "Agregar cebolla y tomate en gajos. Saltear 2 minutos.",
      "Añadir soya y vinagre. Mezclar bien.",
      "Incorporar las papas. Espolvorear perejil picado. Servir con arroz."
    ],
    tips: "El secreto es el fuego muy alto para que los ingredientes se 'chamusquen' ligeramente.",
    nutrition: { calories: 520, protein: 32, carbs: 45, fat: 22 }
  },
  {
    id: "r10",
    name: "Avena con Fruta",
    description: "Desayuno nutritivo con avena cocida y frutas frescas de temporada.",
    emoji: "🥣",
    timeMinutes: 10,
    servings: 1,
    difficulty: "Fácil",
    category: "Desayuno",
    requiredIngredients: ["avena"],
    optionalIngredients: ["leche", "plátano", "manzana", "miel", "canela"],
    steps: [
      "Hervir 1 taza de agua o leche.",
      "Agregar ½ taza de avena y revolver.",
      "Cocinar a fuego bajo 3–5 minutos hasta espesar.",
      "Servir en un bowl.",
      "Decorar con rodajas de fruta y miel."
    ],
    nutrition: { calories: 280, protein: 8, carbs: 50, fat: 6 }
  },
  {
    id: "r11",
    name: "Cebiche de Pollo",
    description: "Versión rápida del cebiche peruano usando pollo cocido en lugar de pescado.",
    emoji: "🍋",
    timeMinutes: 15,
    servings: 2,
    difficulty: "Fácil",
    category: "Ensaladas",
    requiredIngredients: ["pollo", "cebolla", "limón"],
    optionalIngredients: ["ají", "cilantro", "sal", "pimienta"],
    steps: [
      "Cocinar el pollo y deshebrar.",
      "Cortar la cebolla en julianas finas.",
      "Mezclar el pollo con cebolla y jugo de limón.",
      "Añadir ají y cilantro picados.",
      "Sazonar con sal y pimienta.",
      "Marinar 5 minutos antes de servir."
    ],
    nutrition: { calories: 220, protein: 25, carbs: 8, fat: 10 }
  },
  {
    id: "r12",
    name: "Sándwich de Jamón y Queso",
    description: "Sándwich clásico y satisfactorio listo en minutos.",
    emoji: "🥪",
    timeMinutes: 5,
    servings: 1,
    difficulty: "Fácil",
    category: "Snacks",
    requiredIngredients: ["pan", "jamón", "queso"],
    optionalIngredients: ["mayonesa", "lechuga", "tomate", "mostaza"],
    steps: [
      "Tostar el pan si se desea.",
      "Untar mayonesa o mostaza al gusto.",
      "Colocar las rebanadas de jamón y queso.",
      "Agregar lechuga y tomate opcional.",
      "Cerrar y servir."
    ],
    nutrition: { calories: 350, protein: 18, carbs: 30, fat: 18 }
  },
  {
    id: "r13",
    name: "Causa Rellena",
    description: "Una deliciosa entrada de papa amarilla prensada con limón, ají amarillo y relleno de pollo deshebrado.",
    emoji: "🥔",
    timeMinutes: 40,
    servings: 3,
    difficulty: "Medio",
    category: "Guarniciones",
    requiredIngredients: ["papa", "pollo", "limón"],
    optionalIngredients: ["ají amarillo", "mayonesa", "palta", "huevo duro", "sal"],
    steps: [
      "Hervir las papas amarillas, pelarlas y prensarlas calientes.",
      "Amasar la papa con pasta de ají amarillo, limón, aceite y sal al gusto hasta que quede suave.",
      "Cocinar el pollo, deshilacharlo y mezclarlo con mayonesa.",
      "En un molde, colocar una capa de masa de papa, luego palta en rodajas y el pollo sazonado.",
      "Cubrir con otra capa de papa y decorar con rodajas de huevo duro."
    ],
    tips: "Prensa las papas dos veces para evitar que queden grumos y la textura sea ultra cremosa.",
    nutrition: { calories: 310, protein: 16, carbs: 35, fat: 12 }
  },
  {
    id: "r14",
    name: "Tallarines Verdes con Bistec",
    description: "Fideos al dente bañados en salsa cremosa de espinaca y albahaca, acompañados de un jugoso bistec.",
    emoji: "🍝",
    timeMinutes: 30,
    servings: 2,
    difficulty: "Medio",
    category: "Pastas",
    requiredIngredients: ["pasta", "queso", "leche", "carne"],
    optionalIngredients: ["espinaca", "albahaca", "cebolla", "ajo", "aceite", "sal"],
    steps: [
      "Hervir agua y cocinar los tallarines hasta que estén al dente.",
      "Blanquear las hojas de espinaca y albahaca en agua hirviendo por 1 minuto.",
      "Licuar las hojas con la leche, queso fresco, un diente de ajo y sal al gusto.",
      "Mezclar la salsa verde con la pasta caliente a fuego lento por 2 minutos.",
      "En una sartén, freír el bistec sazonado con sal, pimienta y ajo al gusto.",
      "Servir la pasta caliente coronada con el bistec."
    ],
    tips: "Añade nueces pecán licuadas a la salsa para darle un toque crujiente e italiano único.",
    nutrition: { calories: 650, protein: 42, carbs: 70, fat: 22 }
  },
  {
    id: "r15",
    name: "Ají de Gallina",
    description: "Guiso cremoso a base de pechuga de pollo desmenuzada, ají amarillo, leche y pan licuado.",
    emoji: "🥘",
    timeMinutes: 35,
    servings: 4,
    difficulty: "Medio",
    category: "Pollo",
    requiredIngredients: ["pollo", "leche", "arroz"],
    optionalIngredients: ["pan", "ají amarillo", "cebolla", "ajo", "pecanas", "huevo duro", "sal"],
    steps: [
      "Sancochar la pechuga de pollo y deshilacharla. Guardar el caldo.",
      "Remojar rodajas de pan en leche evaporada por unos minutos y licuar.",
      "En una olla, dorar cebolla, ajo y pasta de ají amarillo.",
      "Agregar el pan licuado y caldo de pollo para regular la consistencia.",
      "Añadir el pollo deshilachado y cocinar a fuego bajo por 10 minutos moviendo constantemente.",
      "Servir acompañado de arroz blanco, rodajas de papa cocida y huevo duro."
    ],
    tips: "Si el guiso queda muy espeso, aligéralo agregando cucharadas del caldo sobrante del pollo.",
    nutrition: { calories: 480, protein: 34, carbs: 48, fat: 16 }
  },
  {
    id: "r16",
    name: "Tallarines Rojos con Pollo",
    description: "Pasta clásica con una salsa a base de tomates licuados, zanahoria, hongo y laurel con presas de pollo.",
    emoji: "🍝",
    timeMinutes: 35,
    servings: 3,
    difficulty: "Fácil",
    category: "Pastas",
    requiredIngredients: ["pasta", "pollo", "tomate"],
    optionalIngredients: ["zanahoria", "cebolla", "ajo", "laurel", "hongo", "sal"],
    steps: [
      "Sazonar las presas de pollo y dorarlas en una olla con aceite. Retirar y reservar.",
      "En la misma olla, hacer un aderezo con cebolla picada y ajo molido.",
      "Licuar los tomates y la zanahoria rallada, y verter a la olla con laurel y hongo seco.",
      "Regresar el pollo a la olla y cocinar a fuego medio por 20 minutos hasta espesar la salsa.",
      "Cocinar los tallarines en abundante agua con sal.",
      "Mezclar la pasta escurrida con la salsa roja y las presas de pollo. Servir caliente."
    ],
    tips: "Licuar una zanahoria reduce la acidez natural del tomate sin necesidad de añadir azúcar.",
    nutrition: { calories: 510, protein: 32, carbs: 62, fat: 14 }
  },
  {
    id: "r17",
    name: "Arroz con Pollo",
    description: "Delicioso arroz sazonado con culantro licuado y cerveza, con presas de pollo, alverjas y zanahorias.",
    emoji: "🍛",
    timeMinutes: 45,
    servings: 4,
    difficulty: "Medio",
    category: "Arroz",
    requiredIngredients: ["arroz", "pollo", "cebolla"],
    optionalIngredients: ["culantro", "alverjas", "zanahoria", "ajo", "pimiento", "sal"],
    steps: [
      "Dorar el pollo sazonado en una olla grande con aceite. Retirar y reservar.",
      "En el mismo aceite, freír cebolla, ajo y pasta de ají amarillo.",
      "Agregar culantro licuado y freír bien hasta que cambie de color.",
      "Añadir agua o caldo, el pollo reservado, alverjas y zanahoria picada. Cocinar 10 min.",
      "Retirar el pollo, echar el arroz lavado, pimiento en tiras y tapar.",
      "Cocinar el arroz a fuego bajo por 20 minutos hasta que granee. Servir con el pollo encima."
    ],
    tips: "Usa cerveza rubia en lugar de una parte de agua para un sabor y aroma espectacular.",
    nutrition: { calories: 540, protein: 31, carbs: 68, fat: 15 }
  },
  {
    id: "r18",
    name: "Panqueques de Avena y Plátano",
    description: "Panqueques saludables sin harina y sin azúcar refinada, perfectos para desayunar.",
    emoji: "🥞",
    timeMinutes: 12,
    servings: 1,
    difficulty: "Fácil",
    category: "Desayuno",
    requiredIngredients: ["avena", "huevo"],
    optionalIngredients: ["plátano", "leche", "canela", "miel", "mantequilla"],
    steps: [
      "En una licuadora o procesador, triturar la avena hasta hacerla harina.",
      "Agregar el plátano maduro, el huevo, una pizca de canela y un chorrito de leche. Licuar bien.",
      "Calentar una sartén antiadherente con un poquito de mantequilla a fuego medio-bajo.",
      "Verter porciones de la mezcla formando círculos de tamaño regular.",
      "Voltear cuando comiencen a salir burbujas en la superficie y cocinar 1 minuto más.",
      "Servir con miel o rodajas de fruta fresca."
    ],
    tips: "Cuanto más maduro esté el plátano, más dulces y esponjosos saldrán tus panqueques.",
    nutrition: { calories: 290, protein: 12, carbs: 45, fat: 8 }
  },
  {
    id: "r19",
    name: "Ceviche Clásico",
    description: "Ceviche peruano fresco, cítrico y perfecto como entrada ligera.",
    emoji: "🍋",
    timeMinutes: 20,
    servings: 3,
    difficulty: "Medio",
    category: "Pescados",
    requiredIngredients: ["pescado", "limón", "cebolla"],
    optionalIngredients: ["ají limo", "cilantro", "sal", "camote", "maíz"],
    steps: [
      "Cortar el pescado en cubos pequeños y colocarlo en un bowl frío.",
      "Agregar sal y dejar reposar 2 minutos para sazonar.",
      "Verter el jugo de limón sobre el pescado y mezclar suavemente.",
      "Incorporar la cebolla en julianas, el cilantro picado y el ají al gusto.",
      "Dejar marinar 5-8 minutos hasta que el pescado cambie de color.",
      "Servir con camote y maíz chulpe si deseas."
    ],
    tips: "El pescado debe estar muy frío y el limón recién exprimido para lograr un ceviche fresco.",
    premium: true,
    nutrition: { calories: 220, protein: 28, carbs: 10, fat: 6 }
  },
  {
    id: "r20",
    name: "Rocoto Relleno",
    description: "Un plato tradicional peruano con rocoto picante, carne molida y queso gratinado.",
    emoji: "🌶️",
    timeMinutes: 60,
    servings: 4,
    difficulty: "Difícil",
    category: "Tradicional",
    requiredIngredients: ["rocoto", "carne", "queso"],
    optionalIngredients: ["cebolla", "ajo", "leche", "pan", "huevo", "perejil"],
    steps: [
      "Cortar los rocotos por la mitad y retirar semillas con cuidado.",
      "Hervirlos en agua con sal y hojas de laurel por 10 minutos. Escurrir.",
      "Preparar el relleno sofriendo carne, cebolla, ajo y condimentos.",
      "Agregar pan remojado en leche y huevos batidos al relleno.",
      "Rellenar los rocotos con la carne y cubrir con queso.",
      "Gratinar en el horno hasta que el queso esté dorado. Servir caliente."
    ],
    tips: "Usa guantes para limpiar el rocoto y ajusta el picante con limón o queso adicional.",
    premium: true,
    nutrition: { calories: 530, protein: 26, carbs: 18, fat: 38 }
  },
  {
    id: "r21",
    name: "Anticuchos de Corazón",
    description: "Brochetas de corazón marinadas, con sabor intenso y tradición peruana.",
    emoji: "🍢",
    timeMinutes: 40,
    servings: 3,
    difficulty: "Medio",
    category: "Tradicional",
    requiredIngredients: ["corazón", "ají panca", "ajo"],
    optionalIngredients: ["vinagre", "orégano", "comino", "papas", "maíz"],
    steps: [
      "Cortar el corazón en cubos regulares y retirar grasa visible.",
      "Marinar con pasta de ají panca, ajo molido, comino, orégano y vinagre.",
      "Dejar reposar al menos 30 minutos.",
      "Ensartar los cubos en brochetas.",
      "Asar a la parrilla o sartén bien caliente hasta dorar por todos lados.",
      "Servir con papas sancochadas y salsa de ocopa o ají."
    ],
    premium: true,
    nutrition: { calories: 410, protein: 35, carbs: 14, fat: 24 }
  },
  {
    id: "r22",
    name: "Canelones de Espinaca y Ricotta",
    description: "Canelones rellenos con espinaca, ricotta y salsa de tomate gratinada.",
    emoji: "🧀",
    timeMinutes: 55,
    servings: 4,
    difficulty: "Medio",
    category: "Pastas",
    requiredIngredients: ["pasta", "espinaca", "queso"],
    optionalIngredients: ["ricotta", "tomate", "ajo", "cebolla", "nuez moscada"],
    steps: [
      "Cocinar los canelones hasta que estén al dente y enfriar en agua.",
      "Saltear la espinaca con ajo y mezclar con queso ricotta y nuez moscada.",
      "Rellenar los tubos de pasta con la mezcla de espinaca.",
      "Colocar los canelones en una fuente con salsa de tomate.",
      "Cubrir con más salsa y queso rallado.",
      "Hornear 20 minutos hasta gratinar. Servir caliente."
    ],
    premium: true,
    nutrition: { calories: 410, protein: 15, carbs: 48, fat: 16 }
  }
];
