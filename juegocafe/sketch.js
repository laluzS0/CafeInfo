
// ==================================================
// ÍNDICE
// ==================================================
// 1. Variables globales y estados.
// 2. Configuración inicial y carga.
// 3. Blucle y dibujo de pantallas.
// 4. Menú principal.
// 5. Escenas, objetos y procesos del café.
// 6. Controles.
// 7-10. Zonas y Pasos entre escenas.
// 11-13. Botones y transición entre pantallas.
// 14. Configuraciones.
// 15. Confirmación para volver al menú.
// 16. Mensaje del botón "Exit".
// 17. Detección de clics.
// 18-20. Arrastre, liberación y teclado.
// 21. Información del café.
// 22. Mueble de cafés.
// 23. Tutorial.
//
// PALABRAS CLAVE:  "MOLEDORA", "CAFETERA",
// "SACO" "GRANOS" "CAFÉ MOLIDO", "TRANSICIÓN" o "DETECCIÓN DE CLICS".
// ==================================================


// ==================================================
// 1. VARIABLES GLOBALES
// ==================================================


// --------------------------------------------------
// 1.1. IMÁGENES
// --------------------------------------------------

// Imagen de fondo del menú principal.
let menuBackground;

// Imágenes de los botones del menú.
let startButton;
let configButton;
let exitButton;

// Fondos de las tres escenas del juego.
let B1Background;
let B2Background;
let B3Background;


// --------------------------------------------------
// 1.2. CONTROL DE PANTALLAS
// --------------------------------------------------

// Indica qué pantalla está activa:
// "menu" = menú principal.
// "game" = juego.
// "loading" = pantalla de carga.
let currentScreen = "loading";

// Indica qué escena del juego está activa:
// 1 = primera escena.
// 2 = segunda escena.
// 3 = tercera escena.
let currentRoom = 1;

// Guarda el número de la próxima escena
// durante una transición.
let targetRoom = 1;


// --------------------------------------------------
// 1.3. VENTANAS
// --------------------------------------------------

// Controla si la ventana de configuraciones está abierta.
let settingsOpen = false;

// Controla si aparece la confirmación para volver al menú.
let confirmMenuOpen = false;

// Guarda el momento en que debe desaparecer el mensaje de Exit.
let exitMessageUntil = 0;

// --------------------------------------------------
// TUTORIAL / SOLO EN LA PRIMERA PARTIDA
// --------------------------------------------------

// Indica si el tutorial está activo.
let tutorialActivo = false;

// Impide que vuelva a iniciarse después de la primera vez.
let tutorialYaIniciado = false;

// Número del mensaje que debe mostrarse.
let pasoTutorial = 1;

// Indica si el tutorial terminó.
let tutorialCompletado = false;

// --------------------------------------------------
// 1.4. TRANSICIÓN ENTRE PANTALLAS
// --------------------------------------------------

// Indica si esta realizando una transición de pantalla.
let transitioning = false;

// Guarda la pantalla a la que quieres ir.
let targetScreen = "";

// Guarda el momento en que comienza la transición.
let transitionStart = 0;

// Duración de la transición en milisegundos.
let transitionDuration = 700;


// --------------------------------------------------
// 1.5. TRANSICIÓN ENTRE ESCENAS
// --------------------------------------------------

// Indica si se desplaza entre escenas.
let roomTransitioning = false;

// Guarda el momento en que comienza el desplazamiento.
let roomTransitionStart = 0;

// Duración del desplazamiento entre escenas.
let roomTransitionDuration = 800;


// --------------------------------------------------
// 1.6. TRES SACOS Y GRANOS DE CAFÉ
// --------------------------------------------------

// Imágenes sacos cerrados.
let imagenSaco1;
let imagenSaco2;
let imagenSaco3;

// Imágenes sacos abiertos.
let imagenSaco1b;
let imagenSaco2b;
let imagenSaco3b;

// Imagen granos.
let imagenCafe1;

// Imágenes informativas de cada tipo de café.
let imagenInfoCafe1;
let imagenInfoCafe2;
let imagenInfoCafe3;

// Información escrita de cada café.
let informacionCafes = [
  {
    titulo: "Café de Etiopía",
    origen: "Etiopía, África",
    perfil: "Floral y frutal",
    aroma: "Flores, jazmín, frutas frescas.",
    sabor: "Frutas cítricas, frutos rojos y notas florales.",
    acidez: "Alta, brillante y refrescante.",
    cuerpo: "Ligero a medio.",
    dulzor: "Medio-alto, parecido al de frutas maduras.",
    final: "Limpio, floral y ligeramente cítrico.",
    notas: "Jazmín, bergamota, limón, frutos rojos.",
    descripcion: "Un café delicado y aromático, con una acidez brillante y marcadas notas florales y frutales."
  },
  {
    titulo: "Café de Brasil",
    origen: "Brasil, Sudamerica",
    perfil: "Intenso, achocolatado y con frutos secos",
    aroma: "Chocolate, nueces tostadas y caramelo.",
    sabor: "Chocolate amargo, cacao, avellana y caramelo.",
    acidez: "Baja.",
    cuerpo: "Medio-alto, más cremoso.",
    dulzor: "Medio-alto.",
    final: "Largo, tostado y achocolatado.",
    notas: "Chocolate, cacao, avellana, caramelo.",
    descripcion: "Un café de cuerpo más intenso y baja acidez, dominado por sabores de chocolate, cacao y frutos secos."
  },
  {
    titulo: "Café de Colombia",
    origen: "Colombia, Sudamérica",
    perfil: "Equilibrado, dulce y frutal",
    aroma: "Caramelo, frutas y chocolate suave",
    sabor: "Caramelo, frutos rojos, chocolate y nueces.",
    acidez: "Media, agradable.",
    cuerpo: "Medio.",
    dulzor: "Alto, con sensación de caramelo.",
    final: "Dulce y relativamente prolongado.",
    notas: "Caramelo, chocolate, manzana roja, nuez.",
    descripcion: "Un café equilibrado y dulce, con una acidez moderada y notas de caramelo, chocolate y frutas."
  }
];


// Indica cuáles de los tres sacos ya fueron abiertos.
// Posición 0 = saco 1, posición 1 = saco 2, posición 2 = saco 3.
let sacosAbiertos = [false, false, false];

// Lista compartida de granos de los tres sacos.
// Cada grano conserva su origen mediante la propiedad "origen".
let granosCafe1 = [];

// Guarda el grano que estamos arrastrando.
let granoSeleccionado = null;

// Distancia entre el cursor y el centro del grano.
let distanciaGranoX = 0;
let distanciaGranoY = 0;

// Posición y dimensiones de los tres sacos en la primera sala.
const SACOS = [
  { origen: 1, x: 170, y: 500, ancho: 210, alto: 250 },
  { origen: 2, x: 420, y: 500, ancho: 210, alto: 250 },
  { origen: 3, x: 670, y: 500, ancho: 300, alto: 250 }
];

// Dimensiones compartidas de las imágenes de los granos.
const CAFE1_ANCHO = 90;
const CAFE1_ALTO = 102;

// Fuerza de gravedad.
const GRAVEDAD_CAFE = 0.35;

// --------------------------------------------------
// 1.7. MOLEDORA Y CAFÉ MOLIDO
// --------------------------------------------------

// Imágenes de la máquina (moledora) y del café molido.
let imagenMoledora;
let imagenMoledoraB;
let imagenMoledoraC;
// Imágenes de los tres tipos de café molido.
let imagenCafeMolido1a;
let imagenCafeMolido1b;
let imagenCafeMolido1c;

// Lista de cafés molidos generados.
let cafesMolidos = [];

// Café molido que se arrastra.
let cafeMolidoSeleccionado = null;

// Guarda el café que está siendo procesado.
let cafeEnMolienda = null;

// Tiempo que tarda la molienda.
const TIEMPO_MOLIENDA = 1500;
// Tiempo desde que entra el grano hasta que comienza a moler.
// Para que los sonidos no se solapen, hay 0.888 segundos del sonido de entrada
// y una pequeña pausa adicional.
const RETRASO_INICIO_MOLIENDA = 1050;

// Posición y dimensiones de la Moledora. 
const MOLEDORA_X = 570;
const MOLEDORA_Y = 330;
const MOLEDORA_ANCHO = 330;
const MOLEDORA_ALTO = 350;


// Zona por donde ingresan los granos.
const ENTRADA_MOLEDORA_X = 650;
const ENTRADA_MOLEDORA_Y = 375;
const ENTRADA_MOLEDORA_ANCHO = 130;
const ENTRADA_MOLEDORA_ALTO = 45;


// Posición inicial donde aparece el café molido.
const SALIDA_MOLEDORA_X = 530;
const SALIDA_MOLEDORA_Y = 410;


// Dimensiones de la imagen del café molido.
const CAFE_MOLIDO_ANCHO = 90;
const CAFE_MOLIDO_ALTO = 102;


// Distancia entre el cursor y el café molido.
let distanciaMolidoX = 0;
let distanciaMolidoY = 0;



// --------------------------------------------------
// RECTÁNGULO DE COLISIÓN DEL PISO
// --------------------------------------------------

// Lugar y dimensiones del piso.
const PISO_X = 0;
const PISO_Y = 670;
const PISO_ANCHO = 1000;
const PISO_ALTO = 8;

// --------------------------------------------------
// 1.8. CAFETERA Y TAZA DE CAFÉ
// --------------------------------------------------

// Imágenes de los estados de la cafetera.
let imagenCafetera;
let imagenCafeteraB;
let imagenCafeteraC;

// Imagen de la taza terminada.
let imagenTCafe;

// Estados del proceso.
let cafeEnPreparacion = null;
let tazaCafe = null;
let ventanaCafeOpen = false;

// Tiempo total de preparación.
const TIEMPO_PREPARACION = 2000;

// Tiempo que permanece la taza debajo de la cafetera.
const TIEMPO_TAZA_CAFETERA = 300;

// Posición y tamaño de la cafetera.
const CAFETERA_X = 150;
const CAFETERA_Y = 400;
const CAFETERA_ANCHO = 230;
const CAFETERA_ALTO = 270;

// Zona de entrada del café molido.
const ENTRADA_CAFETERA_X = 600;
const ENTRADA_CAFETERA_Y = 390;
const ENTRADA_CAFETERA_ANCHO = 120;
const ENTRADA_CAFETERA_ALTO = 130;

// Posición y tamaño de la taza.
const TAZA_X = 490;
const TAZA_Y = 380;
const TAZA_ANCHO = 95;
const TAZA_ALTO = 100;

// --------------------------------------------------
// 1.9. MUEBLE DE CAFÉS
// --------------------------------------------------

// Imágenes del mueble.
let imagenMueble;
let imagenMuebleB;
let imagenMuebleC;

// Estado del mueble.
let muebleAbierto = false;

// Cafés que ya fueron preparados.
// Cada posición corresponde a un origen: 1, 2 o 3.
let cafesRegistrados = [null, null, null];

// Café seleccionado dentro del mueble.
let cafeConsultado = null;

// Posición y dimensiones del mueble.
const MUEBLE_X = 455;
const MUEBLE_Y = 0;
const MUEBLE_ANCHO = 545;
const MUEBLE_ALTO = 156;

let consultaDesdeMueble = false;

// --------------------------------------------------
// 1.10. MÚSICA DEL JUEGO
// --------------------------------------------------

let musicaCafetera = null;
let musicaIniciada = false;
let musicaLista = false;

const VOLUMEN_MUSICA = 0.45;
const FUNDIDO_MUSICA = 4;

// --------------------------------------------------
// EFECTOS DE SONIDO
// --------------------------------------------------

let sonidoSaco = null;
let sonidoGranosCafe = null;
let sonidoEntradaMoledora = null;
let sonidoMoledora = null;
let sonidoBolsa = null;
let sonidoCafetera = null;
let sonidoBell = null;

// --------------------------------------------------
// CONFIGURACIONES DEL JUGADOR
// --------------------------------------------------

// Volúmenes individuales y general.
let volumenGeneral = 1;
let volumenMusica = VOLUMEN_MUSICA;
let volumenSonidos = 1;

// Brillo de pantalla.
// 1 = brillo original, 0 = pantalla oscurecida.
let brilloPantalla = 1;

// Indican si se arrastra alguna barra.
let ajustandoVolumen = false;
let ajustandoBrillo = false;
let barraAudioSeleccionada = "";

// --------------------------------------------------
// PANTALLA DE CARGA
// --------------------------------------------------

let cargaCompleta = false;

// ==================================================
// 2. CONFIGURACIÓN INICIAL y CARGA
// ==================================================

// Se ejecuta una sola vez al iniciar el programa.

function setup() {

  // Crea el lienzo (1000 píxeles de ancho y 700 píxeles de alto).
  
  createCanvas(1000, 700);
  
  // Carga la musica de dondo
  
loadSound("assets/Sonido/MusicaCafetera.mp3")
  .then(sonido => {
    musicaCafetera = sonido;
    aplicarVolumenAudio();
    musicaLista = true;
    console.info("[AUDIO] Música de fondo cargada correctamente.");
  })
  .catch(error => {
    console.error("[ERROR] No se pudo cargar la música de fondo (assets/Sonido/MusicaCafetera.mp3).", error);
  });
  
// --------------------------------------------------
// CARGAR EFECTOS DE SONIDO
// --------------------------------------------------

loadSound("assets/Sonido/Saco.mp3")
  .then(sonido => {
    sonidoSaco = sonido;
    aplicarVolumenAudio();
    console.info("[AUDIO] Saco.mp3 cargado correctamente.");
  })
  .catch(error => {
    console.error("[ERROR] No se pudo cargar assets/Sonido/Saco.mp3.", error);
  });

loadSound("assets/Sonido/GranosCafe.mp3")
  .then(sonido => {
    sonidoGranosCafe = sonido;
    aplicarVolumenAudio();
    console.info("[AUDIO] GranosCafe.mp3 cargado correctamente.");
  })
  .catch(error => {
    console.error("[ERROR] No se pudo cargar assets/Sonido/GranosCafe.mp3.", error);
  });

loadSound("assets/Sonido/EntradaMoledora.mp3")
  .then(sonido => {
    sonidoEntradaMoledora = sonido;
    aplicarVolumenAudio();
    console.info("[AUDIO] EntradaMoledora.mp3 cargado correctamente.");
  })
  .catch(error => {
    console.error("[ERROR] No se pudo cargar assets/Sonido/EntradaMoledora.mp3.", error);
  });

loadSound("assets/Sonido/Moledora.mp3")
  .then(sonido => {
    sonidoMoledora = sonido;
    aplicarVolumenAudio();
    console.info("[AUDIO] Moledora.mp3 cargado correctamente.");
  })
  .catch(error => {
    console.error("[ERROR] No se pudo cargar assets/Sonido/Moledora.mp3.", error);
  });

loadSound("assets/Sonido/Bolsa.mp3")
  .then(sonido => {
    sonidoBolsa = sonido;
    aplicarVolumenAudio();
    console.info("[AUDIO] Bolsa.mp3 cargado correctamente.");
  })
  .catch(error => {
    console.error("[ERROR] No se pudo cargar assets/Sonido/Bolsa.mp3.", error);
  });

loadSound("assets/Sonido/Cafetera.mp3")
  .then(sonido => {
    sonidoCafetera = sonido;
    aplicarVolumenAudio();
    console.info("[AUDIO] Cafetera.mp3 cargado correctamente.");
  })
  .catch(error => {
    console.error("[ERROR] No se pudo cargar assets/Sonido/Cafetera.mp3.", error);
  });

loadSound("assets/Sonido/Bell.mp3")
  .then(sonido => {
    sonidoBell = sonido;
    aplicarVolumenAudio();
    console.info("[AUDIO] Bell.mp3 cargado correctamente.");
  })
  .catch(error => {
    console.error("[ERROR] No se pudo cargar assets/Sonido/Bell.mp3.", error);
  });
  
  // ------------------------------------------------
  // 2.1. CARGAR FONDO DEL MENÚ
  // ------------------------------------------------

  cargarImagen("assets/MenuBackground.png", img => menuBackground = img);


  // ------------------------------------------------
  // 2.2. CARGAR BOTONES DEL MENÚ
  // ------------------------------------------------

  // Botón Start.
  cargarImagen("assets/Start.png", img => startButton = img);

  // Botón Configuraciones.
  cargarImagen("assets/Configuraciones.png", img => configButton = img);

  // Botón Exit.
  cargarImagen("assets/Exit.png", img => exitButton = img);


  // ------------------------------------------------
  // 2.3. CARGAR FONDOS DE LAS ESCENAS
  // ------------------------------------------------

  // Primera escena.
  cargarImagen("assets/B1Background.png", img => B1Background = img);

  // Segunda escena.
  cargarImagen("assets/B2Background.png", img => B2Background = img);

  // Tercera escena.
  cargarImagen("assets/B3Background.png", img => B3Background = img);


  // ------------------------------------------------
  // 2.4. CARGAR SACOS Y CAFÉ
  // ------------------------------------------------

  // Carga las imágenes de los tres sacos.
  cargarImagen("assets/Sacogenerico1.png", img => imagenSaco1 = img);

  cargarImagen("assets/Sacogenerico2.png", img => imagenSaco2 = img);

  cargarImagen("assets/Sacogenerico3.png", img => imagenSaco3 = img);
  
  // Carga las versiones abiertas de los tres sacos.
  cargarImagen("assets/Sacogenerico1b.png", img => imagenSaco1b = img);

  cargarImagen("assets/Sacogenerico2b.png", img => imagenSaco2b = img);

  cargarImagen("assets/Sacogenerico3b.png", img => imagenSaco3b = img);


  // Los tres sacos comparten la misma imagen de granos.
  cargarImagen("assets/Cafe1.png", img => imagenCafe1 = img);

// --------------------------------------------------
// 2.5. CARGAR MOLEDORA, CAFÉ MOLIDO Y CAFETERA
// --------------------------------------------------


  // Moledora y Café Molido
cargarImagen("assets/Moledora.png", img => {
    imagenMoledora = img;
    imagenMoledora.loadPixels();
  });

cargarImagen("assets/MoledoraB.png", img => imagenMoledoraB = img);

cargarImagen("assets/MoledoraC.png", img => imagenMoledoraC = img);

cargarImagen("assets/CafeMolido1a.png", img => imagenCafeMolido1a = img);

cargarImagen("assets/CafeMolido1b.png", img => imagenCafeMolido1b = img);

cargarImagen("assets/CafeMolido1c.png", img => imagenCafeMolido1c = img);

  // Cafetera y Taza
  cargarImagen("assets/Cafetera.png", img => {
    imagenCafetera = img;
    imagenCafetera.loadPixels();
  });

  cargarImagen("assets/Cafeterab.png", img => imagenCafeteraB = img);

  cargarImagen("assets/Cafeterac.png", img => imagenCafeteraC = img);
  
  cargarImagen("assets/TCafe.png", img => imagenTCafe = img);
  
  // Carga el mueble.
  cargarImagen("assets/Mueble.png", img => imagenMueble = img);

  cargarImagen("assets/Muebleb.png", img => imagenMuebleB = img);

  cargarImagen("assets/Mueblec.png", img => imagenMuebleC = img);

  // Cargar las imágenes informativas de los cafés.
  cargarImagen("assets/ImagenCafe1.png", img => imagenInfoCafe1 = img);

  cargarImagen("assets/ImagenCafe2.png", img => imagenInfoCafe2 = img);

  cargarImagen("assets/ImagenCafe3.png", img => imagenInfoCafe3 = img);

  
}
// Carga una imagen y deja un mensaje claro en la consola si falla.
function cargarImagen(ruta, asignarImagen) {
  loadImage(
    ruta,
    imagen => {
      asignarImagen(imagen);
      console.info(`[IMAGEN] Cargada correctamente: ${ruta}`);
    },
    error => {
      console.error(`[ERROR] No se pudo cargar la imagen: ${ruta}`, error);
    }
  );
}

// ==================================================
// 2.6. COMPROBAR QUE FUNCIONE Xd
// ==================================================


function comprobarCarga() {

  // --------------------------------------------------
  // LISTA
  // --------------------------------------------------

  let imagenes = [
    menuBackground,
    startButton,
    configButton,
    exitButton,

    B1Background,
    B2Background,
    B3Background,

    imagenSaco1,
    imagenSaco2,
    imagenSaco3,
    imagenSaco1b,
    imagenSaco2b,
    imagenSaco3b,
    imagenCafe1,

    imagenMoledora,
    imagenMoledoraB,
    imagenMoledoraC,

    imagenCafeMolido1a,
    imagenCafeMolido1b,
    imagenCafeMolido1c,

    imagenCafetera,
    imagenCafeteraB,
    imagenCafeteraC,
    imagenTCafe,

    imagenMueble,
    imagenMuebleB,
    imagenMuebleC,

    imagenInfoCafe1,
    imagenInfoCafe2,
    imagenInfoCafe3
  ];

  // Contar imágenes cargadas.
  let imagenesCargadas = imagenes.filter(
    img => img !== undefined && img !== null
  ).length;

  // --------------------------------------------------
  // RECURSOS OBLIGATORIOS
  // --------------------------------------------------

  let totalRecursos = imagenes.length + 1;

  let recursosListos =
    imagenesCargadas +
    (musicaLista ? 1 : 0);

  // --------------------------------------------------
  // COMPROBAR CARGA
  // --------------------------------------------------

  cargaCompleta = recursosListos >= totalRecursos;

  return recursosListos / totalRecursos;

}

// ==================================================
// 3. BLUCLE Y DIBUJO DE PANTALLAS
// ==================================================

// Recordatorio, esto se ejecuta constantemente.

function draw() {

  // Limpia la pantalla.
  background(30);


  // ------------------------------------------------
  // 3.1. MUESTRA LA PANTALLA CORRESPONDIENTE
  // ------------------------------------------------

if (currentScreen === "loading") {

  dibujarPantallaCarga();

} else if (currentScreen === "menu") {

  drawMenuScreen();

} else if (currentScreen === "game") {

  drawGameScreen();
  dibujarMueble();

  actualizarTutorial();
  dibujarTutorial();

}


  // ------------------------------------------------
  // 3.2. CONTROLES DEL JUEGO
  // ------------------------------------------------

  // Dibuja los iconos de "Configuraciones" y "Volver"
  // al menú mientras se esta dentro del juego.
  if (currentScreen === "game" && !transitioning) {
    drawGameControls();
  }

  
  // ------------------------------------------------
  // 3.3. APLICAR BRILLO DE PANTALLA
  // ------------------------------------------------

  // Oscurecer progresivamente cuando el brillo es menor al 100%.
  if (brilloPantalla < 1) {

  let oscuridad = map(
    brilloPantalla,
    1,
    0,
    0,
    180
  );

  noStroke();
  fill(45, 32, 22, oscuridad);
  rect(0, 0, width, height);

}

  // ------------------------------------------------
  // 3.4. VENTANAS EMERGENTES
  // ------------------------------------------------

  // Dibuja la ventana de confirmación.
  if (confirmMenuOpen) {
    drawReturnConfirmation();
  }

  // Dibuja la ventana de configuraciones.
  if (settingsOpen) {
    drawSettingsWindow();
  }
  
  // Ventana de información del café.
  if (ventanaCafeOpen) {
    dibujarVentanaCafe();
  }
  
  // ------------------------------------------------
  // 3.5. MENSAJE DE SALIR
  // ------------------------------------------------

  // Comprueba si todavía debe mostrarse el mensaje.
  if (millis() < exitMessageUntil) {
    drawExitMessage();
  }


  // ------------------------------------------------
  // 3.6. TRANSICIÓN ENTRE PANTALLAS
  // ------------------------------------------------

  // Efecto de fundido al cambiar entre el menú y el juego.
  
  if (transitioning) {
    drawTransition();
  }

}

// ==================================================
// PANTALLA DE CARGA
// ==================================================

function dibujarPantallaCarga() {

  background(48, 35, 26);

  // Título.
  noStroke();
  fill(235, 218, 188);
  textAlign(CENTER, CENTER);
  textSize(38);
  text("CAFÉ", width / 2, 245);

  fill(190, 165, 130);
  textSize(18);
  text("Preparando la cafetería...", width / 2, 295);

  // Calcular progreso.
  let progreso = comprobarCarga();

  // Dimensiones de la barra.
  let barraX = 300;
  let barraY = 365;
  let barraAncho = 400;
  let barraAlto = 22;

  // Fondo de la barra.
  fill(95, 75, 57);
  stroke(190, 160, 120);
  strokeWeight(2);
  rect(barraX, barraY, barraAncho, barraAlto, 8);

  // Progreso.
  noStroke();
  fill(194, 145, 91);

  rect(
    barraX + 2,
    barraY + 2,
    (barraAncho - 4) * progreso,
    barraAlto - 4,
    6
  );

  // Porcentaje.
  fill(235, 218, 188);
  textSize(17);
  text(
    floor(progreso * 100) + "%",
    width / 2,
    415
  );

  // Mensaje final.
  if (cargaCompleta) {

    fill(245, 220, 175);
    textSize(25);
    text("Cliquea aquí", width / 2, 495);

    fill(190, 165, 130);
    textSize(15);
    text("Para entrar a la cafetería", width / 2, 530);

  }

}

// ==================================================
// 4. MENÚ PRINCIPAL
// ==================================================

// Dibuja el fondo y los tres botones del menú.

function drawMenuScreen() {


  // ------------------------------------------------
  // 4.1. FONDO DEL MENÚ
  // ------------------------------------------------

  // Dibuja el fondo si ya terminó de cargar.
  if (menuBackground) {
    image(menuBackground, 0, 0, width, height);
  }


  // ------------------------------------------------
  // 4.2. DIMENSIONES Y POSICIONES
  // ------------------------------------------------

  // Ancho de los botones.
  let buttonWidth = 250;

  // Alto de los botones.
  let buttonHeight = 65;

  // Separación vertical entre botones.
  let spacing = 20;

  // Posición horizontal centrada.
  let buttonX = width / 2 - buttonWidth / 2;

  // Posición vertical inicial del primer botón.
  let startY = 350;


  // ------------------------------------------------
  // 4.3. BOTÓN EMPEZAR
  // ------------------------------------------------

  if (startButton) {
    drawImageButton(
      startButton,
      buttonX,
      startY,
      buttonWidth,
      buttonHeight
    );
  }


  // ------------------------------------------------
  // 4.4. BOTÓN DE CONFIGURACIONES
  // ------------------------------------------------

  if (configButton) {
    drawImageButton(
      configButton,
      buttonX,
      startY + buttonHeight + spacing,
      buttonWidth,
      buttonHeight
    );
  }


  // ------------------------------------------------
  // 4.5. BOTÓN DE SALIDA (EXIT)
  // ------------------------------------------------

  if (exitButton) {
    drawImageButton(
      exitButton,
      buttonX,
      startY + (buttonHeight + spacing) * 2,
      buttonWidth,
      buttonHeight
    );
  }

}



// ==================================================
// 5. ESCENAS, OBJETOS Y PROCESOS DEL CAFÉ
// ==================================================

// Decide qué fondo debe mostrarse según la escena actual.
// También dibuja la zona de transición cuando corresponde.

function drawGameScreen() {


  // ------------------------------------------------
  // 5.1. COMPROBAR SI HAY UNA TRANSICIÓN ENTRE ESCENAS
  // ------------------------------------------------

  if (roomTransitioning) {

    // Dibuja el desplazamiento entre los dos escenarios.
    drawRoomTransition();

  } else {


    // ----------------------------------------------
    // 5.2. PRIMERA ESCENA
    // ----------------------------------------------

    if (currentRoom === 1 && B1Background) {

      // Dibuja el fondo de la primera escena.
      image(B1Background, 0, 0, width, height);

      // Dibuja la zona para pasar a la segunda escena.
      drawTransitionZone();
    }


    // ----------------------------------------------
    // 5.3. SEGUNDA ESCENA
    // ----------------------------------------------

    else if (currentRoom === 2 && B2Background) {

      // Dibuja el fondo de la segunda escena.
      image(B2Background, 0, 0, width, height);

      // Dibuja la zona para pasar a la tercera escena.
      drawTransitionZone();
    }


    // ----------------------------------------------
    // 5.4. TERCERA ESCENA
    // ----------------------------------------------

    else if (currentRoom === 3 && B3Background) {

      // Dibuja el fondo de la tercera escena.
      image(B3Background, 0, 0, width, height);
    }


    // ----------------------------------------------
    // 5.5. FONDO PROVISIONAL
    // ----------------------------------------------

    else {

      // Se muestra si el fondo correspondiente todavía no está disponible. No deberia. Jaja
      background(20, 22, 28);
    }

  }
// --------------------------------------------------
// 5.6. ACTUALIZAR Y DIBUJAR SACO Y GRANOS
// --------------------------------------------------

// Los granos pueden aparecer en la primera y segunda sala.

if (!roomTransitioning && (currentRoom === 1 || currentRoom === 2)) {

  // Actualizar la física de los granos.
  actualizarGranosCafe1();

  // En la primera sala se dibuja el saco.
  if (currentRoom === 1) {
    dibujarSacoYCafe1();
  }

  // En la segunda sala solamente los granos.
  else {
    dibujarGranosCafe1();
  }

}

// Durante la transición, el objeto seleccionado sigue visible y pegado al cursor.

if (roomTransitioning) {

  // Grano de café.
  if (granoSeleccionado && imagenCafe1) {

    image(
      imagenCafe1,
      granoSeleccionado.x - CAFE1_ANCHO / 2,
      granoSeleccionado.y - CAFE1_ALTO / 2,
      CAFE1_ANCHO,
      CAFE1_ALTO
    );

  }

  // Lo mismo, pero con el Café molido.
if (cafeMolidoSeleccionado) {

  let imagenActual = obtenerImagenCafeMolido(
    cafeMolidoSeleccionado.origen
  );

  if (imagenActual) {

    image(
      imagenActual,
      cafeMolidoSeleccionado.x - CAFE_MOLIDO_ANCHO / 2,
      cafeMolidoSeleccionado.y - CAFE_MOLIDO_ALTO / 2,
      CAFE_MOLIDO_ANCHO,
      CAFE_MOLIDO_ALTO
    );

  }


  }

}
// --------------------------------------------------
// 5.7. ACTUALIZAR/DIBUJAR MOLEDORA Y CAFÉ MOLIDO
// --------------------------------------------------

if (!roomTransitioning && currentRoom === 2) {

  // Comprobar si terminó algún proceso de molienda.
  actualizarMolienda();

  // Dibujar la máquina.
  dibujarMoledora();

  // Actualizar la física del café molido.
  actualizarCafeMolido();

  // Dibujar el café molido existente.
  dibujarCafeMolido();

}


// --------------------------------------------------
// 5.8. ACTUALIZAR/DIBUJAR CAFETERA EN LA TERCERA SALA
// --------------------------------------------------

if (!roomTransitioning && currentRoom === 3) {

  // Actualizar y dibujar el café molido.
  actualizarCafeMolido();
  dibujarCafeMolido();

  // Dibujar la cafetera.
// Elige la imagen correspondiente al proceso.
let imagenActual = imagenCafetera;

// Mientras prepara café, cambiar la imagen.
if (cafeEnPreparacion !== null) {

  let tiempoTranscurrido =
    millis() - cafeEnPreparacion.empiezaEn;

  // Primer momento: aparece la taza debajo.
  if (tiempoTranscurrido < TIEMPO_TAZA_CAFETERA) {
    imagenActual = imagenCafeteraB || imagenCafetera;
  }

  // Segundo momento: comienza a llenarse.
  else {
    imagenActual = imagenCafeteraC || imagenCafetera;
  }

}

// Dibuja la cafetera.
if (imagenActual) {
  image(
    imagenActual,
    CAFETERA_X,
    CAFETERA_Y,
    CAFETERA_ANCHO,
    CAFETERA_ALTO
  );
}

  // Actualizar la preparación.
  actualizarPreparacionCafe();

  // Dibujar la taza cuando esté lista.
  if (tazaCafe !== null && imagenTCafe) {
    image(
      imagenTCafe,
      TAZA_X,
      TAZA_Y,
      TAZA_ANCHO,
      TAZA_ALTO
    );
  }

}  
}

// --------------------------------------------------
// 5.9. DIBUJAR SACO Y GRANOS
// --------------------------------------------------

function dibujarSacoYCafe1() {

  // Dibujar los tres sacos en sus posiciones.
  for (let saco of SACOS) {

    let imagenSaco = obtenerImagenSaco(saco.origen);

    if (imagenSaco) {
      image(
        imagenSaco,
        saco.x,
        saco.y,
        saco.ancho,
        saco.alto
      );
    }

  }

  // Dibujar todos los granos que hayan sido generados.
  dibujarGranosCafe1();

}


// Devuelve la imagen correspondiente al número de saco y comprueba si debe mostrarse abierto o cerrado.
function obtenerImagenSaco(origen) {

  // Comprobar si el saco fue abierto.
  let abierto = sacosAbiertos[origen - 1];

  // Saco 1.
  if (origen === 1) {
    return abierto
      ? (imagenSaco1b || imagenSaco1)
      : imagenSaco1;
  }

  // Saco 2.
  if (origen === 2) {
    return abierto
      ? (imagenSaco2b || imagenSaco2)
      : imagenSaco2;
  }

  // Saco 3.
  if (origen === 3) {
    return abierto
      ? (imagenSaco3b || imagenSaco3)
      : imagenSaco3;
  }

  return null;
}


// --------------------------------------------------
// 5.10. DIBUJAR SOLAMENTE LOS GRANOS
// --------------------------------------------------

function dibujarGranosCafe1() {

for (let grano of granosCafe1) {

  if (grano.sala !== currentRoom) continue;

  image(
      imagenCafe1,
      grano.x - CAFE1_ANCHO / 2,
      grano.y - CAFE1_ALTO / 2,
      CAFE1_ANCHO,
      CAFE1_ALTO
    );

  }

}


// --------------------------------------------------
// 5.11. ABRIR UNO DE LOS TRES SACOS
// --------------------------------------------------

// Genera un grano y registra de cuál de los tres sacos procede.
// El grano aparece en el cursor y se arrastra.

function abrirSaco(origen) {

  // Evitar abrir dos veces el mismo saco al marcar ese saco como abierto.
  
  if (sacosAbiertos[origen - 1]) return;
  sacosAbiertos[origen - 1] = true;
  
  // Sonido al abrir el saco.
  if (sonidoSaco) {
    sonidoSaco.play();
}
  // Crear un grano con su número de origen.
  let nuevoGrano = {
    x: mouseX,
    y: mouseY,
    velocidadX: 0,
    velocidadY: 0,
    origen: origen,
    sala: 1,
    arrastrando: true
  };

  granosCafe1.push(nuevoGrano);

  // Seleccionar inmediatamente el grano recién creado.
  granoSeleccionado = nuevoGrano;

  // Mantener el cursor en el centro del grano.
  distanciaGranoX = 0;
  distanciaGranoY = 0;

}


// --------------------------------------------------
// 5.12. DETECTAR CLIC SOBRE LOS SACOS
// --------------------------------------------------

function estaSobreSaco(origen) {

  let saco = SACOS.find(item => item.origen === origen);

  if (!saco) return false;

  return (
    mouseX >= saco.x &&
    mouseX <= saco.x + saco.ancho &&
    mouseY >= saco.y &&
    mouseY <= saco.y + saco.alto
  );

}


// --------------------------------------------------
// 5.13. FÍSICA DE LOS GRANOS
// --------------------------------------------------

// Aplica gravedad y evita que los granos atraviesen el suelo.

function actualizarGranosCafe1() {

for (let grano of granosCafe1) {

  if (grano.sala !== currentRoom) continue;

  // Si está siendo arrastrado, no se aplica gravedad.
  if (grano.arrastrando) continue;

    // Aplicar gravedad.
    grano.velocidadY += GRAVEDAD_CAFE;

    // Actualizar posición.
    grano.x += grano.velocidadX;
    grano.y += grano.velocidadY;

    // Reducir lentamente el movimiento horizontal.
    grano.velocidadX *= 0.98;

    // Comprobar colisión con el rectángulo del piso (La parte metalica de la encimera).
    let bordeInferiorGrano = grano.y + CAFE1_ALTO / 2;

    let dentroDelPiso =
      grano.x + CAFE1_ANCHO / 2 >= PISO_X &&
      grano.x - CAFE1_ANCHO / 2 <= PISO_X + PISO_ANCHO;

    // Detener el grano cuando toca el piso.
    if (
      dentroDelPiso &&
      bordeInferiorGrano >= PISO_Y &&
      grano.velocidadY >= 0
    ) {

      // Colocar el grano justo encima del piso.
      grano.y = PISO_Y - CAFE1_ALTO / 2;

      // Detener su caída.
      grano.velocidadY = 0;

      // Reducir el desplazamiento horizontal.
      grano.velocidadX *= 0.85;

    }

  }

}


// --------------------------------------------------
// 5.14. SELECCIONAR UN GRANO
// --------------------------------------------------

// Busca un grano debajo del cursor y lo selecciona.

function seleccionarGranoCafe1() {

  // Revisar los granos desde el último dibujado.
  for (let i = granosCafe1.length - 1; i >= 0; i--) {

    let grano = granosCafe1[i];
if (grano.sala !== currentRoom) continue;
    // Comprobar si el cursor está sobre el grano.
    let cursorSobreGrano =

      mouseX >= grano.x - CAFE1_ANCHO / 2 &&
      mouseX <= grano.x + CAFE1_ANCHO / 2 &&
      mouseY >= grano.y - CAFE1_ALTO / 2 &&
      mouseY <= grano.y + CAFE1_ALTO / 2;

    if (cursorSobreGrano) {

      // Guardar el grano seleccionado.
      granoSeleccionado = grano;

      // Activar el arrastre.
      grano.arrastrando = true;

      // Conservar el punto donde se tomó el grano.
      distanciaGranoX = mouseX - grano.x;
      distanciaGranoY = mouseY - grano.y;

      // Registrar el inicio del movimiento.
      return true;

    }

  }

  return false;

}


// --------------------------------------------------
// 5.15. COMPROBAR TRANSICIÓN CON UN GRANO
// --------------------------------------------------

// Solo un grano seleccionado puede activar la transición.

function comprobarTransicionCafe1() {
// Los granos solamente pueden salir de la sala 1.
if (currentRoom !== 1) return;
  // Comprobar que exista un grano arrastrado.
  if (!granoSeleccionado) return;

  if (!granoSeleccionado.arrastrando) return;

  // Dimensiones de la zona de transición.
  let anchoZona = 75;
  let altoZona = 400;

  // Posición de la zona.
  let zonaX = width - anchoZona;
  let zonaY = height / 2 - altoZona / 2;

  // Comprobar si el grano llegó a la zona.
  let granoEnZona =

    granoSeleccionado.x >= zonaX &&
    granoSeleccionado.x <= zonaX + anchoZona &&
    granoSeleccionado.y >= zonaY &&
    granoSeleccionado.y <= zonaY + altoZona;

  // Iniciar transición si corresponde.
  if (granoEnZona) {

    startRoomTransition();

  }
}

// --------------------------------------------------
// 5.16. DIBUJAR LA MOLEDORA
// --------------------------------------------------

function dibujarMoledora() {

  if (!imagenMoledora) return;

  let imagenActual = imagenMoledora;

  // Mientras procesa café, se mueve la palanca. (Cambia la imagen varias veces, una con la palanca arriba, otra abajo)
  
  if (
    cafeEnMolienda !== null &&
    millis() >= cafeEnMolienda.empiezaEn
  ) {
  
      let tiempoTranscurrido =
        millis() - cafeEnMolienda.empiezaEn;
  
      // Cada ciclo dura 500 milisegundos.
      let tiempoCiclo = tiempoTranscurrido % 500;
  
      // La palanca permanece arriba durante 180 ms.
      if (tiempoCiclo < 180 && imagenMoledoraB) {
        imagenActual = imagenMoledoraB;
      }
  
    }

  // Abrir la tapa cuando un grano se acerca. (Lo mismo que antes, pero controlado de otra forma)
  else if (granoSeleccionado !== null && imagenMoledoraC) {

    let distancia = dist(
      granoSeleccionado.x,
      granoSeleccionado.y,
      ENTRADA_MOLEDORA_X + ENTRADA_MOLEDORA_ANCHO / 2,
      ENTRADA_MOLEDORA_Y
    );

    if (distancia < 150) {
      imagenActual = imagenMoledoraC;
    }

  }

  image(
    imagenActual,
    MOLEDORA_X,
    MOLEDORA_Y,
    MOLEDORA_ANCHO,
    MOLEDORA_ALTO
  );

}


// --------------------------------------------------
// 5.17. DETECTAR CONTACTO CON LA MOLEDORA
// --------------------------------------------------

function comprobarEntradaMoledora() {

  if (currentRoom !== 2) return;
  if (cafeEnMolienda !== null) return;
  if (!granoSeleccionado) return;
  if (!imagenMoledora || !imagenMoledora.pixels.length) return;

  // Límites del grano en pantalla.
  let izquierda = Math.max(
    granoSeleccionado.x - CAFE1_ANCHO / 2,
    MOLEDORA_X
  );

  let derecha = Math.min(
    granoSeleccionado.x + CAFE1_ANCHO / 2,
    MOLEDORA_X + MOLEDORA_ANCHO
  );

  let arriba = Math.max(
    granoSeleccionado.y - CAFE1_ALTO / 2,
    MOLEDORA_Y
  );

  let abajo = Math.min(
    granoSeleccionado.y + CAFE1_ALTO / 2,
    MOLEDORA_Y + MOLEDORA_ALTO
  );

  // Revisar los píxeles que comparten ambas imágenes.
  for (let x = Math.floor(izquierda); x <= derecha; x++) {
    for (let y = Math.floor(arriba); y <= abajo; y++) {

      // Convierte la posición de pantalla a la posición correspondiente dentro de la imagen original.
      let px = Math.floor(
        (x - MOLEDORA_X) / MOLEDORA_ANCHO * imagenMoledora.width
      );

      let py = Math.floor(
        (y - MOLEDORA_Y) / MOLEDORA_ALTO * imagenMoledora.height
      );

      let indice = (py * imagenMoledora.width + px) * 4;

      // Si el píxel no es transparente, hay contacto.
      if (imagenMoledora.pixels[indice + 3] > 200) {
        iniciarMolienda(granoSeleccionado);
        return;
      }

    }
  }

}

// --------------------------------------------------
// 5.18. INICIAR LA MOLIENDA
// --------------------------------------------------

function iniciarMolienda(grano) {

  // Reproducir el sonido de entrada.
  if (sonidoEntradaMoledora) {
    sonidoEntradaMoledora.play();
  }

  // Guardar el origen del grano.
  let origenCafe = grano.origen;

  // Eliminar el grano de la lista.
  let indice = granosCafe1.indexOf(grano);

  if (indice !== -1) {
    granosCafe1.splice(indice, 1);
  }

  // Dejar de seleccionar el grano.
  granoSeleccionado = null;

  // Preparar la molienda, pero todavía no iniciarla.
  let inicioMolienda = millis() + RETRASO_INICIO_MOLIENDA;

  cafeEnMolienda = {
    origen: origenCafe,
    empiezaEn: inicioMolienda,
    terminaEn: inicioMolienda + TIEMPO_MOLIENDA,
    sonidoIniciado: false
  };

}


// --------------------------------------------------
// 5.19. ACTUALIZAR EL PROCESO DE MOLIENDA
// --------------------------------------------------

function actualizarMolienda() {

  // No hay nada que procesar.
  if (cafeEnMolienda === null) return;

  // Esperar hasta que llegue el momento de comenzar.
  if (millis() < cafeEnMolienda.empiezaEn) return;

  // Iniciar el sonido de molienda.
  if (!cafeEnMolienda.sonidoIniciado) {

    if (sonidoMoledora) {
      sonidoMoledora.play();
    }

    cafeEnMolienda.sonidoIniciado = true;
  }

  // Esperar hasta que termine el proceso.
  if (millis() < cafeEnMolienda.terminaEn) return;

  // Crear el café molido.
  cafesMolidos.push({

    x: SALIDA_MOLEDORA_X,
    y: SALIDA_MOLEDORA_Y,

    velocidadX: 0,
    velocidadY: 0,

    origen: cafeEnMolienda.origen,
    sala: 2,

    sinGravedad: true,
    arrastrando: false

  });

  // Detener el sonido de la moledora.
  if (sonidoMoledora && sonidoMoledora.isPlaying()) {
    sonidoMoledora.stop();
  }

  // Libera la máquina.
  cafeEnMolienda = null;

}

// --------------------------------------------------
// DA LA IMAGEN SEGÚN EL ORIGEN DEL CAFÉ
// --------------------------------------------------

  function obtenerImagenCafeMolido(origen) {
  
    if (origen === 1) return imagenCafeMolido1a;
    if (origen === 2) return imagenCafeMolido1b;
    if (origen === 3) return imagenCafeMolido1c;
  
    return null;
  
  }

// --------------------------------------------------
// 5.20. DIBUJAR EL CAFÉ MOLIDO
// --------------------------------------------------

function dibujarCafeMolido() {

  for (let cafe of cafesMolidos) {

    // Dibujar solamente el café de la sala actual.
    if (cafe.sala !== currentRoom) continue;

    // Obtener el sprite correspondiente a su origen.
    let imagenActual = obtenerImagenCafeMolido(cafe.origen);

    if (!imagenActual) continue;

    image(
      imagenActual,
      cafe.x - CAFE_MOLIDO_ANCHO / 2,
      cafe.y - CAFE_MOLIDO_ALTO / 2,
      CAFE_MOLIDO_ANCHO,
      CAFE_MOLIDO_ALTO
    );

  }

}

// --------------------------------------------------
// 5.21. ACTUALIZA LA FÍSICA DEL CAFÉ MOLIDO
// --------------------------------------------------

function actualizarCafeMolido() {

for (let cafe of cafesMolidos) {

    if (cafe.sala !== currentRoom) continue;

    // Si todavía no esta agarrado, permanece suspendido.
    if (cafe.sinGravedad) continue;

    // Si está siendo arrastrado, no aplicar gravedad.
    if (cafe.arrastrando) continue;

    // Aplicar gravedad.
    cafe.velocidadY += GRAVEDAD_CAFE;

    // Actualizar posición.
    cafe.x += cafe.velocidadX;
    cafe.y += cafe.velocidadY;

    // Reducir movimiento horizontal.
    cafe.velocidadX *= 0.98;

    // Comprobar colisión con el suelo.
    let bordeInferior =
      cafe.y + CAFE_MOLIDO_ALTO / 2;

    let dentroDelPiso =
      cafe.x + CAFE_MOLIDO_ANCHO / 2 >= PISO_X &&
      cafe.x - CAFE_MOLIDO_ANCHO / 2 <= PISO_X + PISO_ANCHO;

    if (
      dentroDelPiso &&
      bordeInferior >= PISO_Y &&
      cafe.velocidadY >= 0
    ) {

      cafe.y = PISO_Y - CAFE_MOLIDO_ALTO / 2;

      cafe.velocidadY = 0;

      cafe.velocidadX *= 0.85;

    }

  }

}


// --------------------------------------------------
// 5.22. SELECCIONAR CAFÉ MOLIDO
// --------------------------------------------------

function seleccionarCafeMolido() {

  // Revisar primero los últimos cafés dibujados.
  for (let i = cafesMolidos.length - 1; i >= 0; i--) {

    let cafe = cafesMolidos[i];
if (cafe.sala !== currentRoom) continue;
    let cursorSobreCafe =

      mouseX >= cafe.x - CAFE_MOLIDO_ANCHO / 2 &&
      mouseX <= cafe.x + CAFE_MOLIDO_ANCHO / 2 &&
      mouseY >= cafe.y - CAFE_MOLIDO_ALTO / 2 &&
      mouseY <= cafe.y + CAFE_MOLIDO_ALTO / 2;

    if (cursorSobreCafe) {

      cafeMolidoSeleccionado = cafe;

      cafe.arrastrando = true;

      // Al agarrarlo, deja de estar suspendido.
      cafe.sinGravedad = false;

      distanciaMolidoX = mouseX - cafe.x;
      distanciaMolidoY = mouseY - cafe.y;

      return true;

    }

  }

  return false;

}


// --------------------------------------------------
// 5.23. TRANSICIÓN DEL CAFÉ MOLIDO A LA TERCERA SALA
// --------------------------------------------------

// El café molido seleccionado permite avanzar de la sala 2 a la 3.
function comprobarTransicionCafeMolido() {

  // Solamente funciona en la segunda sala.
  if (currentRoom !== 2) return;

  // Debe existir un café molido que esté siendo arrastrado.
  if (!cafeMolidoSeleccionado) return;
  if (!cafeMolidoSeleccionado.arrastrando) return;

  // Zona de transición situada en el borde derecho.
  const anchoZona = 75;
  const altoZona = 400;
  const zonaX = width - anchoZona;
  const zonaY = height / 2 - altoZona / 2;

  // Comprobar si el café molido entró en la zona.
  const cafeEnZona =
    cafeMolidoSeleccionado.x >= zonaX &&
    cafeMolidoSeleccionado.x <= zonaX + anchoZona &&
    cafeMolidoSeleccionado.y >= zonaY &&
    cafeMolidoSeleccionado.y <= zonaY + altoZona;

  if (cafeEnZona) {
    startRoomTransition();
  }
}


// --------------------------------------------------
// 5.24. INTRODUCIR CAFÉ MOLIDO EN LA CAFETERA
// --------------------------------------------------

// Al entrar en la zona de la cafetera, el café desaparece
// y comienza el tiempo de preparación.
function comprobarEntradaCafetera() {

  // Esta interacción solamente funciona en la tercera sala.
  if (currentRoom !== 3) return;

  // No aceptar otro café si ya se está preparando o hay una taza.
  if (cafeEnPreparacion !== null) return;
  if (tazaCafe !== null) return;

  // Debe haber un café molido seleccionado.
  if (!cafeMolidoSeleccionado) return;

  // Comprobar que la imagen de la cafetera esté cargada.
  if (!imagenCafetera || !imagenCafetera.pixels.length) return;

  // Calcular el área donde se superponen ambos objetos.
  let izquierda = Math.max(
    cafeMolidoSeleccionado.x - CAFE_MOLIDO_ANCHO / 2,
    CAFETERA_X
  );

  let derecha = Math.min(
    cafeMolidoSeleccionado.x + CAFE_MOLIDO_ANCHO / 2,
    CAFETERA_X + CAFETERA_ANCHO
  );

  let arriba = Math.max(
    cafeMolidoSeleccionado.y - CAFE_MOLIDO_ALTO / 2,
    CAFETERA_Y
  );

  let abajo = Math.min(
    cafeMolidoSeleccionado.y + CAFE_MOLIDO_ALTO / 2,
    CAFETERA_Y + CAFETERA_ALTO
  );

  // Revisar los píxeles compartidos.
  for (let x = Math.floor(izquierda); x <= derecha; x++) {
    for (let y = Math.floor(arriba); y <= abajo; y++) {

      // Convertir la posición de pantalla a la posición dentro de la imagen original.
      let px = Math.floor(
        (x - CAFETERA_X) / CAFETERA_ANCHO * imagenCafetera.width
      );

      let py = Math.floor(
        (y - CAFETERA_Y) / CAFETERA_ALTO * imagenCafetera.height
      );

      let indice = (py * imagenCafetera.width + px) * 4;

      // Si el píxel es visible, hay contacto.
      if (imagenCafetera.pixels[indice + 3] > 200) {

        // Guardar el origen del café.
        const origenCafe = cafeMolidoSeleccionado.origen;

        // Eliminar el café molido de la lista.
        const indiceCafe = cafesMolidos.indexOf(cafeMolidoSeleccionado);

        if (indiceCafe !== -1) {
          cafesMolidos.splice(indiceCafe, 1);
        }

        // Liberar la selección.
        cafeMolidoSeleccionado = null;

        // Iniciar la preparación.
        let inicioPreparacion = millis();

        cafeEnPreparacion = {
          origen: origenCafe,
          empiezaEn: inicioPreparacion,
          terminaEn: inicioPreparacion + TIEMPO_PREPARACION
        };
  // Detener el sonido de arrastre de la bolsa.
  if (sonidoBolsa && sonidoBolsa.isPlaying()) {
    sonidoBolsa.stop();
  }
  // Sonido de preparación de la cafetera.
  if (sonidoCafetera && !sonidoCafetera.isPlaying()) {
    sonidoCafetera.play();
  }
        return;
      }

    }
  }

}


// --------------------------------------------------
// 5.25. ACTUALIZAR PREPARACIÓN DEL CAFÉ
// --------------------------------------------------

function actualizarPreparacionCafe() {

  if (cafeEnPreparacion === null) return;

  if (millis() < cafeEnPreparacion.terminaEn) return;

// Crear la taza terminada.
tazaCafe = {
  origen: cafeEnPreparacion.origen
};

// Registrar el café en el mueble.
cafesRegistrados[cafeEnPreparacion.origen - 1] = {
  origen: cafeEnPreparacion.origen
};
// Detener el sonido de la cafetera.
if (sonidoCafetera && sonidoCafetera.isPlaying()) {
  sonidoCafetera.stop();
}

// Campana al terminar el café.
if (sonidoBell) {
  sonidoBell.play();
}
// Finalizar la preparación.
cafeEnPreparacion = null;

}

// ==================================================
// 6. CONTROLES
// ==================================================

// Dibuja los dos iconos que permiten abrir configuraciones y la cruz para volver al menú.

function drawGameControls() {


  // ------------------------------------------------
  // 6.1. POSICIÓN Y DIMENSIONES
  // ------------------------------------------------

  // Posición horizontal del icono Configuraciones.
let settingsX = 40;

  // Posición horizontal del icono Volver al menú.
let exitX = 100;

  // Posición vertical de ambos iconos.
let iconY = 40;

  // Tamaño de los botones circulares.
  let iconSize = 44;


  // ------------------------------------------------
  // 6.2. ICONO CONFIGURACIONES
  // ------------------------------------------------

  // Dibuja el fondo circular.
  fill(45, 45, 50, 220);
  stroke(200);
  strokeWeight(1);

  ellipse(settingsX, iconY, iconSize, iconSize);

  // Dibuja el símbolo de engranaje.
  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(27);

  text("⚙", settingsX, iconY);


  // ------------------------------------------------
  // 6.3. ICONO VOLVER AL MENÚ
  // ------------------------------------------------

  // Dibuja el fondo circular.
  fill(110, 40, 40, 230);
  stroke(220);

  ellipse(exitX, iconY, iconSize, iconSize);

  // Dibuja la cruz.
  noStroke();
  fill(255);
  textSize(29);

  text("×", exitX, iconY - 2);

}



// ==================================================
// 7. ZONA DE TRANSICIÓN ENTRE ESCENAS
// ==================================================

// Dibuja el rectángulo transparente, sirve como zona de detección para avanzar.

function drawTransitionZone() {


  // Ancho de la zona de transición.
  let zoneWidth = 75;

  // Alto de la zona de transición.
  let zoneHeight = 400;

  // Posición horizontal: extremo derecho.
  let zoneX = width - zoneWidth;

  // Posición vertical: centro de la pantalla.
  let zoneY = height / 2 - zoneHeight / 2;


  // Color gris claro con transparencia.
  fill(220, 220, 220, 100);

  // Elimina el contorno.
  noStroke();

  // Dibuja el rectángulo.
  rect(zoneX, zoneY, zoneWidth, zoneHeight);

}



// ==================================================
// 8. TRANSICIÓN ENTRE ESCENAS
// ==================================================

// Realiza el desplazamiento horizontal entre dos fondos.

function drawRoomTransition() {


  // ------------------------------------------------
  // 8.1. CALCULAR EL PROGRESO
  // ------------------------------------------------

  // Tiempo transcurrido desde el inicio.
  let elapsed = millis() - roomTransitionStart;

  // Calcula el progreso de la animación entre 0 y 1.
  let progress = constrain(
    elapsed / roomTransitionDuration,
    0,
    1
  );

  // Distancia que se desplazaron las imágenes.
  let offset = progress * width;


  // ------------------------------------------------
  // 8.2. OBTENER LOS FONDOS
  // ------------------------------------------------

  // Obtiene el fondo de la escena actual.
  let currentBackground = getRoomBackground(currentRoom);

  // Obtiene el fondo de la siguiente escena.
  let nextBackground = getRoomBackground(targetRoom);


  // ------------------------------------------------
  // 8.3. DIBUJAR DESPLAZAMIENTO
  // ------------------------------------------------

  // Dibuja la escena actual saliendo hacia la izquierda.
  image(
    currentBackground,
    -offset,
    0,
    width,
    height
  );

  // Dibuja la siguiente escena entrando desde la derecha.
  image(
    nextBackground,
    width - offset,
    0,
    width,
    height
  );


  // ------------------------------------------------
  // 8.4. FINALIZAR TRANSICIÓN
  // ------------------------------------------------

  // Comprueba si la animación terminó.
  if (progress >= 1) {

    // Actualiza la escena actual.
    currentRoom = targetRoom;

    // Finaliza el desplazamiento.
    roomTransitioning = false;
  }

}



// ==================================================
// 9. INICIAR DESPLAZAMIENTO ENTRE ESCENAS
// ==================================================

// Prepara y comienza el viaje hacia la siguiente escena. Comprueba que exista y que su imagen esté cargada.

function startRoomTransition() {


  // Evita iniciar otra transición simultáneamente.
  if (roomTransitioning) return;

  // La transición 1 -> 2 requiere un grano seleccionado.
if (currentRoom === 1 && !granoSeleccionado) return;

// La transición 2 -> 3 requiere café molido seleccionado.
if (currentRoom === 2 && !cafeMolidoSeleccionado) return;

  // Comprueba si existe una siguiente escena.
  if (currentRoom >= 3) return;

  // Calcula el número de la siguiente escena.
  targetRoom = currentRoom + 1;

  // Comprueba que el fondo esté cargado.
  if (!getRoomBackground(targetRoom)) return;


// Trasladar el objeto (Grano/Molido) seleccionado a la siguiente sala.
if (currentRoom === 1 && granoSeleccionado) {

  granoSeleccionado.sala = targetRoom;

}

else if (currentRoom === 2 && cafeMolidoSeleccionado) {

  cafeMolidoSeleccionado.sala = targetRoom;

}
  // Registra el momento en que comienza la animación.
  roomTransitionStart = millis();

  // Activa el desplazamiento.
  roomTransitioning = true;

// Conserva el arrastre durante el cambio de sala.
// El grano sigue seleccionado y pegado al cursor.
}



// ==================================================
// 10. DA EL FONDO DE UNA ESCENA
// ==================================================

// Devuelve la imagen correspondiente al número de escena.

function getRoomBackground(room) {

  // Devuelve el fondo de la primera escena.
  if (room === 1) return B1Background;

  // Devuelve el fondo de la segunda escena.
  if (room === 2) return B2Background;

  // Devuelve el fondo de la tercera escena.
  if (room === 3) return B3Background;

  // Si el número no corresponde a ninguna escena, devuelve null. 
  return null;

}



// ==================================================
// 11. BOTONES
// ==================================================

// Dibuja una imagen como botón. Al mantener el cursor presionado encima, la imagen se reduce y se desplaza ligeramente. (Da la ilusion de ser presionado)

function drawImageButton(img, x, y, w, h) {


  // ------------------------------------------------
  // 11.1. DETECTAR EL CURSOR
  // ------------------------------------------------

  // Comprueba si el cursor está encima del botón.
  let hovering =
    mouseX > x &&
    mouseX < x + w &&
    mouseY > y &&
    mouseY < y + h;

  // Comprueba si el botón está siendo presionado.
  let pressed = hovering && mouseIsPressed;


  // ------------------------------------------------
  // 11.2. MODIFICAR DIMENSIONES
  // ------------------------------------------------

  // Tamaño original de la imagen.
  let currentWidth = w;
  let currentHeight = h;

  // Desplazamiento vertical.
  let offsetY = 0;

  // Si está presionado, reduce ligeramente su tamaño.
  if (pressed) {

    currentWidth = w * 0.97;
    currentHeight = h * 0.97;

    // Desplaza la imagen ligeramente hacia abajo.
    offsetY = 3;
  }


  // ------------------------------------------------
  // 11.3. DIBUJAR IMAGEN
  // ------------------------------------------------

  // Calcula la posición para mantenerla centrada.
  let drawX = x + (w - currentWidth) / 2;
  let drawY = y + (h - currentHeight) / 2 + offsetY;

  // Dibuja la imagen del botón.
  image(img, drawX, drawY, currentWidth, currentHeight);

}



// ==================================================
// 12. TRANSICIÓN ENTRE MENÚ Y JUEGO
// ==================================================

// Inicia el efecto de fundido para cambiar de pantalla. recibe como argumento el nombre de la pantalla de destino.

function startTransition(destination) {


  // Comprueba que no haya otra transición activa.
  if (transitioning) {
    return;
  }

  // Guarda la pantalla a la que queremos ir.
  targetScreen = destination;

  // Registra el momento de inicio.
  transitionStart = millis();

  // Activa la transición.
  transitioning = true;

}



// ==================================================
// 13. DIBUJAR TRANSICIÓN ENTRE PANTALLAS
// ==================================================

// Realiza un fundido a negro. Cambia de pantalla cuando llega a la oscuridad máxima y después vuelve a mostrar la nueva pantalla.

function drawTransition() {

  // Tiempo transcurrido desde el inicio.
  let elapsed = millis() - transitionStart;

  // Calcula la mitad de la duración.
  let halfDuration = transitionDuration / 2;

  // Variable que controla la oscuridad.
  let transparencia;

  // PRIMERA MITAD: OSCURECER.
  if (elapsed < halfDuration) {

    transparencia = map(
      elapsed,
      0,
      halfDuration,
      0,
      255
    );

  } else {

    // SEGUNDA MITAD: CAMBIAR Y ACLARAR.
    currentScreen = targetScreen;

    transparencia = map(
      elapsed,
      halfDuration,
      transitionDuration,
      255,
      0
    );
  }

  // Limitar la transparencia.
  transparencia = constrain(transparencia, 0, 255);

  // Dibujar la capa oscura.
  noStroke();
  fill(0, transparencia);
  rect(0, 0, width, height);

  // Finalizar transición.
  if (elapsed >= transitionDuration) {
    transitioning = false;
  }

}



// ==================================================
// 14. VENTANA DE CONFIGURACIONES
// ==================================================

// Estas funciones permiten abrir, cerrar y dibujar la ventana de configuraciones. Funcionan tanto desde el menú como desde el juego.


// --------------------------------------------------
// 14.1. ABRIR CONFIGURACIONES
// --------------------------------------------------

function openSettings() {

  // Activa la ventana de configuraciones.
  settingsOpen = true;

  // Elimina cualquier mensaje anterior de Salida.
  exitMessageUntil = 0;

}


// --------------------------------------------------
// 14.2. CERRAR CONFIGURACIONES
// --------------------------------------------------

function closeSettings() {

  // Desactiva la ventana.
  settingsOpen = false;
  ajustandoVolumen = false;
  ajustandoBrillo = false;
  barraAudioSeleccionada = "";
}

// --------------------------------------------------
// 14.2.1. APLICAR VOLUMEN GENERAL Y DE SONIDOS
// --------------------------------------------------

function aplicarVolumenAudio() {

  // Volumen de la música.
  if (musicaCafetera) {
    musicaCafetera.amp(
      volumenMusica * volumenGeneral,
      0.08
    );
  }

  // Volumen de los efectos de sonido.
  let sonidos = [
    sonidoSaco,
    sonidoGranosCafe,
    sonidoEntradaMoledora,
    sonidoMoledora,
    sonidoBolsa,
    sonidoCafetera,
    sonidoBell
  ];

  for (let sonido of sonidos) {

    if (sonido) {
      sonido.amp(
        volumenSonidos * volumenGeneral,
        0.08
      );
    }

  }

}
// --------------------------------------------------
// 14.3. DIBUJAR CONFIGURACIONES
// --------------------------------------------------


function drawSettingsWindow() {

  // Oscurecer el fondo.
  fill(45, 32, 22, 170);
  noStroke();
  rect(0, 0, width, height);

  // Dimensiones de la ventana.
  let windowWidth = 650;
  let windowHeight = 570;

  let windowX = width / 2 - windowWidth / 2;
  let windowY = height / 2 - windowHeight / 2;

  // Panel principal.
  fill(232, 216, 185);
  stroke(121, 88, 60);
  strokeWeight(3);
  rect(windowX, windowY, windowWidth, windowHeight, 12);

  // Borde interior.
  noFill();
  stroke(190, 160, 120);
  strokeWeight(1);
  rect(
    windowX + 10,
    windowY + 10,
    windowWidth - 20,
    windowHeight - 20,
    8
  );

  // Título.
  noStroke();
  fill(75, 53, 36);
  textAlign(CENTER, CENTER);
  textSize(32);
  text("CONFIGURACIONES", width / 2, windowY + 45);

  // Separador.
  stroke(170, 137, 98);
  line(
    windowX + 65,
    windowY + 85,
    windowX + windowWidth - 65,
    windowY + 85
  );

  // ================================================
  // AUDIO
  // ================================================

  noStroke();
  fill(75, 53, 36);
  textAlign(LEFT, CENTER);
  textSize(25);
  text("Audio", windowX + 65, windowY + 120);

  // Volumen general.
  textSize(21);
  text("Volumen General", windowX + 65, windowY + 165);

  dibujarBarraConfiguracion(
    240, windowY + 195, 360, volumenGeneral
  );

  textAlign(RIGHT, CENTER);
  textSize(17);
  text(
    round(volumenGeneral * 100) + "%",
    windowX + windowWidth - 65,
    windowY + 195
  );

  // Música.
  textAlign(LEFT, CENTER);
  textSize(21);
  text("Música", windowX + 65, windowY + 240);

  dibujarBarraConfiguracion(
    240, windowY + 270, 360,
    volumenMusica / VOLUMEN_MUSICA
  );

  textAlign(RIGHT, CENTER);
  textSize(17);
  text(
    round((volumenMusica / VOLUMEN_MUSICA) * 100) + "%",
    windowX + windowWidth - 65,
    windowY + 270
  );

  // Sonidos.
  textAlign(LEFT, CENTER);
  textSize(21);
  text("Sonidos", windowX + 65, windowY + 315);

  dibujarBarraConfiguracion(
    240, windowY + 345, 360, volumenSonidos
  );

  textAlign(RIGHT, CENTER);
  textSize(17);
  text(
    round(volumenSonidos * 100) + "%",
    windowX + windowWidth - 65,
    windowY + 345
  );

  // Separador entre audio y pantalla.
  stroke(170, 137, 98);
  line(
    windowX + 65,
    windowY + 390,
    windowX + windowWidth - 65,
    windowY + 390
  );

  // ================================================
  // PANTALLA
  // ================================================

  noStroke();
  fill(75, 53, 36);
  textAlign(LEFT, CENTER);
  textSize(25);
  text("Pantalla", windowX + 65, windowY + 425);

  textSize(21);
  text("Brillo de pantalla", windowX + 65, windowY + 465);

  dibujarBarraConfiguracion(
    240, windowY + 495, 360, brilloPantalla
  );

  textAlign(RIGHT, CENTER);
  textSize(17);
  text(
    round(brilloPantalla * 100) + "%",
    windowX + windowWidth - 65,
    windowY + 495
  );

  // Instrucción para cerrar.
  textAlign(CENTER, CENTER);
  textSize(17);
  fill(110, 83, 57);
  text(
    "Presiona ESC para volver",
    width / 2,
    windowY + 545
  );

}



// --------------------------------------------------
// DIBUJAR UNA BARRA DE CONFIGURACIÓN
// --------------------------------------------------

function dibujarBarraConfiguracion(x, y, ancho, valor) {

  // Fondo de la barra.
  noStroke();
  fill(190, 169, 137);
  rect(x, y - 5, ancho, 10, 5);

  // Parte rellenada.
  fill(121, 88, 60);
  rect(x, y - 5, ancho * valor, 10, 5);

  // Indicador circular.
  fill(91, 63, 41);
  stroke(232, 216, 185);
  strokeWeight(2);

  ellipse(
    x + ancho * valor,
    y,
    23,
    23
  );

}


// --------------------------------------------------
// ACTUALIZA LAs CONFIGURACIONES
// --------------------------------------------------

function actualizarBarraConfiguracion(posicionX, tipo) {

  let inicioX = 240;
  let ancho = 360;

  let valor = constrain(
    (posicionX - inicioX) / ancho,
    0,
    1
  );

  // Volumen general.
  if (tipo === "general") {

    volumenGeneral = valor;
    aplicarVolumenAudio();

  }

  // Música.
  else if (tipo === "volumen") {

    volumenMusica = valor * VOLUMEN_MUSICA;
    aplicarVolumenAudio();

  }

  // Efectos de sonido.
  else if (tipo === "sonidos") {

    volumenSonidos = valor;
    aplicarVolumenAudio();

  }

  // Brillo.
  else if (tipo === "brillo") {

    brilloPantalla = valor;

  }

}

// ==================================================
// 15. CONFIRMACIÓN PARA VOLVER AL MENÚ
// ==================================================

// Dibuja la ventana emergente que pregunta si queremos abandonar el juego y volver al menú principal.

function drawReturnConfirmation() {


  // ------------------------------------------------
  // 15.1. OSCURECER FONDO
  // ------------------------------------------------

  // Dibuja una capa oscura sobre toda la pantalla.
  fill(0, 0, 0, 190);
  noStroke();

  rect(0, 0, width, height);


  // ------------------------------------------------
  // 15.2. PANEL PRINCIPAL
  // ------------------------------------------------

  // Dimensiones de la ventana.
  let panelWidth = 430;
  let panelHeight = 210;

  // Posición centrada.
  let panelX = width / 2 - panelWidth / 2;
  let panelY = height / 2 - panelHeight / 2;

  // Dibuja el panel.
  fill(40, 40, 45);
  stroke(190);
  strokeWeight(2);

  rect(panelX, panelY, panelWidth, panelHeight);


  // ------------------------------------------------
  // 15.3. PREGUNTA
  // ------------------------------------------------

  noStroke();
  fill(255);

  textAlign(CENTER, CENTER);
  textSize(27);

  text(
    "¿Volver al Menu?",
    width / 2,
    panelY + 55
  );


  // ------------------------------------------------
  // 15.4. DIMENSIONES DE LOS BOTONES
  // ------------------------------------------------

  let buttonWidth = 120;
  let buttonHeight = 48;

  // Posición del botón SÍ.
  let yesX = width / 2 - 140;

  // Posición del botón NO.
  let noX = width / 2 + 20;

  // Posición vertical de ambos botones.
  let buttonY = panelY + 115;


  // ------------------------------------------------
  // 15.5. BOTÓN SÍ
  // ------------------------------------------------

  fill(55, 115, 65);
  noStroke();

  rect(yesX, buttonY, buttonWidth, buttonHeight);

  fill(255);
  textSize(21);

  text(
    "SI",
    yesX + buttonWidth / 2,
    buttonY + buttonHeight / 2
  );


  // ------------------------------------------------
  // 15.6. BOTÓN NO
  // ------------------------------------------------

  fill(130, 50, 50);

  rect(noX, buttonY, buttonWidth, buttonHeight);

  fill(255);

  text(
    "NO",
    noX + buttonWidth / 2,
    buttonY + buttonHeight / 2
  );

}



// ==================================================
// 16. MENSAJE DEL BOTÓN EXIT
// ==================================================

// Muestra un mensaje indicando que no se puede salir porque el juego está ejecutándose en una versión web. Haciendolo totalmente inecesario desde un inicio. Xd

function drawExitMessage() {


  // Dibuja el fondo del mensaje.
  rectMode(CENTER);

  fill(0, 0, 0, 220);
  noStroke();

  rect(width / 2, height - 55, 600, 60);


  // Dibuja el texto.
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(20);

  text(
    "Esta es una version de Web, no se puede salir",
    width / 2,
    height - 55
  );


  // Restablece el modo de rectángulo.
  rectMode(CORNER);

}



// ==================================================
// 17. DETECCIÓN DE CLICS
// ==================================================

// Esta función detecta los clics del ratón. Comprueba primero las ventanas emergentes, después los controles del juego y finalmente los botones del menú.

function mousePressed() {
  // --------------------------------------------------
// INICIO DESDE LA PANTALLA DE CARGA
// --------------------------------------------------

if (currentScreen === "loading") {
  if (!cargaCompleta) return;

  currentScreen = "menu";

  return;  // Evita que el clic active lo botones sin querer.
}
  
// Iniciar la música con el primer clic del usuario.
if (!musicaIniciada && musicaLista && musicaCafetera) {

  musicaIniciada = true;

  // Desbloquear el audio del navegador.
  userStartAudio();

  // Comienza en silencio.
  musicaCafetera.amp(0);

  // Activar la reproducción en bucle.
  musicaCafetera.loop(true);

  // Iniciar la reproducción.
  musicaCafetera.start();

  // Aumentar gradualmente el volumen.
musicaCafetera.amp(
  volumenMusica * volumenGeneral,
  FUNDIDO_MUSICA
);

}

  // ------------------------------------------------
  // 17.1. BLOQUEAR CLICS DURANTE TRANSICIONES
  // ------------------------------------------------

  // Evita interacciones mientras cambia la pantalla o mientras nos desplazamos entre escenas.

if (transitioning || roomTransitioning) {
  return;
}


// --------------------------------------------------
// 17.2. VENTANA DE INFORMACIÓN DEL CAFÉ
// --------------------------------------------------

if (ventanaCafeOpen) {

  // Volver a la primera sala.
  if (
    mouseX >= 215 && mouseX <= 445 &&
    mouseY >= 510 && mouseY <= 565
  ) {

    ventanaCafeOpen = false;
// Si la información vino del mueble, regresar a la pantalla sin cambiar de sala.
if (consultaDesdeMueble) {
  consultaDesdeMueble = false;
  cafeConsultado = null;
  return;
}
    currentRoom = 1;

    // Cerrar solamente la preparación terminada. Los granos y cafés molidos restantes se conservan para poder preparar también los cafés de los otros sacos.
    
    cafeMolidoSeleccionado = null;
    cafeEnPreparacion = null;
    tazaCafe = null;

    // Los tres sacos conservan su estado de abiertos/cerrados.
    return;
  }

  // Volver al menú.
  if (
    mouseX >= 555 && mouseX <= 785 &&
    mouseY >= 510 && mouseY <= 565
  ) {

    ventanaCafeOpen = false;
    settingsOpen = false;
    confirmMenuOpen = false;

    currentScreen = "menu";
    currentRoom = 1;

    sacosAbiertos = [false, false, false];
    granosCafe1 = [];
    granoSeleccionado = null;

    cafesMolidos = [];
    cafeMolidoSeleccionado = null;
    cafeEnMolienda = null;

    cafeEnPreparacion = null;
    tazaCafe = null;

    exitMessageUntil = 0;
    return;
  }

  // No permitir otros clics mientras esté abierta.
  return;
}
  // ------------------------------------------------
  // 17.3. VENTANA DE CONFIRMACIÓN
  // ------------------------------------------------

  if (confirmMenuOpen) {


    // Posición de los botones.
    let yesX = width / 2 - 140;
    let noX = width / 2 + 20;

    let buttonY = height / 2 + 10;

    let buttonWidth = 120;
    let buttonHeight = 48;


    // ----------------------------------------------
    // BOTÓN SÍ: VOLVER AL MENÚ 
    // ----------------------------------------------
  // Reinicia todo, basicamente.
    if (
      mouseX >= yesX &&
      mouseX <= yesX + buttonWidth &&
      mouseY >= buttonY &&
      mouseY <= buttonY + buttonHeight
    ) {

      // Cierra las ventanas.
      confirmMenuOpen = false;
      settingsOpen = false;

      // Vuelve al menú principal.
      currentScreen = "menu";

      // Reinicia la posición del juego.
      currentRoom = 1;

// Reinicia los tres sacos y todos sus granos.
sacosAbiertos = [false, false, false];
granosCafe1 = [];
granoSeleccionado = null;

// Reinicia el café molido.
cafesMolidos = [];
cafeMolidoSeleccionado = null;

      // Reiniciar cafetera y taza.
cafeEnPreparacion = null;
tazaCafe = null;
ventanaCafeOpen = false;
      // Reiniciar el mueble de cafés.
cafesRegistrados = [null, null, null];
cafeConsultado = null;
muebleAbierto = false;
consultaDesdeMueble = false;

// Reiniciar el mueble de cafés.
cafesRegistrados = [null, null, null];
cafeConsultado = null;
muebleAbierto = false;
consultaDesdeMueble = false;
      
// Reiniciar el mueble de cafés.
cafesRegistrados = [null, null, null];
cafeConsultado = null;
muebleAbierto = false;
consultaDesdeMueble = false;
      
// Cancela cualquier molienda pendiente.
cafeEnMolienda = null;

      // Limpia los mensajes.
      exitMessageUntil = 0;

      // Finaliza cualquier arrastre.
      return;
    }


    // ----------------------------------------------
    // BOTÓN NO: CONTINUAR EN EL JUEGO
    // ----------------------------------------------

    if (
      mouseX >= noX &&
      mouseX <= noX + buttonWidth &&
      mouseY >= buttonY &&
      mouseY <= buttonY + buttonHeight
    ) {

      // Cierra solamente la confirmación.
      confirmMenuOpen = false;

      // Continúa en la escena actual.
      return;
    }


    // Impide interactuar con el fondo de la ventana.
    return;
  }

  
// 17.4. VENTANA DE CONFIGURACIONES
// --------------------------------------------------

if (settingsOpen) {

  const windowWidth = 650;
  const windowHeight = 570;
  const windowX = width / 2 - windowWidth / 2;
  const windowY = height / 2 - windowHeight / 2;

  // Cerrar si el clic ocurre fuera del panel.
  const outsideWindow =
    mouseX < windowX ||
    mouseX > windowX + windowWidth ||
    mouseY < windowY ||
    mouseY > windowY + windowHeight;

  if (outsideWindow) {
    closeSettings();
    return;
  }

  const sliderXMin = 230;
  const sliderXMax = 610;

  // Volumen general.
  if (
    mouseX >= sliderXMin &&
    mouseX <= sliderXMax &&
    abs(mouseY - (windowY + 195)) <= 20
  ) {
    ajustandoVolumen = true;
    ajustandoBrillo = false;
    barraAudioSeleccionada = "general";
    actualizarBarraConfiguracion(mouseX, barraAudioSeleccionada);
    return;
  }

  // Música.
  if (
    mouseX >= sliderXMin &&
    mouseX <= sliderXMax &&
    abs(mouseY - (windowY + 270)) <= 20
  ) {
    ajustandoVolumen = true;
    ajustandoBrillo = false;
    barraAudioSeleccionada = "volumen";
    actualizarBarraConfiguracion(mouseX, barraAudioSeleccionada);
    return;
  }

  // Efectos de sonido.
  if (
    mouseX >= sliderXMin &&
    mouseX <= sliderXMax &&
    abs(mouseY - (windowY + 345)) <= 20
  ) {
    ajustandoVolumen = true;
    ajustandoBrillo = false;
    barraAudioSeleccionada = "sonidos";
    actualizarBarraConfiguracion(mouseX, barraAudioSeleccionada);
    return;
  }

  // Brillo de pantalla.
  if (
    mouseX >= sliderXMin &&
    mouseX <= sliderXMax &&
    abs(mouseY - (windowY + 495)) <= 20
  ) {
    ajustandoBrillo = true;
    ajustandoVolumen = false;
    barraAudioSeleccionada = "";
    actualizarBarraConfiguracion(mouseX, "brillo");
    return;
  }

  // Evitar que el clic interactúe con el juego.
  return;
}


  // ------------------------------------------------
  // 17.5. CONTROLES DEL JUEGO
  // ------------------------------------------------

  if (currentScreen === "game") {
// Detectar los controles superiores.
let settingsX = 40;
let exitX = 100;
let iconY = 40;
let iconRadius = 25;

// Configuraciones.
if (dist(mouseX, mouseY, settingsX, iconY) < iconRadius) {
  openSettings();
  return;
}

// Volver al menú.
if (dist(mouseX, mouseY, exitX, iconY) < iconRadius) {
  confirmMenuOpen = true;
  return;
}
    
// --------------------------------------------------
// INTERACCIÓN CON EL MUEBLE
// --------------------------------------------------

// Abrir el mueble al hacer clic en la pestaña.
if (!muebleAbierto) {

  if (
    mouseX >= 950 && mouseX <= 1000 &&
    mouseY >= 0 && mouseY <= 156
  ) {
    muebleAbierto = true;
    return;
  }

}

// Si está abierto, comprobar las banderas.
else {

  // Posiciones de las tres banderas.
  const banderas = [
    { x1: 476, x2: 632, origen: 1 },
    { x1: 654, x2: 808, origen: 2 },
    { x1: 831, x2: 983, origen: 3 }
  ];

  for (let bandera of banderas) {

    if (
      mouseX >= bandera.x1 &&
      mouseX <= bandera.x2 &&
      mouseY >= 10 &&
      mouseY <= 139
    ) {

      // Solo permitir consultar cafés preparados.
      let cafe = cafesRegistrados[bandera.origen - 1];

      if (cafe !== null) {
        cafeConsultado = cafe;
        consultaDesdeMueble = true;
        ventanaCafeOpen = true;
      }

      return;
    }

  }

  // Clic en la pestaña: cerrar el mueble.
  if (
    mouseX >= 950 && mouseX <= 1000 &&
    mouseY >= 0 && mouseY <= 156
  ) {
    muebleAbierto = false;
    return;
  }

  // Cualquier otro clic cierra el mueble.
  muebleAbierto = false;
  return;

}
// --------------------------------------------------
// ABRIR INFORMACIÓN DE LA TAZA
// --------------------------------------------------

if (
  currentRoom === 3 &&
  tazaCafe !== null &&
  mouseX >= TAZA_X &&
  mouseX <= TAZA_X + TAZA_ANCHO &&
  mouseY >= TAZA_Y &&
  mouseY <= TAZA_Y + TAZA_ALTO
  
) {
cafeConsultado = tazaCafe;
consultaDesdeMueble = false;
  ventanaCafeOpen = true;
  return;

}


  


    // ----------------------------------------------
    // INTERACCIÓN CON LOS SACOS Y SUS GRANOS
    // ----------------------------------------------


// En la primera sala podemos abrir cualquiera de los tres sacos. Cada uno solamente puede abrirse una vez.
if (currentRoom === 1) {

  for (let saco of SACOS) {

    let indiceSaco = saco.origen - 1;

    if (
      !sacosAbiertos[indiceSaco] &&
      estaSobreSaco(saco.origen)
    ) {

      abrirSaco(saco.origen);
      return;

    }

  }

}

// En la primera y segunda sala se pueden seleccionar granos procedentes de cualquiera de los tres sacos.
if (
  (currentRoom === 1 || currentRoom === 2) &&
  granosCafe1.length > 0 &&
  seleccionarGranoCafe1()
) {

  return;

}
    
// Seleccionar café molido en la segunda o tercera sala.
if (
  (currentRoom === 2 || currentRoom === 3) &&
  seleccionarCafeMolido()
) {

  return;

}
    // No se permite un arrastre genérico. Solamente los granos de café pueden ser arrastrados.
    granoSeleccionado = null;

    return;
  }

  // ------------------------------------------------
  // 17.6. BOTONES DEL MENÚ PRINCIPAL
  // ------------------------------------------------

  if (currentScreen === "menu") {

    // Dimensiones de los botones.
    let buttonWidth = 250;
    let buttonHeight = 65;

    // Separación entre botones.
    let spacing = 20;

    // Posición horizontal.
    let buttonX = width / 2 - buttonWidth / 2;

    // Posición vertical inicial.
    let startY = 350;


    // ----------------------------------------------
    // BOTÓN START
    // ----------------------------------------------

    if (
      mouseX >= buttonX &&
      mouseX <= buttonX + buttonWidth &&
      mouseY >= startY &&
      mouseY <= startY + buttonHeight
    ) {

 // Iniciar el tutorial solamente la primera vez. (Entrando por el menu)
if (!tutorialYaIniciado) {

  tutorialActivo = true;
  tutorialYaIniciado = true;
  tutorialCompletado = false;
  pasoTutorial = 1;

}

// Inicia la transición hacia el juego.
startTransition("game");

return;
    }


    // ----------------------------------------------
    // BOTÓN CONFIGURACIONES
    // ----------------------------------------------

    let configY = startY + buttonHeight + spacing;

    if (
      mouseX >= buttonX &&
      mouseX <= buttonX + buttonWidth &&
      mouseY >= configY &&
      mouseY <= configY + buttonHeight
    ) {

      // Abre la ventana de configuraciones.
      openSettings();

      return;
    }


    // ----------------------------------------------
    // BOTÓN EXIT
    // ----------------------------------------------

    let exitY = startY + (buttonHeight + spacing) * 2;

    if (
      mouseX >= buttonX &&
      mouseX <= buttonX + buttonWidth &&
      mouseY >= exitY &&
      mouseY <= exitY + buttonHeight
    ) {

      // Muestra el mensaje durante 3 segundos.
      exitMessageUntil = millis() + 3000;

      return;
    }

  }

}


// ==================================================
// 18. ARRASTRE DE OBJETOS
// ==================================================


function mouseDragged() {

// Configuraciones: Si la ventana de configuraciones está abierta, comprobar si se esta arrastrando alguna barra de Conf.

if (settingsOpen) {

  if (ajustandoVolumen) {

    // Identifica qué barra se esta arrastrando.
    if (barraAudioSeleccionada !== "") {
      actualizarBarraConfiguracion(
        mouseX,
        barraAudioSeleccionada
      );
    }

  }

  if (ajustandoBrillo) {
    actualizarBarraConfiguracion(mouseX, "brillo");
  }

  return;

}

// Bloquear los demás arrastres cuando hay ventanas abiertas.
if (confirmMenuOpen || ventanaCafeOpen) return;

  if (currentScreen !== "game") return;

  if (transitioning) return;


  // ------------------------------------------------
  // ARRASTRAR GRANOS DE CAFÉ
  // ------------------------------------------------

// Permite arrastrar granos y café molido entre las salas.
  
  if (granoSeleccionado && granoSeleccionado.arrastrando) {
// Sonido mientras arrastramos granos.
if (sonidoGranosCafe && !sonidoGranosCafe.isPlaying()) {
  sonidoGranosCafe.play();
}
    granoSeleccionado.x = mouseX - distanciaGranoX;
    granoSeleccionado.y = mouseY - distanciaGranoY;

    // En la primera sala, comprobar el paso a la segunda.
    if (currentRoom === 1 && !roomTransitioning) {

      comprobarTransicionCafe1();

    }

    // En la segunda sala, comprobar si entró en la Moledora.
    else if (currentRoom === 2 && !roomTransitioning) {

      comprobarEntradaMoledora();

    }

    return;

  }


  // ------------------------------------------------
  // ARRASTRAR CAFÉ MOLIDO
  // ------------------------------------------------

 if (
  cafeMolidoSeleccionado &&
  cafeMolidoSeleccionado.arrastrando
) {
// Sonido mientras arrastramos la bolsa.
if (sonidoBolsa && !sonidoBolsa.isPlaying()) {
  sonidoBolsa.play();
}
  cafeMolidoSeleccionado.x = mouseX - distanciaMolidoX;
  cafeMolidoSeleccionado.y = mouseY - distanciaMolidoY;

  // Pasar de la segunda a la tercera sala.
  if (currentRoom === 2 && !roomTransitioning) {
    comprobarTransicionCafeMolido();
  }

  // Introducir el café molido en la cafetera.
  else if (currentRoom === 3 && !roomTransitioning) {
    comprobarEntradaCafetera();
  }

}

}



// ==================================================
// 19. LIBERAR OBJETOS
// ==================================================


function mouseReleased() {
  
  // Finalizar el arrastre de las barras de configuración.
  if (ajustandoVolumen || ajustandoBrillo) {

    ajustandoVolumen = false;
    ajustandoBrillo = false;
barraAudioSeleccionada = "";
    return;
  }
  
  // Soltar grano de café. Finaliza el arrastre y cae.
  if (granoSeleccionado) {

    granoSeleccionado.arrastrando = false;

    granoSeleccionado = null;

  }

  // Soltar café molido.
  if (cafeMolidoSeleccionado) {

    cafeMolidoSeleccionado.arrastrando = false;

    cafeMolidoSeleccionado = null;

  }
// Detener el sonido de los granos.
if (sonidoGranosCafe && sonidoGranosCafe.isPlaying()) {
  sonidoGranosCafe.stop();
}

// Detener el sonido de la bolsa.
if (sonidoBolsa && sonidoBolsa.isPlaying()) {
  sonidoBolsa.stop();
}
  // Finalizar arrastre.
}



// ==================================================
// 20. CONTROLES DEL TECLADO
// ==================================================

// Detecta las teclas utilizadas para cerrar ventanas.

function keyPressed() {
  
// La ventana del café solamente se cierra con sus botones.
if (ventanaCafeOpen) return;

  // ------------------------------------------------
  // 20.1. CERRAR CONFIRMACIÓN
  // ------------------------------------------------

  // ESC cierra la confirmación para volver al menú.
  if (key === "Escape" && confirmMenuOpen) {

    confirmMenuOpen = false;

    return;
  }


  // ------------------------------------------------
  // 20.2. CERRAR CONFIGURACIONES
  // ------------------------------------------------

  // ESC cierra la ventana de configuraciones.
  if (key === "Escape" && settingsOpen) {

    closeSettings();
  }

}

// ==================================================
// 21. INFORMACIÓN DEL CAFÉ
// ==================================================


function dibujarVentanaCafe() {

  if (cafeConsultado === null) return;

  // Obtener la información según el origen.
  let datos = informacionCafes[cafeConsultado.origen - 1];

  // Fondo oscuro.
  fill(0, 0, 0, 170);
  noStroke();
  rect(0, 0, width, height);

  // Ventana principal.
  fill(235, 225, 205, 245);
  stroke(70, 45, 25);
  strokeWeight(3);
  rect(170, 100, 660, 500, 12);

  noStroke();
  fill(45, 35, 25);
  textAlign(CENTER, CENTER);

  // Título.
  textSize(25);
  text("Información del café", width / 2, 140);

  // Nombre del café.
  textSize(21);
  text(datos.titulo, width / 2, 185);

  // Seleccionar la imagen correspondiente.
  let imagenInfoActual = null;

  if (cafeConsultado.origen === 1) {
    imagenInfoActual = imagenInfoCafe1;
  } else if (cafeConsultado.origen === 2) {
    imagenInfoActual = imagenInfoCafe2;
  } else if (cafeConsultado.origen === 3) {
    imagenInfoActual = imagenInfoCafe3;
  }

  // Dibujar imagen.
  if (imagenInfoActual) {
    imageMode(CENTER);
    image(imagenInfoActual, width / 2, 250, 190, 100);
    imageMode(CORNER);
  }

  // Dibujar los campos de información.
  let campos = [
    ["Origen:", datos.origen],
    ["Perfil:", datos.perfil],
    ["Aroma:", datos.aroma],
    ["Sabor:", datos.sabor],
    ["Acidez:", datos.acidez],
    ["Cuerpo:", datos.cuerpo],
    ["Dulzor:", datos.dulzor],
    ["Final:", datos.final],
    ["Notas:", datos.notas]
  ];

  textAlign(LEFT, TOP);
  textSize(13);
  fill(55, 45, 35);

  let y = 310;

  for (let campo of campos) {

    // Etiqueta en negrita.
    textStyle(BOLD);
    text(campo[0], 215, y);

    // Información normal.
    textStyle(NORMAL);
    text(campo[1], 300, y, 480, 18);

    y += 19;
  }

  // Descripción.
  textStyle(BOLD);
  textSize(14);
  text("Descripción:", 215, 485);

  textStyle(ITALIC);
  textSize(13);
  text(datos.descripcion, 310, 485, 465, 35);

  // Botón para regresar a la primera sala.
  fill(105, 75, 45);
  rect(215, 535, 230, 45, 8);

  fill(255);
  textStyle(NORMAL);
  textAlign(CENTER, CENTER);
  textSize(16);
  text("Volver a la sala 1", 330, 557);

  // Botón para regresar al menú.
  fill(105, 75, 45);
  rect(555, 535, 230, 45, 8);

  fill(255);
  text("Volver al menú", 670, 557);
}

  // ==================================================
// 22. MUEBLE DE CAFÉS
// ==================================================

function dibujarMueble() {

  // Si está abierto, muestra los tres cafés.
  if (muebleAbierto) {

    if (imagenMueble) {
      image(
        imagenMueble,
        MUEBLE_X,
        MUEBLE_Y,
        MUEBLE_ANCHO,
        MUEBLE_ALTO
      );
    }
// Mostrar las tazas de los cafés preparados.
if (imagenTCafe) {

  // Los Centros de las tres banderas.
  let posicionesTazas = [
    { x: 554, y: 75 },
    { x: 731, y: 75 },
    { x: 907, y: 75 }
  ];

  // Dibujar las tazas centradas.
  imageMode(CENTER);

  for (let i = 0; i < cafesRegistrados.length; i++) {

    if (cafesRegistrados[i] !== null) {

      image(
        imagenTCafe,
        posicionesTazas[i].x,
        posicionesTazas[i].y,
        100,
        100
      );

    }

  }

  imageMode(CORNER);
}
  }

  // Si está cerrado, comprobar si el mouse está encima.
  else {

    let mouseSobreMueble =
      mouseX >= 950 &&
      mouseX <= 1000 &&
      mouseY >= MUEBLE_Y &&
      mouseY <= MUEBLE_Y + MUEBLE_ALTO;

    // Cambiar la imagen según la posición del cursor. Para que se mueba al acercarse.
    let imagenActual = mouseSobreMueble
      ? imagenMuebleC
      : imagenMuebleB;

    if (imagenActual) {
      image(
        imagenActual,
        MUEBLE_X,
        MUEBLE_Y,
        MUEBLE_ANCHO,
        MUEBLE_ALTO
      );
    }

  }

}


// ==================================================
// 23. TUTORIAL
// ==================================================

// Comprueba cuándo debe avanzar cada instrucción.

function actualizarTutorial() {

  if (!tutorialActivo || tutorialCompletado) return;

  // PASO 1: abrir un saco.
  if (
    pasoTutorial === 1 &&
    sacosAbiertos.some(abierto => abierto)
  ) {

    pasoTutorial = 2;

  }

  // PASO 2: llegar a la segunda sala.
  else if (
    pasoTutorial === 2 &&
    currentRoom === 2 &&
    !roomTransitioning
  ) {

    pasoTutorial = 3;

  }

  // PASO 3: introducir el grano en la moledora.
  else if (
    pasoTutorial === 3 &&
    cafeEnMolienda !== null
  ) {

    pasoTutorial = 4;

  }

  // PASO 4: terminar la molienda y pasar a la tercera sala.
  else if (
    pasoTutorial === 4 &&
    cafesMolidos.length > 0 &&
    cafeEnMolienda === null &&
    currentRoom === 3
  ) {

    pasoTutorial = 5;

  }

  // PASO 5: introducir el café molido en la cafetera.
  else if (
    pasoTutorial === 5 &&
    cafeEnPreparacion !== null
  ) {

    pasoTutorial = 6;

  }

  // PASO 6: hacer clic en el café terminado.
  else if (
    pasoTutorial === 6 &&
    ventanaCafeOpen
  ) {

    tutorialCompletado = true;
    tutorialActivo = false;

  }

}


// --------------------------------------------------
// DIBUJAR LOS CARTELES
// --------------------------------------------------

function dibujarTutorial() {

  if (!tutorialActivo || tutorialCompletado) return;

  // No mostrar carteles durante transiciones o ventanas.
  if (
    transitioning ||
    roomTransitioning ||
    settingsOpen ||
    confirmMenuOpen ||
    ventanaCafeOpen
  ) return;

  let mensaje = "";
  let x = 0;
  let y = 0;
  let ancho = 0;

  // Elegir mensaje y posición según el paso.
  switch (pasoTutorial) {

    case 1:

      mensaje = "Clic y arrastrar grano de café";
      x = 250;
      y = 410;
      ancho = 300;

      break;

    case 2:

      mensaje = "Arrastra el grano de café para pasar al salón";
      x = 690;
      y = 350;
      ancho = 270;

      break;

    case 3:

      mensaje = "Suelta aquí el grano de café";
      x = 590;
      y = 275;
      ancho = 260;

      break;

    case 4:

      mensaje = "Arrastra el café molido a la siguiente sala";
      x = 370;
      y = 300;
      ancho = 270;

      break;

    case 5:

      mensaje = "Suelta el café molido en la cafetera";
      x = 120;
      y = 340;
      ancho = 290;

      break;

    case 6:

      mensaje = "Clic en el café";
      x = 420;
      y = 285;
      ancho = 230;

      break;

  }

  // Dibujar cartel.
  rectMode(CORNER);
  noStroke();

  // Fondo beige semitransparente.
  fill(65, 43, 27, 205);
  rect(x, y, ancho, 55, 10);

  // Borde suave.
  noFill();
  stroke(205, 175, 130, 180);
  strokeWeight(2);
  rect(x, y, ancho, 55, 10);

  // Texto.
  noStroke();
  fill(245, 230, 205);
  textAlign(CENTER, CENTER);
  textSize(17);
  text(mensaje, x + 12, y + 5, ancho - 24, 45);

  // Restaurar alineación.
  textAlign(LEFT, BASELINE);

}