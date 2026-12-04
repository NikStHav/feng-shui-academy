// Spanish texts for content/sources.js (neutral Spanish, tú). Same order and keys as the English.
export const SCHOOL_ES = {
  title: 'Sobre las fuentes',
  lead: 'Feng Shui Academy enseña una sola escuela y lo dice desde el principio: las Estrellas Voladoras San Yuan Xuan Kong (三元玄空飛星), tal como las dejó por escrito Shen Zhureng y como las enseñan hoy la mayoría de los libros. Otros linajes enseñan algunos puntos de otra manera. Donde es así, esta página y las lecciones nombran la diferencia y dicen qué criterio sigue la app.',
  method: 'Los cálculos (periodos, cartas, estrellas anuales y mensuales) siguen exactamente las reglas clásicas y se comprueban con pruebas automáticas. Los significados de las estrellas y formaciones son los de la tradición, contados en lenguaje sencillo: lo que la tradición considera favorable o difícil y lo que aconseja – no promesas ni predicciones.',
  sourcesH: 'Fuentes',
  choicesH: 'Donde los linajes difieren',
  choiceUse: 'Esta app', choiceOther: 'Otros criterios',
  closing: 'Otros linajes enseñan algunos puntos de otra manera, y la app nombra las diferencias principales. Los errores de hecho se corrigen; la escuela que sigue la app no cambia.',
};
// In the order of SOURCES: [cite (null = same as English), what the app takes from it]
export const SOURCES_ES = [
  ['Qing Nang Ao Yu 青囊奧語 y Tian Yu Jing 天玉經, atribuidos a Yang Yunsong 楊筠松 (dinastía Tang)', 'Los versos clásicos del Xuan Kong: las 24 montañas, el yin y el yang de las montañas, la idea de tiempo y dirección juntos.'],
  ['Jiang Dahong 蔣大鴻, Di Li Bian Zheng 地理辨正 (siglo XVII)', 'La edición comentada de los clásicos sobre la que se basan las escuelas Xuan Kong posteriores.'],
  ['Zi Bai Jue 紫白訣, los versos clásicos sobre las nueve estrellas', 'Las nueve estrellas de los años y los meses y sus significados tradicionales.'],
  ['Shen Zhureng 沈竹礽, Shen Shi Xuan Kong Xue 沈氏玄空學 (publicado en 1925)', 'El método tal como lo usa la app: la carta natal del edificio, las estrellas de reemplazo (替卦), las formaciones de una carta.'],
  [null, 'Un curso moderno en inglés sobre la escuela de la Forma y las Estrellas Voladoras.'],
  [null, 'Una introducción moderna a las Estrellas Voladoras en inglés, con tablas de cartas.'],
  ['Jean Meeus, Astronomical Algorithms (Willmann-Bell, 2.ª edición, 1998)', 'La posición del sol, para Li Chun y el comienzo de cada mes.'],
];
export const CHOICES_ES = {
  north: { point: 'Qué norte', use: 'La brújula magnética, tal como la muestra una brújula normal o el móvil. El valor no se corrige al norte geográfico.', other: 'Algunos practicantes modernos usan el norte geográfico. El luopan clásico es una brújula magnética, y la mayoría de las escuelas lo mantienen.' },
  facing: { point: 'La orientación de un edificio', use: 'El lado que da al espacio más abierto y activo – normalmente la calle y la puerta principal. En un piso, la orientación de todo el edificio.', other: 'Algunas escuelas toman siempre el lado de la puerta principal. En los pisos, algunas usan el lado de las ventanas o el balcón del propio piso en lugar del edificio.' },
  period: { point: 'El periodo de una vivienda', use: 'El año en que se terminó el edificio. Si se terminó en las primeras semanas de un año de cambio de periodo, la app pregunta por Li Chun.', other: 'Algunas escuelas usan el año de la mudanza, o cuentan una gran reforma (tejado nuevo, el interior reconstruido) como un nuevo comienzo.' },
  periods: { point: 'Los periodos', use: 'Nueve periodos de 20 años; el Periodo 9 va de 2024 a 2043.', other: 'Algunos linajes cuentan los periodos de otra manera. La cuenta de 20 años es la que usa la mayoría de las escuelas.' },
  year: { point: 'Cuándo empieza el año', use: 'En Li Chun, el comienzo de la primavera (hacia el 4 de febrero). Los meses empiezan en los términos solares (节).', other: 'Algunos libros populares usan el Año Nuevo chino. Las escuelas de Estrellas Voladoras usan casi todas Li Chun.' },
  replacement: { point: 'Estrellas de reemplazo (替卦)', use: 'Se usan a menos de 3° del borde de una montaña, en los bordes donde las usa la tabla publicada: hacia una montaña vecina de yin/yang contrario, o al cruzar una línea de palacio. Si la estrella que se reemplazaría es el 5, se queda el 5. Puedes desactivarlas para cada vivienda.', other: 'Algunas escuelas no las usan nunca; otras las usan en todos los bordes o a partir de otra distancia; algunas también reemplazan el 5.' },
  void: { point: 'Líneas vacías (空亡)', use: 'Un aviso a menos de 1,5° de la línea entre dos montañas o dos palacios.', other: 'Las escuelas trazan esta zona con anchos distintos, algunas hasta 3°.' },
};
