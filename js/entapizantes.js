/*
 * 6 / ENTAPIZANTES
 * ------------------------------------------------------------
 * Especies del recull del curso (PDF 6). Mismo formato que datos.js.
 * Una foto (planta u hoja) es del recull; la otra, de Wikimedia Commons
 * (autoría en window.CREDITOS_ENTAPIZANTES).
 * La heura (Hedera helix) ya está en Trepadoras: aquí solo se añade
 * también a este apartado, sin duplicarla.
 */
(() => {
  const DEL_RECULL = {
    "cynodon-dactylon": ["hoja"], "zoysia-tenuifolia": ["planta"], "stenotaphrum-secundatum": ["planta"],
    "phyla-nodiflora": ["hoja"], "dymondia-margaretae": ["planta"], "sedum-spurium": ["hoja"], "thymus-serpyllum": ["hoja"],
    "vinca-minor": ["hoja"], "dichondra-repens": ["planta", "hoja"], "erigeron-karvinskianus": ["planta"], "frankenia-laevis": ["planta"],
  };

  const ESPECIES = [
    {
      id: "cynodon-dactylon",
      nombres: { ca: "Grama comuna", es: "Grama común", lat: "Cynodon dactylon" },
      otrosNombres: "Bermuda, grama de jardín",
      familia: "Poaceae", tipoHoja: "simple", follaje: "semicaduco",
      origen: "Regiones cálidas de todo el mundo; muy común en Cataluña", autoctona: true,
      altura: "5–20 cm", rusticidad: "Rústica; amarillea con el frío",
      descripcion: "Gramínea de clima cálido que se extiende con estolones y rizomas, formando céspedes muy resistentes al pisoteo, al calor y a la sequía. En invierno entra en reposo y se vuelve parda.",
      identificacion: [
        "Hojas finas, cortas (2–10 cm) y estrechas, verde grisáceo.",
        "Tallos rastreros (estolones) que enraízan en los nudos y avanzan por el suelo.",
        "Espigas en forma de dedos (3–7) que salen de un mismo punto, como una mano (dactylon = dedo).",
        "Se vuelve amarilla o parda en invierno.",
      ],
      ficha: { tronco: "Estolones y rizomas.", hojas: "Lineares, 2–10 cm, estrechas, con lígula de pelos.", flores: "Espigas digitadas de 2–5 cm (verano).", fruto: "Cariópside diminuta." },
      confusion: [
        { id: "stenotaphrum-secundatum", diferencia: "La grama americana tiene hojas mucho más anchas, romas y de color verde intenso." },
        { id: "zoysia-tenuifolia", diferencia: "La zoysia japonesa forma montículos ondulados, muy densos, de hojas finísimas como pelos." },
      ],
      curiosidades: [
        "En los cultivos es una «mala hierba» difícil de eliminar por sus rizomas.",
        "Muchos campos de golf y de fútbol del sur usan variedades mejoradas de grama.",
      ],
      usos: "Céspedes de bajo consumo, zonas deportivas, taludes.",
      calendario: { flor: [6, 7, 8, 9], fruto: [8, 9, 10], poda: [4, 5, 6, 7, 8, 9] },
      jardineria: { exposicion: "Pleno sol (no tolera la sombra).", riego: "Bajo.", suelo: "Cualquiera, incluso pobre o salino.", poda: "Siega frecuente en verano, a 2–4 cm.", plagas: "Pocas; invade parterres vecinos." },
    },
    {
      id: "zoysia-tenuifolia",
      nombres: { ca: "Grama japonesa", es: "Grama japonesa", lat: "Zoysia tenuifolia" },
      otrosNombres: "Zoysia, césped coreano, musgo japonés",
      familia: "Poaceae", tipoHoja: "simple", follaje: "semicaduco",
      origen: "Asia oriental (Corea, Japón)", autoctona: false,
      altura: "5–15 cm", rusticidad: "Hasta −5 °C; amarillea en invierno",
      descripcion: "Gramínea de hojas finísimas que forma un tapiz muy denso y ondulado, como un musgo, sin necesidad de segar. Muy usada entre losas y en jardines de inspiración japonesa.",
      identificacion: [
        "Hojas extremadamente finas, como pelos o cerdas, verde brillante.",
        "Forma montículos ondulados y blandos, como un musgo (si no se siega).",
        "Tapiz muy denso y lento de crecimiento.",
        "Se vuelve pajiza en invierno.",
      ],
      ficha: { tronco: "Estolones y rizomas cortos.", hojas: "Filiformes, 2–5 cm, finísimas.", flores: "Espigas pequeñas poco visibles (verano).", fruto: "Cariópside diminuta." },
      confusion: [
        { id: "cynodon-dactylon", diferencia: "La grama común tiene hojas más anchas, es más invasora y tiene espigas en dedos." },
        { id: "Ophiopogon japonicus", diferencia: "El ophiopogon es de otra familia, con hojas más largas y gruesas en matas." },
      ],
      curiosidades: [
        "En el recull aparece entre losas de madera: es un uso típico porque aguanta algo de pisoteo.",
        "Puede pasar casi sin segar, lo que la hace muy decorativa.",
      ],
      usos: "Entre losas y piedras, jardín japonés, céspedes ornamentales sin siega.",
      calendario: { flor: [6, 7], fruto: [8, 9], poda: [] },
      jardineria: { exposicion: "Sol o semisombra ligera.", riego: "Bajo-moderado.", suelo: "Bien drenado.", poda: "Opcional; se puede dejar sin segar.", plagas: "Pocas; hongos con exceso de agua." },
    },
    {
      id: "stenotaphrum-secundatum",
      nombres: { ca: "Grama d'ombra", es: "Grama americana", lat: "Stenotaphrum secundatum" },
      otrosNombres: "Césped San Agustín, kikuyo de sombra",
      familia: "Poaceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Costas del Atlántico tropical (América y África)", autoctona: false,
      altura: "10–20 cm", rusticidad: "Hasta −5 °C; se mancha con heladas",
      descripcion: "Gramínea de hoja ancha que forma un césped grueso y esponjoso. Es de las pocas gramas de clima cálido que aguanta la semisombra y también la sal, por eso se usa en jardines costeros.",
      identificacion: [
        "Hojas anchas (5–10 mm), planas y con la punta roma, verde intenso.",
        "Estolones gruesos, aplanados, que corren por encima del suelo.",
        "Césped de aspecto grueso y esponjoso.",
        "Espigas cortas y aplanadas, poco visibles.",
      ],
      ficha: { tronco: "Estolones gruesos y aplanados.", hojas: "Lineares, anchas (5–10 mm), 5–15 cm, ápice romo.", flores: "Espigas aplanadas de 5–10 cm (verano).", fruto: "Cariópside." },
      confusion: [
        { id: "cynodon-dactylon", diferencia: "La grama común tiene hojas finas y no tolera la sombra." },
        { id: "Pennisetum clandestinum", diferencia: "El kikuyo tiene hojas más estrechas y peludas, y es muy invasor." },
      ],
      curiosidades: [
        "No se siembra: se planta a partir de tepes o estolones.",
        "Tolera el agua algo salada.",
      ],
      usos: "Céspedes en semisombra, jardines costeros, bajo árboles.",
      calendario: { flor: [7, 8, 9], fruto: [9, 10], poda: [4, 5, 6, 7, 8, 9, 10] },
      jardineria: { exposicion: "Sol o semisombra.", riego: "Moderado.", suelo: "Cualquiera, tolera la salinidad.", poda: "Siega alta (5–8 cm).", plagas: "Chinches del césped y hongos." },
    },
    {
      id: "phyla-nodiflora",
      nombres: { ca: "Berbena de nucs florits", es: "Lipia", lat: "Phyla nodiflora (Lippia repens)" },
      otrosNombres: "Lippia, hierba de la Princesa",
      sinonimos: ["Lippia repens", "Lippia nodiflora"],
      familia: "Verbenaceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Regiones cálidas de todo el mundo; la de jardín, de Sudamérica", autoctona: false,
      altura: "3–10 cm", rusticidad: "Hasta −8 °C; puede perder hojas con frío",
      descripcion: "Planta rastrera de hojas pequeñas que forma una alfombra muy plana y se cubre de pequeñas flores blancas y rosadas. Es una alternativa al césped que casi no necesita agua ni siega.",
      identificacion: [
        "Hojas pequeñas (1–3 cm), opuestas, con el margen dentado sólo en la mitad superior.",
        "Tallos rastreros que enraízan en los nudos.",
        "Flores diminutas blancas o rosadas en cabezuelas redondeadas, sobre un pedúnculo largo.",
        "Alfombra muy plana, pegada al suelo.",
      ],
      ficha: { tronco: "Tallos rastreros que enraízan.", hojas: "Simples, opuestas, 1–3 cm, dentadas en el ápice.", flores: "Blancas o rosadas en cabezuelas de 1 cm (mayo–octubre).", fruto: "Pequeño, seco." },
      confusion: [
        { id: "dymondia-margaretae", diferencia: "La dymondia tiene hojas estrechas plateadas por debajo y flores amarillas." },
        { id: "Trifolium repens", diferencia: "El trébol blanco tiene hojas de tres folíolos." },
      ],
      curiosidades: [
        "Atrae muchísimas abejas cuando está en flor: ojo si se pisa descalzo.",
        "Puede ahorrar hasta un 70 % del agua de un césped.",
      ],
      usos: "Sustituto del césped, taludes, alcorques, zonas con poco pisoteo.",
      calendario: { flor: [5, 6, 7, 8, 9, 10], fruto: [8, 9, 10], poda: [3, 7] },
      jardineria: { exposicion: "Pleno sol.", riego: "Bajo.", suelo: "Cualquiera, incluso salino.", poda: "Siega ocasional para quitar las flores o igualar.", plagas: "Pocas; en invierno frío puede quedar pardusca." },
    },
    {
      id: "dymondia-margaretae",
      nombres: { ca: "Dymondia", es: "Dymondia", lat: "Dymondia margaretae" },
      otrosNombres: "Alfombra plateada",
      familia: "Asteraceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Sudáfrica (región del Cabo)", autoctona: false,
      altura: "3–5 cm", rusticidad: "Hasta −5 °C",
      descripcion: "Planta tapizante muy baja de hojas estrechas verde grisáceo con el envés blanco, que forma una alfombra densa y resistente a la sequía. En verano saca pequeñas margaritas amarillas.",
      identificacion: [
        "Hojas estrechas (3–8 cm), en rosetas, verde grisáceo por encima.",
        "Envés de la hoja blanco y algo enrollado hacia arriba, que da un aspecto plateado.",
        "Alfombra muy plana y densa, pegada al suelo.",
        "Pequeñas flores amarillas tipo margarita, casi a ras de las hojas.",
      ],
      ficha: { tronco: "Rizomas y tallos rastreros.", hojas: "Simples, lineares, en rosetas, envés blanco.", flores: "Cabezuelas amarillas de 2 cm (verano).", fruto: "Aquenio." },
      confusion: [
        { id: "phyla-nodiflora", diferencia: "La lipia tiene hojas pequeñas verdes dentadas y flores blancas o rosadas." },
        { id: "Gazania", diferencia: "Las gazanias tienen hojas más grandes y flores grandes de colores vivos." },
      ],
      curiosidades: [
        "Aguanta un pisoteo moderado, por eso se planta entre losas.",
        "Lleva el nombre de Margaret Dymond, que la recolectó.",
      ],
      usos: "Entre losas, sustituto del césped en zonas secas, rocallas.",
      calendario: { flor: [6, 7, 8], fruto: [8, 9], poda: [] },
      jardineria: { exposicion: "Pleno sol.", riego: "Bajo.", suelo: "Bien drenado, arenoso.", poda: "No necesita.", plagas: "Muy pocas; se pudre en suelos encharcados." },
    },
    {
      id: "sedum-spurium",
      nombres: { ca: "Sedum rastrer", es: "Sedum bastardo", lat: "Sedum spurium" },
      otrosNombres: "Uña de gato del Cáucaso. Nombre actual: Phedimus spurius",
      sinonimos: ["Phedimus spurius"],
      familia: "Crassulaceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Cáucaso", autoctona: false,
      altura: "5–15 cm", rusticidad: "Muy rústico: hasta −25 °C",
      descripcion: "Planta crasa (suculenta) rastrera de hojas carnosas que forma alfombras densas. En verano se cubre de flores en estrella rosas o rojas. Muy usada en cubiertas verdes.",
      identificacion: [
        "Hojas carnosas, planas y redondeadas (1–3 cm), con el margen dentado en la parte superior.",
        "Hojas opuestas, a menudo con el borde rojizo.",
        "Tallos rastreros que forman una alfombra.",
        "Flores pequeñas en forma de estrella de 5 pétalos, rosas o rojas, en grupos planos.",
      ],
      ficha: { tronco: "Tallos rastreros, algo leñosos.", hojas: "Simples, opuestas, carnosas, 1–3 cm, dentadas.", flores: "Rosas o rojas, estrelladas, en cimas (julio–agosto).", fruto: "Folículos pequeños." },
      confusion: [
        { id: "Sedum album", diferencia: "El sedum blanco tiene hojas pequeñas, cilíndricas como granos de arroz, y flores blancas." },
        { id: "dichondra-repens", diferencia: "La dicondra tiene hojas finas, no carnosas, en forma de riñón." },
      ],
      curiosidades: [
        "Es una de las plantas más usadas en las cubiertas verdes extensivas porque almacena agua en las hojas.",
        "Una ramita suelta enraíza enseguida.",
      ],
      usos: "Cubiertas verdes, rocallas, muros, borduras secas.",
      calendario: { flor: [7, 8], fruto: [9], poda: [9] },
      jardineria: { exposicion: "Sol.", riego: "Muy bajo.", suelo: "Muy drenado, pobre.", poda: "Quitar flores secas.", plagas: "Pocas; se pudre con exceso de agua." },
    },
    {
      id: "thymus-serpyllum",
      nombres: { ca: "Serpoll", es: "Hierbaluna", lat: "Thymus serpyllum" },
      otrosNombres: "Serpol, tomillo rastrero",
      familia: "Lamiaceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Europa; en Cataluña, prados de montaña y Pirineo", autoctona: true,
      altura: "3–10 cm", rusticidad: "Muy rústico: hasta −25 °C",
      descripcion: "Tomillo rastrero que forma pequeñas alfombras aromáticas y se cubre de flores rosas o lilas en verano. Huele al pisarlo, por eso se planta entre piedras de caminos.",
      identificacion: [
        "Hojas muy pequeñas (5–10 mm), opuestas, ovaladas, aromáticas al frotarlas.",
        "Tallos rastreros y finos que enraízan.",
        "Flores pequeñas rosas o lilas en cabezuelas al final de los tallos.",
        "Olor a tomillo, algo más suave.",
      ],
      ficha: { tronco: "Tallitos leñosos rastreros.", hojas: "Simples, opuestas, 5–10 mm, aromáticas.", flores: "Rosas o lilas, en glomérulos (junio–agosto).", fruto: "Núculas diminutas." },
      confusion: [
        { id: "Thymus vulgaris", diferencia: "El tomillo común es una mata erguida de 20–40 cm, con hojas grisáceas enrolladas." },
        { id: "phyla-nodiflora", diferencia: "La lipia no es aromática y sus hojas son algo más grandes y dentadas." },
      ],
      curiosidades: [
        "En el recull aparece escrito «serpillum»: el nombre correcto es serpyllum.",
        "Es una planta melífera muy visitada por abejas.",
      ],
      usos: "Entre piedras de caminos, rocallas, alfombras aromáticas, cubiertas verdes.",
      calendario: { flor: [6, 7, 8], fruto: [8, 9], poda: [9] },
      jardineria: { exposicion: "Pleno sol.", riego: "Bajo.", suelo: "Muy drenado, pobre, mejor calizo.", poda: "Recorte suave tras la floración.", plagas: "Pocas; se pudre con humedad." },
    },
    {
      id: "vinca-minor",
      nombres: { ca: "Vinca petita", es: "Brusela", lat: "Vinca minor" },
      otrosNombres: "Hierba doncella menor, pervinca",
      familia: "Apocynaceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Europa; en Cataluña, bosques húmedos y sombríos", autoctona: true,
      altura: "10–20 cm", rusticidad: "Muy rústica: hasta −25 °C",
      descripcion: "Tapizante de sombra de hojas brillantes y flores azul violeta en primavera. Cubre el suelo bajo los árboles donde el césped no crece.",
      identificacion: [
        "Hojas opuestas, pequeñas (2–4 cm), lanceoladas, verde oscuro brillante y enteras.",
        "Tallos rastreros largos que enraízan en los nudos.",
        "Flores azul violeta de 5 pétalos, que parecen hélices de molinillo, de 2–3 cm.",
        "Látex en los tallos al romperlos.",
      ],
      ficha: { tronco: "Tallos rastreros que enraízan.", hojas: "Simples, opuestas, 2–4 cm, lanceoladas, brillantes.", flores: "Azul violeta, de 2–3 cm (marzo–mayo).", fruto: "Folículos." },
      confusion: [
        { id: "Vinca major", diferencia: "La vinca mayor tiene hojas más grandes y acorazonadas, con pelitos en el borde, y flores más grandes." },
        { id: "hedera-helix", diferencia: "La heura tiene hojas lobuladas, alternas, y trepa con raíces adventicias." },
      ],
      curiosidades: [
        "Contiene alcaloides de los que derivan medicamentos (vincamina).",
        "Pétalos «girados» como un molinillo: es un rasgo de su familia, la de la adelfa.",
      ],
      usos: "Cubresuelos de sombra, bajo árboles, taludes sombríos.",
      calendario: { flor: [3, 4, 5], fruto: [6, 7], poda: [6] },
      jardineria: { exposicion: "Semisombra o sombra.", riego: "Moderado.", suelo: "Fresco y con humus.", poda: "Recorte tras la floración para densificar.", plagas: "Pocas; roya ocasional." },
    },
    {
      id: "dichondra-repens",
      nombres: { ca: "Dicondra", es: "Oreja de ratón", lat: "Dichondra repens" },
      otrosNombres: "Dicondra",
      familia: "Convolvulaceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Australia y Nueva Zelanda (y especies parecidas en América)", autoctona: false,
      altura: "3–8 cm", rusticidad: "Hasta −5 °C",
      descripcion: "Tapizante de hojas redondas en forma de riñón que forma un césped muy fino y uniforme sin gramíneas. Ideal entre losas, en zonas con poco pisoteo y en semisombra.",
      identificacion: [
        "Hojas pequeñas (1–2,5 cm), redondas o en forma de riñón, verde brillante, con un pecíolo largo.",
        "Tallos rastreros finos que enraízan en los nudos.",
        "Alfombra muy uniforme y baja, como un césped de hojas redondas.",
        "Flores diminutas verdosas, casi invisibles, escondidas entre las hojas.",
      ],
      ficha: { tronco: "Tallos rastreros finos.", hojas: "Simples, reniformes, 1–2,5 cm, pecíolo largo.", flores: "Diminutas, verdosas (primavera–verano).", fruto: "Cápsula pequeña." },
      confusion: [
        { id: "Hydrocotyle", diferencia: "La hidrocótila tiene hojas redondas con el pecíolo en el centro (como una sombrilla) y el borde festoneado." },
        { id: "Soleirolia soleirolii", diferencia: "Las lágrimas de bebé tienen hojas diminutas de pocos milímetros." },
      ],
      curiosidades: [
        "Es de la familia de las campanillas (Convolvulaceae), no de las gramíneas.",
        "Hay una variedad plateada colgante ('Silver Falls') muy usada en macetas.",
      ],
      usos: "Sustituto del césped, entre losas, alcorques, macetas.",
      calendario: { flor: [5, 6, 7], fruto: [7, 8], poda: [] },
      jardineria: { exposicion: "Sol suave o semisombra.", riego: "Moderado.", suelo: "Fértil y drenado.", poda: "Siega alta ocasional.", plagas: "Caracoles, babosas y pulguilla." },
    },
    {
      id: "erigeron-karvinskianus",
      nombres: { ca: "Erigeron", es: "Erigeron", lat: "Erigeron karvinskianus" },
      otrosNombres: "Margarita mexicana, vittadinia",
      familia: "Asteraceae", tipoHoja: "simple", follaje: "perenne",
      origen: "México y Centroamérica", autoctona: false,
      altura: "15–30 cm", rusticidad: "Hasta −8 °C",
      descripcion: "Planta de pequeñas margaritas blancas que se vuelven rosadas al envejecer, por lo que en la misma mata hay flores de dos colores. Florece casi todo el año y coloniza muros y grietas.",
      identificacion: [
        "Pequeñas margaritas (1,5–2 cm) con muchos pétalos finos y el centro amarillo.",
        "Flores blancas que pasan a rosa al envejecer: dos colores a la vez.",
        "Hojas pequeñas, estrechas, a veces con 3 lóbulos en la punta.",
        "Tallos finos y ramificados que forman una mata suelta y colgante.",
        "Crece en muros, grietas de piedra y escaleras.",
      ],
      ficha: { tronco: "Tallos finos y ramificados.", hojas: "Simples, alternas, 1–3 cm, lanceoladas o trilobuladas.", flores: "Cabezuelas blancas a rosas, centro amarillo (marzo–noviembre).", fruto: "Aquenio con vilano." },
      confusion: [
        { id: "Bellis perennis", diferencia: "La margarita de los prados tiene las hojas en roseta basal y una flor por tallo." },
        { id: "frankenia-laevis", diferencia: "La franquenia tiene hojas diminutas tipo brezo y flores rosas de 5 pétalos." },
      ],
      curiosidades: [
        "Se siembra sola en los muros: en algunos lugares se ha naturalizado.",
        "Es una de las plantas con floración más larga del jardín mediterráneo.",
      ],
      usos: "Muros, rocallas, escaleras, borduras, macetas colgantes.",
      calendario: { flor: [3, 4, 5, 6, 7, 8, 9, 10, 11], fruto: [6, 7, 8, 9, 10], poda: [2, 3] },
      jardineria: { exposicion: "Sol o semisombra.", riego: "Bajo.", suelo: "Cualquiera bien drenado, incluso grietas.", poda: "Recorte fuerte a finales de invierno.", plagas: "Muy pocas." },
    },
    {
      id: "frankenia-laevis",
      nombres: { ca: "Franquènia", es: "Brezo de mar", lat: "Frankenia laevis" },
      otrosNombres: "Albohol",
      familia: "Frankeniaceae", tipoHoja: "simple", follaje: "perenne",
      origen: "Costas de Europa y Mediterráneo; en Cataluña, litoral y saladares", autoctona: true,
      altura: "5–15 cm", rusticidad: "Hasta −10 °C",
      descripcion: "Pequeña mata rastrera de hojas diminutas, parecida a un brezo, que vive en arenales y rocas junto al mar. Forma alfombras que en primavera se cubren de florecitas rosas.",
      identificacion: [
        "Hojas diminutas (2–5 mm), estrechas y con el margen enrollado, parecidas a las del brezo.",
        "Tallos rastreros y ramificados, rojizos.",
        "Flores pequeñas rosas de 5 pétalos, sentadas sobre los tallos.",
        "Alfombra densa, verde oscuro o rojiza.",
        "Crece cerca del mar, tolera la sal.",
      ],
      ficha: { tronco: "Tallitos leñosos rastreros.", hojas: "Simples, opuestas, lineares, 2–5 mm, revolutas.", flores: "Rosas, de 5 pétalos, 5–8 mm (mayo–agosto).", fruto: "Cápsula diminuta." },
      confusion: [
        { id: "Erica", diferencia: "Los brezos son arbustos erguidos, con flores en campanita y viven en suelo ácido, no junto al mar." },
        { id: "erigeron-karvinskianus", diferencia: "El erigeron tiene flores tipo margarita y hojas más grandes." },
      ],
      curiosidades: [
        "Elimina el exceso de sal por unas glándulas de las hojas.",
        "La foto del recull la muestra junto al mar en la Costa Brava.",
      ],
      usos: "Jardín costero, rocallas, cubiertas verdes, sustituto del césped sin pisoteo.",
      calendario: { flor: [5, 6, 7, 8], fruto: [8, 9], poda: [9] },
      jardineria: { exposicion: "Pleno sol.", riego: "Muy bajo.", suelo: "Arenoso, pedregoso o salino, muy drenado.", poda: "Mínima.", plagas: "Muy pocas." },
    },
  ];

  const CREDITOS = window.CREDITOS_ENTAPIZANTES || {};
  for (const e of ESPECIES) {
    e.grupo = "Entapizantes";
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

  // La heura también es entapizante (está en Trepadoras)
  const heura = window.ESPECIES_BASE.find((e) => e.id === "hedera-helix");
  if (heura) heura.otrosGrupos = [...new Set([...(heura.otrosGrupos || []), "Entapizantes"])];
})();
