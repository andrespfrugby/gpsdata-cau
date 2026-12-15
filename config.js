// Ajustes del dashboard. Edita solo este archivo para conectarlo a tu Sheets.
window.CAU_CONFIG = {

  // DE DÓNDE SE LEE. Admite dos cosas:
  //   a) La URL /exec del Apps Script.
  //   b) La URL del Sheets publicado como CSV (acaba en output=csv).
  // La opción b nunca da problemas de permisos, así que si ves "Failed to fetch"
  // publica la hoja Import Data como CSV y pega aquí esa URL.
  fuente: "https://script.google.com/macros/s/AKfycbzlNs1QIG0zcwVE-Y779hZPoe1YwmRmLlckW19E_mUiURtqSTGQZ_rbAI5kUlcXeLV1ow/exec",

  // DÓNDE SE GUARDA lo que arrastras. Siempre la URL /exec.
  // Si la dejas vacía se usa "fuente", que es lo correcto cuando fuente ya es /exec.
  endpoint: "",

  // Tiene que ser idéntica a la constante CLAVE del Codigo.gs.
  clave: "cau2026",

  // Minutos mínimos para que un partido cuente como benchmark de esa posición.
  minutosPartido: {
    "Primera línea": 50,
    "Segunda línea": 80,
    "Tercera línea": 80,
    "Tres cuartos": 80,
    "_defecto": 80
  },

  // Minutos mínimos para que un registro de ENTRENO entre en los promedios
  // (MD-x típico, lo normal por tipo de sesión, referencia de análisis).
  // Lo de hoy no se filtra nunca: se enseña tal cual.
  minutosEntreno: 60,

  // Cómo se calcula el techo de cada jugador para los porcentajes de exposición.
  //   "auto"    -> su mejor marca, salvo que con 8 o más registros esa marca se
  //                despegue más de un 10% de la siguiente: eso es un pico del
  //                sensor y entonces se usa la segunda. Es lo recomendable.
  //   "max"     -> su mejor registro siempre.
  //   "segundo" -> siempre el segundo mejor.
  //   "p95"     -> el percentil 95 de sus registros.
  techo: "auto",

  // Sesiones mínimas de un jugador para calcular su techo. En 1 siempre se
  // muestra y se va afinando conforme cargas sesiones.
  minSesionesTecho: 1,

  // A partir de este % de su propio techo, la celda se pinta en verde.
  // A la velocidad punta se llega más a menudo que a la aceleración máxima: con
  // tus datos, el 90% de la top speed y el 85% de la ACC máx se cruzan los dos
  // en torno a un tercio de las sesiones, así que el verde significa lo mismo
  // en las dos columnas. Puedes poner un solo número para usarlo en ambas.
  umbralExposicion: { velocidad: 90, aceleracion: 85 },

  // Umbral en G de la columna "Impacts" de Catapult, para etiquetarla bien.
  // Admite un número para todos o uno por equipo, como aquí. No cambia ningún
  // cálculo, solo el título de la columna.
  /* Género de cada equipo, para que los textos concuerden ("el más intenso"
     frente a "la más intensa", "jugador" frente a "jugadora"). Si no está
     aquí, se deduce del nombre: lo que lleve "femenino", "women" o "chicas"
     se toma como femenino y el resto como masculino. */
  /* Lo que sale en el lateral y en la pestaña del navegador. Cámbialo a lo
     que quieras: "Control de carga", "Rendimiento CAU", "Análisis de cargas"… */
  siglas: "CAU",
  titulo: "Load Monitoring Dashboard",
  subtitulo: "Temporada 26/27",

  /* Los cuatro estados del partido en el cuadrante de balón en juego. Cambia
     "tit" por el lenguaje que uséis en el club; "que" es la explicación de
     debajo. Lo que no pongas aquí se queda como está.
       mucho    = muchas fases y largas
       continuo = pocas fases pero largas
       cortado  = muchas fases y cortas
       poco     = pocas fases y cortas
     Las de fases largas se llaman BURN y las de fases cortas FIRE, así que
     el nombre ya dice en qué mitad del cuadrante cae cada una.               */
  zonasBip: {
    mucho:    { tit: "LONG BURN" },
    continuo: { tit: "SLOW BURN" },
    cortado:  { tit: "REPEATED FIRE" },
    poco:     { tit: "SMALL BURST" }
  },

  generoEquipo: { "DHb": "m", "Femenino": "f" },

  umbralImpacto: {
    _defecto: 6,
    "Femenino": 5
  },

  // Umbral de la distancia a alta velocidad de Catapult, para que en el título
  // del gráfico se vea qué está midiendo. Admite un valor por equipo, igual
  // que las zonas. Déjalo vacío si no quieres que salga.
  //
  // Ponlo en m/s, tal como lo tengas en Catapult: la app lo rotula en km/h.
  //   "> 5 m/s"   ->  > 18 km/h
  //   "> 5,5 m/s" ->  > 19,8 km/h
  // Si lo escribes ya en km/h ("> 18 km/h") se respeta tal cual.
  umbralSprint: { _defecto: "> 5 m/s", "Femenino": "> 5 m/s" },

  // Minutos mínimos para que un partido cuente en el "% de su máximo" del
  // ranking, tanto para medirlo como para formar parte de su techo. Con menos
  // de esto el dato por minuto se dispara: quien entra 6 minutos al final
  // acumula a un ritmo que no aguantaría 80.
  //
  // 40 es media parte: solo entran los que han jugado de verdad. Es exigente,
  // y los que salen del banquillo un rato corto saldrán como "sin referencia"
  // hasta que acumulen dos partidos largos. Bájalo si quieres más porcentajes
  // a cambio de que sean menos fiables.
  minMinutosTecho: 40,

  // Enseñar debajo de cada dato el "% de su máximo" (y el ▲ cuando bate su
  // mejor marca). Viene apagado: el ranking queda a puesto, cara y dato, que
  // es como se lee más rápido. Ponlo en true para encenderlo; el cálculo
  // entero sigue ahí, solo está oculto.
  mostrarMaximo: false,

  // Enseñar el z-score como referencia en el Análisis. Viene apagado: con una
  // ventana de 5 sesiones dice lo mismo que el porcentaje pero en desviaciones
  // típicas, y son dos formas de leer el mismo número. El cálculo sigue en el
  // código; esto solo decide si sale el botón.
  mostrarZscore: false,

  // Diámetro en píxeles de la cara en el cuadrante de alta intensidad. Con
  // foto no se escribe el nombre al lado: la cara ya dice quién es, y catorce
  // etiquetas sobre catorce retratos tapan el gráfico. Quien no tenga foto
  // sale con sus iniciales dentro del mismo aro de color de su línea.
  // Sobre el borde de abajo lleva una chapa con sus iniciales, para saber
  // quién es cada uno también en el PDF, donde no se puede pasar el ratón.
  // Ponlo en 0 para volver a la bolita de color con el nombre al lado.
  fotoCuadrante: 42,

  // Rangos de tus zonas de velocidad, tal como los tienes en Catapult.
  // Se pueden poner por equipo: el femenino lleva bandas distintas.
  zonasVelocidad: {
    _defecto: {
      1: "0 – 1,5 m/s",
      2: "1,5 – 3,5 m/s",
      3: "3,5 – 5,5 m/s",
      4: "5,5 – 7 m/s",
      5: "> 7 m/s"
    },
    // Bandas propias del femenino territorial: la alta velocidad arranca en
    // 18 km/h y el sprint en 21,6, que es lo estándar en rugby femenino.
    "Femenino": {
      1: "0 – 1,5 m/s",
      2: "1,5 – 3,5 m/s",
      3: "3,5 – 5 m/s",
      4: "5 – 6 m/s",
      5: "> 6 m/s"
    }
  },

  // DEMANDAS DE JUEGO 25/26 · tu estudio con los partidos de Liga Regular DHb
  // y Fase de Ascenso a DH Elite. Fijas: no se recalculan con datos nuevos.
  demandas: {
    etiqueta: "Demandas de juego 25/26",
    escenarios: [["p50","P50 · típico"],["p75","P75 · exigente"],["p90","P90 · peor escenario"],
                 ["media","Media"],["max","Máximo"]],
    metricas: ["Distance (metres)", "Sprint Distance (m)", "HMLD (m)", "Power Plays", "Impacts", "Player Load"],
    valores: {
      "Primera línea": {
        p50:   [3918.56,  10.98,   78.34,  5,    2,    207.24],
        p75:   [4258.74,  18.52,  105.06,  6,    4,    221.19],
        p90:   [4606.92,  34.30,  120.97,  7.60, 5,    234.07],
        media: [3814.71,  13.84,   85.13,  5.13, 2.60, 198.85],
        max:   [4818.39,  44.14,  189.11, 12,    6,    247.26]
      },
      "Segunda línea": {
        p50:   [5955.92, 124.69,  280.62, 22,    3,    277.21],
        p75:   [6170.36, 224.45,  472.21, 28,    5.50, 285.08],
        p90:   [6376.53, 279.43,  531.60, 31,   10.20, 302.69],
        media: [5517.24, 150.08,  337.37, 20.43, 4.52, 257.52],
        max:   [6629.80, 566.09,  953.84, 45,   15,    327.10]
      },
      "Tercera línea": {
        p50:   [5946.15, 250.06,  506.01, 28,    4,    255.13],
        p75:   [6110.78, 346.57,  574.24, 33,    6,    281.95],
        p90:   [6321.65, 376.10,  629.01, 36,    7,    288.84],
        media: [5672.48, 258.76,  471.18, 27.29, 4.10, 255.97],
        max:   [6662.69, 494.42,  756.57, 40,   10,    289.18]
      },
      "Tres cuartos": {
        p50:   [6777.61, 419.55,  704.61, 38,    2,    278.70],
        p75:   [7173.16, 537.13,  847.92, 44,    3,    292.88],
        p90:   [7441.23, 627.18,  944.47, 53,    5.90, 314.05],
        media: [6674.46, 418.24,  694.62, 39.44, 2.65, 277.12],
        max:   [7955.21, 881.71, 1116.18, 64,   11,    350.04]
      }
    }
  },

  // Nombres de split que representan la sesión o el partido completo.
  splitsCompletos: ["Rugby - Full Sessi", "Full Session", "Full Match", "Sesión completa"],

  // Minutos mínimos para que una fila cuente. En 0 entra todo, que es como lo quieres:
  // en un triangular un partido dura 25 min y no tiene sentido descartarlo.
  // Las filas de 0 minutos se descartan igualmente porque no son participación.
  minutosMinimos: 0,

  // Solo se usa si el CSV no trae la columna Tags.
  marcadoresPartido: ["match", "partido", "game", "amistoso", "liga"]
};
