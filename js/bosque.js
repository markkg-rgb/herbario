/*
 * 4 / ÁRBOLES DEL MEDIO NATURAL
 * ------------------------------------------------------------
 * Especies del recull del curso (PDF 4). Mismo formato que datos.js.
 * Una de las dos fotos (planta u hoja) es del recull; la otra, de
 * Wikimedia Commons (autoría en window.CREDITOS_BOSQUE).
 */
(() => {
  // Qué foto viene del recull en cada especie
  const DEL_RECULL = {
    "pinus-pinea": ["planta"], "pinus-halepensis": ["planta"], "quercus-ilex": ["planta"], "quercus-suber": ["planta"],
    "ceratonia-siliqua": ["planta", "hoja"], "olea-europaea": ["planta"], "cupressus-sempervirens": ["planta"],
    "quercus-robur": ["hoja"], "fraxinus-excelsior": ["hoja"], "alnus-glutinosa": ["hoja"], "carpinus-betulus": ["hoja"],
    "populus-nigra": ["planta"], "populus-alba": ["planta"], "betula-pendula": ["planta"], "salix-babylonica": ["hoja"],
    "castanea-sativa": ["planta"], "fagus-sylvatica": ["planta"], "acer-campestre": ["hoja"],
  };

  const ESPECIES = [
    {
      id: "pinus-pinea",
      nombres: { ca: "Pi pinyer", es: "Pino piñonero", lat: "Pinus pinea" },
      otrosNombres: "Pino doncel, pino albar (en algunas zonas)",
      familia: "Pinaceae", tipoHoja: "acicular", follaje: "perenne",
      origen: "Región mediterránea, incluida Cataluña", autoctona: true,
      altura: "15–25 m", rusticidad: "Hasta −10 °C",
      descripcion: "El pino de copa en forma de sombrilla, tan característico del paisaje mediterráneo y de los parques del litoral. Da las piñas grandes y redondeadas de las que se sacan los piñones comestibles.",
      identificacion: [
        "Copa muy ancha y aplanada en forma de paraguas o sombrilla en los ejemplares adultos.",
        "Tronco recto con corteza gruesa, rojiza, dividida en grandes placas.",
        "Acículas (hojas en aguja) de 10–20 cm, agrupadas de dos en dos.",
        "Piñas grandes (8–15 cm), redondeadas y pesadas, que tardan tres años en madurar.",
        "Piñones grandes, con cáscara dura, comestibles.",
      ],
      ficha: {
        tronco: "Recto, corteza rojiza en placas anchas.",
        hojas: "Acículas en grupos de 2, 10–20 cm, verde intenso.",
        flores: "Conos masculinos amarillos (polen) y femeninos pequeños en primavera.",
        fruto: "Piña ovoide-globosa de 8–15 cm con piñones comestibles.",
      },
      confusion: [
        { id: "pinus-halepensis", diferencia: "El pino carrasco tiene la copa irregular, acículas finas y cortas de color verde claro, corteza gris y piñas pequeñas y alargadas." },
      ],
      curiosidades: [
        "Los piñones de las tiendas suelen ser de esta especie; hay que romper una cáscara muy dura para sacarlos.",
        "Se planta mucho para fijar dunas en la costa.",
      ],
      usos: "Parques, zonas de sombra amplias, repoblación costera, fijación de dunas.",
      calendario: { flor: [4, 5], fruto: [10, 11, 12, 1, 2], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Pleno sol.", riego: "Muy bajo: resistente a la sequía.", suelo: "Arenoso y suelto, mejor silíceo.",
        poda: "Solo limpieza de ramas secas, en invierno.", plagas: "Procesionaria del pino, perforadores y tomicus.",
      },
    },
    {
      id: "pinus-halepensis",
      nombres: { ca: "Pi blanc", es: "Pino carrasco", lat: "Pinus halepensis" },
      otrosNombres: "Pino de Alepo",
      familia: "Pinaceae", tipoHoja: "acicular", follaje: "perenne",
      origen: "Región mediterránea, incluida Cataluña", autoctona: true,
      altura: "10–20 m", rusticidad: "Hasta −10 °C",
      descripcion: "El pino más abundante en las zonas bajas y secas de Cataluña. Coloniza rápido los terrenos abandonados y es muy resistente a la sequía y al calor, pero también muy inflamable.",
      identificacion: [
        "Copa irregular, clara y poco densa, a menudo con el tronco algo torcido.",
        "Corteza gris plateada y lisa en ramas jóvenes; pardo rojiza y agrietada en la base.",
        "Acículas finas, cortas (6–10 cm) y blandas, verde claro amarillento, de dos en dos.",
        "Piñas pequeñas (5–12 cm), alargadas, con un pedúnculo curvado hacia atrás, que permanecen años en el árbol.",
      ],
      ficha: {
        tronco: "A menudo tortuoso, corteza gris clara.",
        hojas: "Acículas en grupos de 2, 6–10 cm, finas, verde claro.",
        flores: "Conos masculinos amarillentos (primavera).",
        fruto: "Piña cónica alargada de 5–12 cm, con pedúnculo grueso.",
      },
      confusion: [
        { id: "pinus-pinea", diferencia: "El pino piñonero tiene la copa en sombrilla, acículas más largas y verde oscuro, corteza rojiza en placas y piñas grandes y redondeadas." },
      ],
      curiosidades: [
        "Sus piñas se abren con el calor de los incendios y siembran el suelo quemado: es una especie pirófita.",
        "Se resinaba para obtener resina y trementina.",
      ],
      usos: "Repoblación forestal, jardines secos, taludes.",
      calendario: { flor: [3, 4, 5], fruto: [9, 10, 11], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Pleno sol.", riego: "Muy bajo.", suelo: "Cualquiera, incluso calizo, pobre y pedregoso.",
        poda: "Solo limpieza, en invierno.", plagas: "Procesionaria del pino, tomicus y perforadores tras sequías.",
      },
    },
    {
      id: "quercus-ilex",
      nombres: { ca: "Alzina", es: "Encina", lat: "Quercus ilex" },
      otrosNombres: "Carrasca (la subespecie de interior, Q. ilex subsp. rotundifolia)",
      familia: "Fagaceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Región mediterránea, incluida Cataluña", autoctona: true,
      altura: "15–25 m", rusticidad: "Muy rústica: hasta −15 °C",
      descripcion: "El árbol que define el bosque mediterráneo: los alzinars cubrían gran parte de Cataluña. Es de hoja perenne, dura y oscura, de crecimiento lento y muy longevo.",
      identificacion: [
        "Hojas perennes, coriáceas, verde oscuro por encima y grisáceas y peludas por debajo.",
        "Margen de la hoja entero o con algunos dientes espinosos (sobre todo en ramas jóvenes y rebrotes).",
        "Bellotas con una cúpula (caperuza) de escamas aplicadas.",
        "Corteza gris oscura, finamente cuarteada en placas pequeñas.",
        "Copa densa, redondeada y oscura.",
      ],
      ficha: {
        tronco: "Corteza gris oscura, dura, cuarteada en pequeñas placas.",
        hojas: "Simples, alternas, 3–7 cm, coriáceas, envés grisáceo tomentoso.",
        flores: "Amentos masculinos amarillos colgantes (abril–mayo).",
        fruto: "Bellota de 2–3 cm, madura en otoño del mismo año.",
      },
      confusion: [
        { id: "quercus-suber", diferencia: "El alcornoque tiene una corteza gruesa de corcho, blanda al apretarla, y hojas algo más grandes y menos grises por debajo." },
        { id: "olea-europaea", diferencia: "El olivo tiene hojas estrechas y alargadas, opuestas, plateadas por debajo, y aceitunas en lugar de bellotas." },
      ],
      curiosidades: [
        "Rebrota con fuerza de cepa después de un incendio o de una tala.",
        "Con su madera se hacía el mejor carbón vegetal.",
      ],
      usos: "Restauración forestal, parques, setos, ejemplar aislado de crecimiento lento.",
      calendario: { flor: [4, 5], fruto: [10, 11, 12], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Sol o semisombra.", riego: "Bajo.", suelo: "Cualquiera, incluso calizo.",
        poda: "En invierno; admite poda de formación y recorte en seto.", plagas: "Lagarta peluda, Phytophthora (seca de la encina) y perforadores.",
      },
    },
    {
      id: "quercus-suber",
      nombres: { ca: "Alzina surera", es: "Alcornoque", lat: "Quercus suber" },
      otrosNombres: "Surera",
      familia: "Fagaceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Mediterráneo occidental; en Cataluña, Gavarres, Montseny, Montnegre y Alberes", autoctona: true,
      altura: "10–20 m", rusticidad: "Hasta −8 °C",
      descripcion: "Pariente cercano de la encina, famoso por su corteza de corcho. Cada 9–12 años se le saca el corcho (el descorche) y el tronco queda de color rojizo, como en la foto del recull.",
      identificacion: [
        "Corteza muy gruesa, esponjosa y blanda: es corcho, que cede al apretarlo con el dedo.",
        "Troncos descorchados de color rojo anaranjado que luego se oscurecen.",
        "Hojas perennes parecidas a las de la encina, algo dentadas, verde oscuro y grisáceas por debajo.",
        "Bellotas con la cúpula de escamas largas y algo erizadas.",
      ],
      ficha: {
        tronco: "Corteza de corcho muy gruesa y agrietada.",
        hojas: "Simples, alternas, 3–7 cm, coriáceas, margen dentado, envés grisáceo.",
        flores: "Amentos masculinos colgantes (abril–mayo).",
        fruto: "Bellota de 2–4 cm.",
      },
      confusion: [
        { id: "quercus-ilex", diferencia: "La encina tiene la corteza dura y cuarteada, sin corcho, y el envés de las hojas más blanquecino." },
      ],
      curiosidades: [
        "Los tapones de corcho del cava se hacen con su corteza; la industria corchera es tradicional en Girona.",
        "No vive en suelos calizos: necesita suelos ácidos (silíceos).",
      ],
      usos: "Bosques, parques en suelo ácido, producción de corcho.",
      calendario: { flor: [4, 5], fruto: [10, 11, 12], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Sol o semisombra.", riego: "Bajo.", suelo: "Ácido (silíceo), nunca calizo.",
        poda: "Mínima, en invierno.", plagas: "Culebrilla del corcho, lagarta peluda y Phytophthora.",
      },
    },
    {
      id: "ceratonia-siliqua",
      nombres: { ca: "Garrofer", es: "Algarrobo", lat: "Ceratonia siliqua" },
      otrosNombres: "Garrofero",
      familia: "Fabaceae", tipoHoja: "compuesta", follaje: "perenne",
      origen: "Mediterráneo oriental; cultivado desde antiguo en todo el litoral", autoctona: false,
      altura: "8–12 m", rusticidad: "Sensible: hasta −4 / −6 °C",
      descripcion: "Árbol perenne de copa muy densa y redondeada, típico del litoral mediterráneo cálido. Da las algarrobas, vainas dulces que se usaban para alimentar al ganado y hoy como sustituto del cacao.",
      identificacion: [
        "Hojas compuestas paripinnadas, con 2–5 pares de folíolos redondeados, coriáceos y brillantes.",
        "Copa muy densa, oscura y redondeada, a menudo casi hasta el suelo.",
        "Frutos: algarrobas, legumbres largas (10–25 cm), planas y marrón oscuro.",
        "Flores pequeñas sin pétalos que salen directamente de las ramas viejas y el tronco.",
        "Tronco grueso y tortuoso en los ejemplares viejos.",
      ],
      ficha: {
        tronco: "Grueso, tortuoso, corteza gris parda.",
        hojas: "Compuestas paripinnadas, alternas; 4–10 folíolos ovales y coriáceos.",
        flores: "Pequeñas, rojizas o verdosas, en racimos sobre la madera vieja (otoño).",
        fruto: "Legumbre (algarroba) de 10–25 cm, dulce.",
      },
      confusion: [
        { id: "citrus-aurantium", diferencia: "El naranjo amargo tiene hojas simples con el pecíolo alado y olor a cítrico." },
      ],
      curiosidades: [
        "Sus semillas pesan casi siempre lo mismo (≈0,2 g): de ahí viene la palabra «quilate», medida de las piedras preciosas.",
        "Es una especie dioica: solo los pies femeninos (o hermafroditas) dan algarrobas.",
      ],
      usos: "Jardines secos de clima suave, sombra, cultivo tradicional.",
      calendario: { flor: [9, 10, 11], fruto: [8, 9], poda: [2, 3] },
      jardineria: {
        exposicion: "Pleno sol.", riego: "Muy bajo.", suelo: "Calizo y bien drenado.",
        poda: "A finales de invierno, aclarado.", plagas: "Pocas: taladro (Zeuzera) y oídio.",
      },
    },
    {
      id: "olea-europaea",
      nombres: { ca: "Olivera", es: "Olivo", lat: "Olea europaea" },
      otrosNombres: "Olivera borda / acebuche (la forma silvestre, var. sylvestris)",
      familia: "Oleaceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Mediterráneo oriental; cultivado desde hace milenios en todo el Mediterráneo", autoctona: true,
      altura: "5–10 m", rusticidad: "Hasta −8 / −10 °C",
      descripcion: "El árbol mediterráneo por excelencia, cultivado por sus aceitunas y su aceite. Es extremadamente longevo: hay olivos de más de mil años con troncos retorcidos y huecos espectaculares.",
      identificacion: [
        "Hojas estrechas y alargadas (lanceoladas), opuestas, verde grisáceo por encima y plateadas por debajo.",
        "Tronco grueso, muy retorcido, con huecos y abultamientos en los ejemplares viejos.",
        "Copa de aspecto plateado al moverse con el viento.",
        "Frutos: aceitunas, de verdes a negras al madurar.",
        "Flores pequeñas, blancas, en racimos cortos en primavera.",
      ],
      ficha: {
        tronco: "Corto, nudoso, retorcido, corteza gris.",
        hojas: "Simples, opuestas, lanceoladas, 3–8 cm, coriáceas, envés plateado.",
        flores: "Blancas, pequeñas, en racimos axilares (mayo–junio).",
        fruto: "Drupa (aceituna) de 1–3 cm, verde a negra.",
      },
      confusion: [
        { id: "quercus-ilex", diferencia: "La encina tiene las hojas más anchas, alternas y a veces con dientes espinosos, y da bellotas." },
      ],
      curiosidades: [
        "El nombre científico se escribe Olea europaea (en el recull aparece con una errata: «aeuropaea»).",
        "Las oliveres mil·lenàries del Montsià y el Baix Maestrat están entre los árboles más viejos de Cataluña.",
      ],
      usos: "Ejemplar aislado, jardines secos, alineación en zonas cálidas, cultivo.",
      calendario: { flor: [5, 6], fruto: [10, 11, 12, 1], poda: [2, 3, 4] },
      jardineria: {
        exposicion: "Pleno sol.", riego: "Muy bajo.", suelo: "Cualquiera bien drenado, incluso calizo.",
        poda: "Después de la cosecha, a finales de invierno.", plagas: "Mosca del olivo, repilo, tuberculosis (verrugas) y Xylella fastidiosa.",
      },
    },
    {
      id: "cupressus-sempervirens",
      nombres: { ca: "Xiprer", es: "Ciprés", lat: "Cupressus sempervirens" },
      otrosNombres: "Ciprés común, ciprés mediterráneo",
      familia: "Cupressaceae", tipoHoja: "escamosa", follaje: "perenne",
      origen: "Mediterráneo oriental (Grecia, Turquía, Oriente Medio)", autoctona: false,
      altura: "20–30 m", rusticidad: "Hasta −15 °C",
      descripcion: "Conífera de forma columnar estrecha y oscura, muy plantada desde la Antigüedad en cementerios, masías y jardines. Marca el paisaje mediterráneo con sus siluetas verticales.",
      identificacion: [
        "Forma estrecha y columnar como una llama (en la variedad 'Stricta', la más plantada).",
        "Hojas diminutas en forma de escama, apretadas sobre las ramillas.",
        "Color verde muy oscuro, casi negro a distancia.",
        "Frutos: gálbulos (piñas redondas) de 2–4 cm, formados por escamas leñosas en forma de escudo.",
      ],
      ficha: {
        tronco: "Recto, corteza pardo grisácea, fibrosa.",
        hojas: "Escamosas, imbricadas, 0,5–1 mm, verde oscuro.",
        flores: "Conos masculinos amarillos en el extremo de las ramillas (febrero–marzo).",
        fruto: "Gálbulo globoso de 2–4 cm, verde y luego gris pardo.",
      },
      confusion: [
        { id: "Cupressus arizonica", diferencia: "El ciprés de Arizona tiene el follaje gris azulado y una forma más cónica y ancha." },
      ],
      curiosidades: [
        "Se plantaba en las masías como señal: un ciprés quería decir que el caminante sería bienvenido.",
        "Su madera es aromática y casi imputrescible.",
      ],
      usos: "Pantallas cortavientos, setos altos, alineaciones, cementerios, puntos verticales en jardines.",
      calendario: { flor: [2, 3], fruto: [9, 10, 11], poda: [3, 4, 9] },
      jardineria: {
        exposicion: "Pleno sol.", riego: "Bajo.", suelo: "Cualquiera bien drenado.",
        poda: "Recortes ligeros en primavera o principios de otoño; no rebrota de madera vieja.", plagas: "Chancro del ciprés (Seiridium cardinale) y pulgón.",
      },
    },
    {
      id: "quercus-robur",
      nombres: { ca: "Roure", es: "Roble", lat: "Quercus robur" },
      otrosNombres: "Roble común, roble carballo, roure pènol",
      familia: "Fagaceae", tipoHoja: "simple", follaje: "caduco",
      origen: "Europa; en Cataluña, zonas húmedas del norte (Garrotxa, Ripollès, Vall d'Aran)", autoctona: true,
      altura: "25–35 m", rusticidad: "Muy rústico: hasta −25 °C",
      descripcion: "Gran árbol de hoja caduca de los bosques húmedos de Europa. Es muy longevo, de copa amplia y ramas gruesas y retorcidas. Sus bellotas cuelgan de un rabillo largo.",
      identificacion: [
        "Hojas lobuladas con lóbulos redondeados (no puntiagudos) y casi sin pecíolo.",
        "Base de la hoja con dos pequeñas «orejitas» (aurículas).",
        "Bellotas colgando de un pedúnculo largo (3–8 cm), de dos en dos o de tres en tres.",
        "Corteza gris, con grietas profundas longitudinales.",
        "Copa amplia e irregular, ramas gruesas.",
      ],
      ficha: {
        tronco: "Grueso, corteza gris pardusca muy agrietada.",
        hojas: "Simples, alternas, 7–14 cm, lobuladas, pecíolo muy corto, base auriculada.",
        flores: "Amentos masculinos colgantes (abril–mayo).",
        fruto: "Bellota alargada de 2–3 cm con pedúnculo largo.",
      },
      confusion: [
        { id: "Quercus petraea", diferencia: "El roble albar tiene las hojas con un pecíolo largo y las bellotas casi sin rabillo: justo al revés." },
      ],
      curiosidades: [
        "Puede vivir más de 800 años.",
        "Las «agallas» redondas que salen en sus ramas las provocan pequeñas avispas.",
      ],
      usos: "Parques grandes, bosques de ribera húmeda, ejemplar monumental.",
      calendario: { flor: [4, 5], fruto: [9, 10], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Sol.", riego: "Moderado-alto; no soporta bien la sequía mediterránea.", suelo: "Profundo, fresco y fértil.",
        poda: "En invierno, de formación.", plagas: "Oídio del roble, procesionaria del roble y perforadores.",
      },
    },
    {
      id: "fraxinus-excelsior",
      nombres: { ca: "Freixe", es: "Fresno", lat: "Fraxinus excelsior" },
      otrosNombres: "Fresno común, fresno de hoja ancha",
      familia: "Oleaceae", tipoHoja: "compuesta", follaje: "caduco",
      origen: "Europa; en Cataluña, zonas húmedas de montaña y riberas del norte", autoctona: true,
      altura: "20–35 m", rusticidad: "Muy rústico: hasta −25 °C",
      descripcion: "Árbol alto y elegante de hoja caduca, propio de riberas, prados y bosques húmedos. Se reconoce en invierno por sus yemas negras y en verano por sus hojas compuestas largas.",
      identificacion: [
        "Hojas compuestas imparipinnadas con 7–13 folíolos lanceolados y dentados, opuestas.",
        "Yemas de invierno negras y aterciopeladas, muy características.",
        "Frutos: sámaras alargadas (una sola ala), en racimos colgantes que permanecen en invierno.",
        "Corteza gris, lisa en ramas jóvenes y con grietas en red en los troncos viejos.",
      ],
      ficha: {
        tronco: "Recto, corteza gris clara.",
        hojas: "Compuestas imparipinnadas, opuestas, 20–35 cm; folíolos sentados y dentados.",
        flores: "Sin pétalos, en ramilletes púrpura antes que las hojas (marzo–abril).",
        fruto: "Sámara lanceolada de 2,5–4 cm en racimos.",
      },
      confusion: [
        { id: "Fraxinus angustifolia", diferencia: "El fresno de hoja estrecha, más común en las riberas mediterráneas, tiene folíolos más estrechos y yemas marrones, no negras." },
        { id: "sophora-japonica", diferencia: "La sófora tiene las hojas alternas, folíolos enteros sin dientes y legumbres en rosario." },
      ],
      curiosidades: [
        "Su madera, flexible y resistente, se usaba para mangos de herramientas, remos y raquetas.",
        "En la mitología nórdica, el árbol del mundo Yggdrasil era un fresno.",
      ],
      usos: "Riberas, parques, alineaciones en zonas frescas.",
      calendario: { flor: [3, 4], fruto: [9, 10, 11, 12], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Sol.", riego: "Moderado-alto.", suelo: "Fresco y profundo.",
        poda: "En invierno.", plagas: "Chalara (muerte regresiva del fresno) y barrenillos.",
      },
    },
    {
      id: "alnus-glutinosa",
      nombres: { ca: "Vern", es: "Aliso", lat: "Alnus glutinosa" },
      otrosNombres: "Aliso común, alno",
      familia: "Betulaceae", tipoHoja: "simple", follaje: "caduco",
      origen: "Europa; en Cataluña, riberas de ríos y torrentes", autoctona: true,
      altura: "15–25 m", rusticidad: "Muy rústico: hasta −25 °C",
      descripcion: "Árbol de ribera que necesita tener las raíces en contacto con el agua. Forma las verneres al borde de los ríos y fija nitrógeno del aire gracias a unas bacterias de sus raíces.",
      identificacion: [
        "Hojas redondeadas con el ápice truncado o con una pequeña muesca (no acaban en punta).",
        "Margen de la hoja doblemente dentado; hojas jóvenes pegajosas (glutinosa).",
        "Frutos: pequeñas «piñitas» leñosas (1–2 cm) que permanecen todo el invierno.",
        "Amentos masculinos alargados y colgantes a finales de invierno.",
        "Siempre junto al agua.",
      ],
      ficha: {
        tronco: "Recto, corteza pardo oscura agrietada.",
        hojas: "Simples, alternas, 4–10 cm, redondeadas, ápice truncado, doblemente dentadas.",
        flores: "Amentos masculinos colgantes y femeninos pequeños (febrero–marzo).",
        fruto: "Estróbilo leñoso de 1–2 cm, parecido a una piña pequeña.",
      },
      confusion: [
        { id: "carpinus-betulus", diferencia: "El carpe tiene hojas ovaladas acabadas en punta, con los nervios muy marcados y paralelos, y frutos con brácteas en forma de ala." },
        { id: "betula-pendula", diferencia: "El abedul tiene la corteza blanca y hojas triangulares acabadas en punta." },
      ],
      curiosidades: [
        "Su madera aguanta bajo el agua sin pudrirse: Venecia está construida en parte sobre pilotes de aliso.",
        "Al cortarla, la madera se vuelve de color anaranjado.",
      ],
      usos: "Restauración de riberas, bordes de lagos y estanques.",
      calendario: { flor: [2, 3], fruto: [9, 10, 11, 12, 1], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Sol o semisombra.", riego: "Alto: necesita suelo siempre húmedo.", suelo: "Húmedo, incluso encharcado.",
        poda: "En invierno.", plagas: "Phytophthora alni y escarabajo del aliso.",
      },
    },
    {
      id: "carpinus-betulus",
      nombres: { ca: "Carpí", es: "Carpe", lat: "Carpinus betulus" },
      otrosNombres: "Hojaranzo, carpe blanco",
      familia: "Betulaceae", tipoHoja: "simple", follaje: "caduco",
      origen: "Europa central y oriental; en Cataluña, raro, en el noreste", autoctona: true,
      altura: "15–25 m", rusticidad: "Muy rústico: hasta −25 °C",
      descripcion: "Árbol de hoja caduca muy usado en jardinería europea para setos y laberintos, porque aguanta muy bien la poda y conserva las hojas secas en invierno. Su tronco, gris y acanalado, parece musculoso.",
      identificacion: [
        "Hojas ovaladas acabadas en punta, con 10–15 pares de nervios paralelos muy marcados (aspecto plisado).",
        "Margen doblemente dentado.",
        "Tronco gris, liso y con acanaladuras longitudinales, como músculos.",
        "Frutos: pequeñas nueces unidas a una bráctea de tres lóbulos, en racimos colgantes.",
        "En setos recortados mantiene las hojas secas marrones todo el invierno (marcescencia).",
      ],
      ficha: {
        tronco: "Corteza gris lisa, tronco acanalado.",
        hojas: "Simples, alternas, 5–10 cm, ovadas, nervios paralelos, doblemente dentadas.",
        flores: "Amentos colgantes (abril–mayo).",
        fruto: "Nuececilla con bráctea trilobulada, en racimos.",
      },
      confusion: [
        { id: "fagus-sylvatica", diferencia: "El haya tiene las hojas con el margen ondulado y sin dientes, con pelitos en el borde, y la corteza gris completamente lisa." },
        { id: "alnus-glutinosa", diferencia: "El aliso tiene hojas redondeadas con la punta truncada y vive siempre junto al agua." },
      ],
      curiosidades: [
        "Su madera es una de las más duras de Europa: se usaba para engranajes de molinos y piezas de piano.",
        "Muchos laberintos de jardines históricos están hechos con carpe.",
      ],
      usos: "Setos formales, laberintos, pantallas, alineaciones estrechas (variedad 'Fastigiata').",
      calendario: { flor: [4, 5], fruto: [9, 10], poda: [7, 8, 12, 1, 2] },
      jardineria: {
        exposicion: "Sol o semisombra.", riego: "Moderado.", suelo: "Fresco y fértil, tolera la caliza.",
        poda: "Setos en verano; formación en invierno.", plagas: "Pocas: algún pulgón.",
      },
    },
    {
      id: "populus-nigra",
      nombres: { ca: "Pollancre", es: "Chopo", lat: "Populus nigra" },
      otrosNombres: "Chopo negro. La variedad 'Italica' es el chopo lombardo (columnar)",
      familia: "Salicaceae", tipoHoja: "simple", follaje: "caduco",
      origen: "Europa y Asia occidental; en Cataluña, riberas", autoctona: true,
      altura: "25–30 m", rusticidad: "Muy rústico: hasta −25 °C",
      descripcion: "Árbol de crecimiento muy rápido propio de las riberas, a menudo plantado en hileras junto a ríos y campos. En otoño se vuelve amarillo dorado y en primavera suelta una «lana» blanca con las semillas.",
      identificacion: [
        "Hojas romboidales o triangulares, acabadas en punta, con el margen finamente dentado.",
        "Pecíolo aplanado lateralmente: las hojas tiemblan y suenan con el viento.",
        "Hojas verdes por las dos caras (no blancas por debajo).",
        "Corteza oscura, profundamente agrietada en los troncos viejos, con abultamientos.",
        "Amarillo dorado en otoño.",
      ],
      ficha: {
        tronco: "Recto o algo inclinado, corteza gris oscura agrietada.",
        hojas: "Simples, alternas, 5–10 cm, romboidales, pecíolo aplanado.",
        flores: "Amentos colgantes rojizos (masculinos) y verdes (femeninos) en marzo. Dioico.",
        fruto: "Cápsula que libera semillas con pelusa blanca (mayo).",
      },
      confusion: [
        { id: "populus-alba", diferencia: "El álamo blanco tiene el envés de las hojas blanco y algodonoso y la corteza blanquecina." },
        { id: "betula-pendula", diferencia: "El abedul tiene hojas parecidas, pero la corteza es blanca y las ramas cuelgan." },
      ],
      curiosidades: [
        "La pelusa de las semillas no da alergia, aunque coincide con la época del polen de las gramíneas.",
        "Las choperas de cultivo suelen ser de híbridos (Populus × canadensis) para madera.",
      ],
      usos: "Riberas, cortavientos, alineaciones en zonas húmedas.",
      calendario: { flor: [3], fruto: [5, 6], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Pleno sol.", riego: "Alto: necesita agua en el subsuelo.", suelo: "Fresco y profundo, de ribera.",
        poda: "En invierno.", plagas: "Taladro (Saperda, Cossus), roya y defoliadores. Raíces invasivas cerca de edificios.",
      },
    },
    {
      id: "populus-alba",
      nombres: { ca: "Àlber", es: "Álamo blanco", lat: "Populus alba" },
      otrosNombres: "Álamo",
      familia: "Salicaceae", tipoHoja: "simple", follaje: "caduco",
      origen: "Europa, norte de África y Asia occidental; en Cataluña, riberas", autoctona: true,
      altura: "20–30 m", rusticidad: "Muy rústico: hasta −25 °C",
      descripcion: "Álamo de ribera fácil de reconocer por el color blanco de su corteza y del envés de sus hojas, que hace brillar la copa cuando sopla el viento. Echa muchos brotes de raíz y forma bosquetes.",
      identificacion: [
        "Envés de las hojas blanco y algodonoso (tomentoso), muy visible con el viento.",
        "Hojas de las ramas largas con 3–5 lóbulos, como de arce; las de ramas cortas, ovaladas y dentadas.",
        "Corteza blanquecina o gris clara, con marcas romboidales oscuras (lenticelas).",
        "Echa muchos hijuelos de raíz alrededor del árbol.",
      ],
      ficha: {
        tronco: "Corteza blanco grisácea con lenticelas en rombo; oscura y agrietada en la base.",
        hojas: "Simples, alternas, 5–10 cm, lobuladas o dentadas, envés blanco tomentoso.",
        flores: "Amentos colgantes (febrero–marzo). Dioico.",
        fruto: "Cápsula con semillas algodonosas.",
      },
      confusion: [
        { id: "populus-nigra", diferencia: "El chopo negro tiene las hojas verdes por las dos caras y la corteza oscura." },
        { id: "betula-pendula", diferencia: "El abedul también tiene la corteza blanca, pero con manchas negras horizontales, y hojas verdes en las dos caras." },
      ],
      curiosidades: [
        "La foto del recull muestra una alineación urbana junto a un edificio de hormigón: también se usa en ciudad.",
        "Sus raíces superficiales y los hijuelos pueden levantar pavimentos.",
      ],
      usos: "Riberas, parques, pantallas, zonas con suelo húmedo o algo salino.",
      calendario: { flor: [2, 3], fruto: [4, 5], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Pleno sol.", riego: "Moderado-alto.", suelo: "Fresco; tolera la caliza y algo de salinidad.",
        poda: "En invierno; controlar los hijuelos.", plagas: "Taladros, roya y pulgón lanígero.",
      },
    },
    {
      id: "betula-pendula",
      nombres: { ca: "Bedoll", es: "Abedul", lat: "Betula pendula" },
      otrosNombres: "Abedul común, abedul plateado",
      familia: "Betulaceae", tipoHoja: "simple", follaje: "caduco",
      origen: "Europa y Asia; en Cataluña, Pirineo y montañas húmedas", autoctona: true,
      altura: "15–25 m", rusticidad: "Muy rústico: hasta −40 °C",
      descripcion: "Árbol ligero y elegante de corteza blanca, ramillas finas y colgantes y hojas pequeñas que tiemblan con el viento. Es una especie pionera de montaña que coloniza claros y terrenos quemados.",
      identificacion: [
        "Corteza blanca, que se desprende en tiras finas como papel, con manchas y franjas negras.",
        "Ramillas finas y colgantes (pendula).",
        "Hojas pequeñas, triangulares (romboidales), acabadas en punta y doblemente dentadas.",
        "Amentos colgantes; frutos en pequeños cilindros que se deshacen.",
        "Amarillo luminoso en otoño.",
      ],
      ficha: {
        tronco: "Delgado, corteza blanca con grietas negras en la base.",
        hojas: "Simples, alternas, 3–6 cm, triangulares, doblemente aserradas, pecíolo largo.",
        flores: "Amentos masculinos colgantes y femeninos erguidos (abril).",
        fruto: "Amento cilíndrico que se deshace en sámaras diminutas aladas.",
      },
      confusion: [
        { id: "populus-alba", diferencia: "El álamo blanco tiene corteza blanquecina pero sin tiras de papel, y hojas mucho más grandes, blancas por debajo." },
        { id: "alnus-glutinosa", diferencia: "El aliso tiene la corteza oscura y las hojas redondeadas, sin punta." },
      ],
      curiosidades: [
        "La corteza blanca refleja el sol y protege el tronco del calor y del frío intenso.",
        "En la ciudad sufre por el calor y la sequía: es un árbol de clima fresco.",
      ],
      usos: "Jardines de montaña, grupos de varios troncos, parques en zonas frescas.",
      calendario: { flor: [4], fruto: [7, 8, 9], poda: [8, 9] },
      jardineria: {
        exposicion: "Pleno sol.", riego: "Moderado-alto.", suelo: "Ácido o neutro, fresco.",
        poda: "Mínima; a finales de verano (en invierno sangra mucha savia).", plagas: "Pulgón y barrenadores; sufre con la sequía.",
      },
    },
    {
      id: "salix-babylonica",
      nombres: { ca: "Desmai", es: "Sauce llorón", lat: "Salix babylonica" },
      otrosNombres: "Sauce de Babilonia",
      familia: "Salicaceae", tipoHoja: "simple", follaje: "caduco",
      origen: "China (a pesar del nombre «de Babilonia»)", autoctona: false,
      altura: "8–15 m", rusticidad: "Muy rústico: hasta −20 °C",
      descripcion: "El árbol de ramas colgantes hasta el suelo que se planta al borde de lagos y estanques. Es de los primeros en echar hoja en primavera y de los últimos en perderla.",
      identificacion: [
        "Ramas largas, finas y totalmente colgantes, que llegan hasta el suelo o el agua.",
        "Hojas estrechas y alargadas (lanceoladas), de 8–15 cm, con el margen finamente dentado.",
        "Hojas verde claro por encima y grisáceas por debajo.",
        "Copa ancha y redondeada en forma de cortina.",
        "Siempre en lugares con mucha agua.",
      ],
      ficha: {
        tronco: "Corto y grueso, corteza gris parda muy agrietada.",
        hojas: "Simples, alternas, lineares-lanceoladas, 8–15 cm, finamente aserradas.",
        flores: "Amentos amarillo verdosos en primavera. Dioico.",
        fruto: "Cápsula pequeña con semillas algodonosas.",
      },
      confusion: [
        { id: "Salix alba", diferencia: "El sauce blanco tiene el porte erguido, no llorón, y las hojas plateadas por las dos caras." },
        { id: "schinus-molle", diferencia: "El falso pimentero también es llorón, pero sus hojas son compuestas, perennes y huelen a pimienta." },
      ],
      curiosidades: [
        "De la corteza de los sauces (Salix) se obtuvo el ácido salicílico, origen de la aspirina.",
        "Muchos «desmais» de jardín son en realidad híbridos como Salix × sepulcralis.",
      ],
      usos: "Bordes de lagos, estanques y ríos; ejemplar aislado en parques.",
      calendario: { flor: [3, 4], fruto: [5], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Pleno sol.", riego: "Alto.", suelo: "Húmedo y profundo.",
        poda: "En invierno, aclarado; las ramas son frágiles.", plagas: "Pulgón, roya, chancros y oruga del sauce. Raíces muy invasivas.",
      },
    },
    {
      id: "castanea-sativa",
      nombres: { ca: "Castanyer", es: "Castaño", lat: "Castanea sativa" },
      otrosNombres: "Castaño común",
      familia: "Fagaceae", tipoHoja: "simple", follaje: "caduco",
      origen: "Sur de Europa y Asia Menor; en Cataluña, Montseny, Montnegre y Guilleries", autoctona: true,
      altura: "20–30 m", rusticidad: "Muy rústico: hasta −20 °C",
      descripcion: "Gran árbol de hoja caduca cultivado desde la época romana por sus castañas comestibles. Forma los castanyedes del Montseny. Los ejemplares viejos tienen troncos enormes con la corteza retorcida en espiral.",
      identificacion: [
        "Hojas grandes (10–25 cm), alargadas, con el margen de dientes puntiagudos regulares, como una sierra.",
        "Nervios paralelos bien marcados que acaban en cada diente.",
        "Fruto: erizo con muchísimas púas finas que contiene 1–3 castañas comestibles.",
        "Corteza con grietas longitudinales que se retuercen en espiral en los árboles viejos.",
      ],
      ficha: {
        tronco: "Grueso, corteza pardo grisácea con grietas en espiral.",
        hojas: "Simples, alternas, oblongo-lanceoladas, 10–25 cm, aserradas.",
        flores: "Amentos largos y erguidos color crema, de olor fuerte (junio–julio).",
        fruto: "Erizo espinoso con castañas.",
      },
      confusion: [
        { id: "aesculus-hippocastanum", diferencia: "El castaño de Indias tiene hojas compuestas palmeadas (5–7 folíolos), flores en velas blancas y semillas tóxicas en un fruto de pinchos cortos." },
        { id: "fagus-sylvatica", diferencia: "El haya tiene hojas más pequeñas, ovaladas y sin dientes." },
      ],
      curiosidades: [
        "La castañada de Todos los Santos se hace con sus castañas.",
        "Su madera rica en taninos es muy resistente y se usaba para vigas y barricas.",
      ],
      usos: "Bosques, parques grandes en suelo ácido, producción de castañas.",
      calendario: { flor: [6, 7], fruto: [10, 11], poda: [12, 1, 2] },
      jardineria: {
        exposicion: "Sol o semisombra.", riego: "Moderado.", suelo: "Ácido (silíceo), fresco; no tolera la caliza.",
        poda: "En invierno.", plagas: "Chancro del castaño, tinta (Phytophthora) y avispilla del castaño.",
      },
    },
    {
      id: "fagus-sylvatica",
      nombres: { ca: "Faig", es: "Haya", lat: "Fagus sylvatica" },
      otrosNombres: "Haya común",
      familia: "Fagaceae", tipoHoja: "simple", follaje: "caduco",
      origen: "Europa; en Cataluña, montañas húmedas (Montseny, Garrotxa, Pirineo)", autoctona: true,
      altura: "25–40 m", rusticidad: "Muy rústico: hasta −30 °C",
      descripcion: "El árbol de las fagedes, bosques sombríos donde casi nada crece debajo. Tiene un tronco gris liso y elegante y unas hojas de un verde muy luminoso en primavera, que en otoño se vuelven cobrizas.",
      identificacion: [
        "Corteza gris, completamente lisa incluso en ejemplares muy viejos.",
        "Hojas ovaladas, con el margen ondulado y sin dientes, y pelitos sedosos en el borde cuando son jóvenes.",
        "Yemas largas, finas y puntiagudas, como cigarrillos.",
        "Frutos: hayucos (nueces triangulares) dentro de una cúpula leñosa con púas blandas.",
        "Colores cobrizos en otoño; los árboles jóvenes conservan las hojas secas en invierno.",
      ],
      ficha: {
        tronco: "Recto, corteza gris plateada y lisa.",
        hojas: "Simples, alternas, 5–10 cm, ovadas, margen entero ondulado.",
        flores: "Amentos globosos colgantes (abril–mayo).",
        fruto: "Cúpula leñosa con 2 hayucos triangulares.",
      },
      confusion: [
        { id: "carpinus-betulus", diferencia: "El carpe tiene las hojas dentadas con los nervios muy marcados y el tronco acanalado." },
        { id: "castanea-sativa", diferencia: "El castaño tiene hojas mucho más largas y con dientes de sierra." },
      ],
      curiosidades: [
        "La Fageda d'en Jordà, en la Garrotxa, es famosa por crecer sobre una colada de lava volcánica.",
        "Hay variedades de jardín con hojas púrpuras ('Purpurea') o ramas llorosas ('Pendula').",
      ],
      usos: "Parques grandes en clima fresco, setos altos, ejemplar aislado.",
      calendario: { flor: [4, 5], fruto: [9, 10], poda: [7, 8, 12, 1] },
      jardineria: {
        exposicion: "Semisombra o sol en clima fresco.", riego: "Moderado-alto: no tolera la sequía.", suelo: "Fresco, bien drenado, sin encharcamientos.",
        poda: "Setos en verano; formación en invierno.", plagas: "Pulgón lanígero del haya y quemaduras por sol y sequía.",
      },
    },
    {
      id: "acer-campestre",
      nombres: { ca: "Auró", es: "Arce", lat: "Acer campestre" },
      otrosNombres: "Arce común, arce menor, auró blanc",
      familia: "Sapindaceae", tipoHoja: "simple", follaje: "caduco",
      origen: "Europa; en Cataluña, bosques caducifolios y setos de zonas húmedas", autoctona: true,
      altura: "10–15 m", rusticidad: "Muy rústico: hasta −25 °C",
      descripcion: "Arce pequeño y robusto de hojas lobuladas pequeñas, propio de bosques mixtos y setos de campo. En otoño se vuelve amarillo dorado. Aguanta muy bien la poda y la ciudad.",
      identificacion: [
        "Hojas opuestas, pequeñas (5–10 cm), con 3–5 lóbulos redondeados.",
        "Al romper el pecíolo sale un líquido lechoso (látex).",
        "Frutos: sámaras dobles con las alas en línea recta horizontal (formando casi 180°).",
        "Ramillas jóvenes a veces con crestas de corcho.",
        "Amarillo dorado en otoño.",
      ],
      ficha: {
        tronco: "Corteza pardo grisácea, finamente agrietada en placas.",
        hojas: "Simples, opuestas, palmatilobuladas (3–5 lóbulos), 5–10 cm, con látex.",
        flores: "Pequeñas, amarillo verdosas, en corimbos erguidos (abril–mayo).",
        fruto: "Disámara con las alas horizontales.",
      },
      confusion: [
        { id: "platanus-hispanica", diferencia: "El plátano tiene hojas mucho más grandes y alternas, y frutos en bolas, no alados." },
        { id: "Acer monspessulanum", diferencia: "El arce de Montpellier tiene hojas de solo 3 lóbulos, más pequeñas y coriáceas." },
      ],
      curiosidades: [
        "Es el arce más resistente a la sequía de Europa.",
        "Su madera clara se usaba para hacer instrumentos musicales y tallas.",
      ],
      usos: "Setos, alineación en calles estrechas, parques, cortavientos.",
      calendario: { flor: [4, 5], fruto: [8, 9, 10], poda: [7, 8, 12, 1] },
      jardineria: {
        exposicion: "Sol o semisombra.", riego: "Bajo-moderado.", suelo: "Cualquiera, incluso calizo.",
        poda: "Setos en verano; formación en invierno (sangra en primavera).", plagas: "Oídio y pulgón.",
      },
    },
  ];

  const CREDITOS = window.CREDITOS_BOSQUE || {};
  for (const e of ESPECIES) {
    e.grupo = "Árboles del medio natural";
    e.fuente = "curso";
    e.fotos = {};
    e.creditos = {};
    for (const tipo of ["planta", "hoja"]) {
      const delRecull = (DEL_RECULL[e.id] || []).includes(tipo);
      const c = CREDITOS[e.id]?.[tipo];
      if (delRecull || c) e.fotos[tipo] = `img/${e.id}-${tipo}.jpg`;
      if (c) e.creditos[tipo] = { autor: c[0], licencia: c[1], url: "https://commons.wikimedia.org/wiki/File:" + c[2] };
    }
    window.ESPECIES_BASE.push(e);
  }
})();
