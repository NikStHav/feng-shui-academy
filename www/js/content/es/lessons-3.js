// Spanish texts of lessons 12–16 (neutral Spanish, tú). Same structure as the English.
export const LESSONS_ES_3 = {
  combos: { title: 'Leer las combinaciones', summary: 'La estrella de montaña y la de agua juntas en cada palacio',
    body: `<p>Ahora cada palacio tiene tres números: la estrella de montaña, la estrella del periodo y la estrella de agua. Leer una carta significa leer la <b>pareja de estrella de montaña y estrella de agua</b> de cada palacio – con tres preguntas:</p>
<ol><li><b>¿Están en su tiempo?</b> En el Periodo 9, un 9, un 1 o un 2 tienen el apoyo del tiempo; un 3, un 4, un 6 o un 7, menos (lección 9).</li>
<li><b>¿Dónde están?</b> Una buena <b>estrella de agua</b> quiere espacio abierto, movimiento, una puerta o una ventana: eso la «activa». Una buena <b>estrella de montaña</b> quiere algo sólido y tranquilo: una pared, un armario alto, un dormitorio.</li>
<li><b>¿Cómo se encuentran sus elementos?</b> Generación, control o el mismo elemento (lección 2).</li></ol>
<div data-diagram="combos"></div>
<h3>Combinaciones clásicas</h3>
<p>Algunas parejas tienen nombre propio en los textos clásicos. Las más conocidas: el <b>1 y el 4</b> (四一同宮) para el estudio y la buena reputación, el <b>1 y el 6</b> para la autoridad, el <b>8 y el 9</b> para las celebraciones. Entre las difíciles: el <b>2 y el 5</b> (las dos estrellas de la enfermedad), el <b>2 y el 3</b> («Buey que lucha», 鬥牛煞, peleas), el <b>6 y el 7</b> («Espadas cruzadas», 交劍煞) y el <b>7 y el 9</b> (la tradición advierte del fuego).</p>
<h3>En la casa de ejemplo</h3>
<ul><li>El <b>Oeste</b> tiene montaña 6 y agua 1 – el metal genera agua, el clásico 1-6.</li>
<li>El <b>Este</b> (2-5) y el <b>Noroeste</b> (5-2) tienen juntas las dos estrellas de la enfermedad: lugares que conviene mantener tranquilos, no para un dormitorio.</li>
<li>El <b>Norte</b>, el asiento, tiene la estrella de montaña <b>9</b> – la estrella regente del Periodo 9, en la parte trasera de la casa, donde deben estar las estrellas de montaña.</li></ul>
<p class="tip">Las combinaciones describen tendencias que ve la tradición, no un destino. Un palacio difícil se usa como trastero, baño o un pasillo tranquilo; es todo lo que pide la tradición.</p>`,
    quiz: [
      { q: 'Una estrella de agua en su tiempo quiere…', opts: ['una pared sólida', 'espacio abierto, movimiento, una puerta', 'oscuridad', 'una cama'], a: 1, ex: 'Las estrellas de agua se activan con espacio abierto y movimiento; a las estrellas de montaña les gusta algo sólido y tranquilo.' },
      { q: '¿Qué pareja es la combinación clásica de la tradición para el estudio?', opts: ['El 2 y el 5', 'El 6 y el 7', 'El 1 y el 4', 'El 7 y el 9'], a: 2, ex: '四一同宮 – el 1 y el 4 juntos – es la combinación clásica para el estudio y la buena reputación.' },
      { q: 'En la casa de ejemplo, ¿qué palacio tiene el 2 y el 5 juntos?', opts: ['El Sur', 'El Oeste', 'El Este', 'El Norte'], a: 2, ex: 'El Este tiene montaña 2 y agua 5 (y el Noroeste 5 y 2).' },
    ] },

  special: { title: 'Cartas especiales', summary: 'Estrellas dobles, combinaciones de diez, sartas, Fu Yin y Fan Yin',
    body: `<p>Algunas cartas tienen un patrón que recorre toda la casa. La tradición los llama <b>formaciones</b> (格局, <i>gé jú</i>). La app las nombra debajo de cada carta de una casa; esto es lo que significan.</p>
<h3>Dónde caen las estrellas del periodo</h3>
<ul><li><b>Montaña próspera, agua próspera</b> (旺山旺水): la estrella de montaña del periodo en el asiento, su estrella de agua en la orientación – la mejor disposición.</li>
<li><b>Montaña arriba, agua abajo</b> (上山下水): al revés – la estrella de montaña del periodo en la orientación, su estrella de agua en el asiento. La tradición lo corrige con el entorno: agua o espacio abierto detrás, algo sólido delante.</li>
<li><b>Estrellas dobles en la orientación</b> (雙星到向) o <b>en el asiento</b> (雙星到坐): las dos estrellas del periodo en un mismo lado.</li></ul>
<h3>Patrones en cada palacio</h3>
<ul><li><b>Combinación de diez</b> (合十): la estrella de montaña (o de agua) y la estrella del periodo suman diez en cada palacio.</li>
<li><b>Sartas</b>: las tres estrellas de cada palacio son consecutivas (sarta de perlas, 連珠, como 7-8-9) o forman 1-4-7, 2-5-8, 3-6-9 (sarta de los padres, 父母三般卦).</li>
<li><b>Fu Yin</b> (伏吟) y <b>Fan Yin</b> (反吟): el 5 en el centro de la carta de montaña o de agua, repitiendo el Lo Shu o volando contra él – ambas se consideran difíciles.</li></ul>
<div data-diagram="special"></div>
<p>La <b>casa de ejemplo</b> tiene <b>estrellas dobles en la orientación</b>: los dos 8 están en el Sur. En el Periodo 8 eso pedía espacio abierto delante y también algo sólido allí, para la estrella de montaña. En el Periodo 9 el 8 está en retirada – la formación todavía ayuda, pero menos que antes.</p>
<p class="tip">Una formación es un marco, no un veredicto. La mayoría de las casas no tiene ninguna; los palacios dicen mucho igualmente. Y una formación «difícil» se contrasta primero con el entorno real – la escuela de la Forma de la lección 6 va primero.</p>`,
    quiz: [
      { q: '¿Qué es «montaña arriba, agua abajo» (上山下水)?', opts: ['La mejor disposición', 'La estrella de montaña del periodo en la orientación y su estrella de agua en el asiento', 'Las dos estrellas del periodo en la orientación', 'El 5 en el centro'], a: 1, ex: 'Es la disposición invertida: la estrella de montaña delante y la estrella de agua detrás.' },
      { q: 'En una combinación de diez, ¿qué dos estrellas suman diez en cada palacio?', opts: ['La estrella de montaña y la de agua', 'La estrella de montaña o la de agua y la estrella del periodo', 'La estrella anual y la mensual', 'La estrella del periodo y el año'], a: 1, ex: 'La estrella de montaña o la estrella de agua suma diez con la estrella del periodo, en cada palacio.' },
      { q: '¿Qué formación tiene la casa de ejemplo?', opts: ['Estrellas dobles en la orientación', 'Estrellas dobles en el asiento', 'Fan Yin', 'Una sarta de perlas'], a: 0, ex: 'Los dos 8 están en el Sur, el palacio de la orientación: estrellas dobles en la orientación.' },
    ] },

  time: { title: 'Estrellas del tiempo: años, meses y las aflicciones', summary: '5 Amarillo, 2 Negro, Tai Sui, Rompedor del Año, Tres Asesinos',
    body: `<p>La carta de la casa es la misma mientras el edificio siga en pie. Encima de ella vienen las <b>estrellas del tiempo</b>, que cambian cada año y cada mes.</p>
<h3>Las estrellas anuales</h3>
<p>Cada año hay una estrella en el centro que vuela <b>hacia delante</b>. El año empieza en <b>Li Chun</b>, hacia el 4 de febrero – no el 1 de enero, ni en el Año Nuevo chino. La estrella central baja uno cada año: 2026 tuvo el 1 en el centro, <b>2027 tiene el 9</b>, 2028 el 8.</p>
<div data-diagram="yearstars"></div>
<h3>Las estrellas mensuales</h3>
<p>Los meses vuelan de la misma manera, empezando en los términos solares (节), hacia el día 4–8 de cada mes. En un año de la Rata, el Conejo, el Caballo o el Gallo, el primer mes tiene el 8 en el centro; en un año del Buey, el Dragón, la Cabra o el Perro, el 5; en un año del Tigre, la Serpiente, el Mono o el Cerdo, el 2. Después, uno menos cada mes.</p>
<h3>Las aflicciones</h3>
<ul><li><b>5 Amarillo</b> (五黃) y <b>2 Negro</b> (二黑): donde caigan en un año, la tradición aconseja mantener la zona tranquila – sin obras, sin excavar, sin reformas grandes – y usa metal para debilitar su tierra (lección 15).</li>
<li><b>Tai Sui</b> (太歲), el Gran Duque del año, está en la montaña del animal del año. La tradición aconseja no excavar ni construir allí, y no sentarse mirándolo.</li>
<li><b>El Rompedor del Año</b> (歲破) es la montaña justo enfrente del Tai Sui – también se deja sin tocar.</li>
<li><b>Tres Asesinos</b> (三煞) abarca una dirección entera. La tradición aconseja sentarse de espaldas a ella y no mirándola, y no empezar obras allí.</li></ul>
<h3>En la casa de ejemplo</h3>
<p>En 2027 el 5 Amarillo está en el <b>Norte</b> – el asiento de la casa de ejemplo, donde está su estrella de montaña 9. La tradición mantendría el Norte tranquilo este año: sin reformas allí, sin meter muebles pesados nuevos. El 2 Negro está en el Oeste, con la montaña 6 y el agua 1.</p>
<p class="tip">Las estrellas anuales importan sobre todo donde las propias estrellas de la casa ya son sensibles, y donde hay actividad: una puerta principal, una habitación muy usada. La pantalla «Este año» y «Mostrar las estrellas de este año» en tu casa las juntan por ti.</p>`,
    quiz: [
      { q: '¿Cuándo empieza el año de las estrellas anuales?', opts: ['El 1 de enero', 'En el Año Nuevo chino', 'En Li Chun, hacia el 4 de febrero', 'En el solsticio de invierno'], a: 2, ex: 'Los años de las Estrellas Voladoras empiezan en Li Chun, el comienzo de la primavera, hacia el 4 de febrero.' },
      { q: '2026 tuvo el 1 en el centro. ¿Qué estrella está en el centro en 2027?', opts: ['2', '9', '1', '5'], a: 1, ex: 'La estrella central baja uno cada año: 1, luego 9.' },
      { q: '¿Qué aconseja la tradición donde cae el 5 Amarillo en un año?', opts: ['Empezar una reforma allí', 'Mantener la zona tranquila y usar metal', 'Poner fuego allí', 'Nada – solo importa en el Periodo 5'], a: 1, ex: 'Mantener la zona tranquila – sin obras ni excavaciones – y usar metal para debilitar su tierra.' },
    ] },
  remedies: { title: 'Remedios con los cinco elementos', summary: 'Lo que hace la tradición, lo que no hace y lo que es marketing moderno',
    body: `<p>Cuando un palacio tiene una estrella difícil, la tradición tiene tres maneras de tratarla, en este orden:</p>
<ol><li><b>Usar la habitación para otra cosa.</b> Un palacio difícil se convierte en el trastero, el baño, el pasillo tranquilo. Los mejores palacios se quedan con el dormitorio, el escritorio, la puerta principal. Es el remedio más importante, y no cuesta nada.</li>
<li><b>Mantenerla tranquila o activarla.</b> El movimiento, el ruido y las puertas abiertas «despiertan» una estrella – bueno para una estrella de agua en su tiempo, no para el 5 ni el 2. Deja tranquila una zona difícil.</li>
<li><b>Usar los elementos.</b> La tradición debilita una estrella difícil con el elemento que ella <b>genera</b>, que le quita fuerza: metal para la tierra del 2 y del 5, fuego para la madera del 3, agua para el metal del 7.</li></ol>
<div data-diagram="remedy"></div>
<h3>Qué significa esto en una casa</h3>
<p>«Metal» puede ser una lámpara de metal, un cuenco de latón, un móvil de viento de metal con tubos huecos, el blanco y los colores metálicos. «Fuego» puede ser luz cálida y rojo. «Agua» puede ser agua quieta o azul oscuro. Nada tiene que ser caro ni exótico – lo que cuenta es el elemento.</p>
<h3>Lo que la tradición no hace</h3>
<p class="tip">Los textos clásicos trabajan con el terreno, el agua, las montañas, los elementos y el tiempo. Muchos productos que se venden hoy como «curas» de feng shui – figuritas, cristales especiales, amuletos, cuencos de monedas para la riqueza – son marketing moderno, no parte del método clásico. Este curso no vende ni recomienda ninguno. Y ningún remedio sustituye a un médico, a un abogado o a una reparación: si algo de la casa está roto, arréglalo.</p>
<p>En la <b>casa de ejemplo</b>, el Este (2-5) y el Noroeste (5-2) serían los lugares para el trastero o el baño, con un objeto de metal si se usan. En 2027, con el 5 anual en el Norte, el asiento se deja tranquilo durante el año.</p>`,
    quiz: [
      { q: '¿Cuál es el primer remedio de la tradición?', opts: ['Comprar una figurita', 'Usar la habitación para otra cosa', 'Mudarse', 'Pintarlo todo de rojo'], a: 1, ex: 'Usar un palacio difícil como trastero o baño, y los mejores palacios para vivir, va primero y no cuesta nada.' },
      { q: '¿Qué elemento debilita la tierra del 2 y del 5?', opts: ['Fuego', 'Madera', 'Metal', 'Agua'], a: 2, ex: 'La tierra genera metal, así que el metal le quita fuerza a la tierra.' },
      { q: '¿Por qué evita la tradición el fuego junto al 5?', opts: ['El fuego genera tierra y alimentaría al 5', 'El fuego controla la tierra con demasiada fuerza', 'El fuego siempre es malo', 'No lo evita; el fuego es el remedio'], a: 0, ex: 'El fuego genera tierra: reforzaría al 5 en lugar de debilitarlo.' },
    ] },

  reading: { title: 'Juntarlo todo: leer una casa', summary: 'La casa de ejemplo, paso a paso – y elegir fechas',
    body: `<p>Todo se junta en una lectura. Los practicantes siguen más o menos el mismo orden cada vez:</p>
<ol><li><b>Mirar primero el lugar.</b> La calle, el terreno, los vecinos, de dónde viene la luz, la puerta principal (lección 6). La carta nunca se impone a lo que ves.</li>
<li><b>Medir la orientación</b> con cuidado, tres veces (lección 5), y comprobar las líneas vacías.</li>
<li><b>Encontrar el periodo</b> del edificio (lección 8) y <b>construir la carta</b> (lecciones 10–11).</li>
<li><b>Buscar una formación</b> (lección 13).</li>
<li><b>Leer cada palacio</b>: si las estrellas están en su tiempo, la pareja de estrellas, el uso de la habitación (lecciones 9 y 12).</li>
<li><b>Añadir las estrellas del tiempo</b> de este año y este mes (lección 14).</li>
<li><b>Decidir los remedios</b>, empezando por el uso de las habitaciones (lección 15).</li></ol>
<div data-diagram="sample"></div>
<h3>La casa de ejemplo, leída</h3>
<ul><li><b>Forma:</b> orientada al Sur, hacia una calle tranquila, con un jardín detrás.</li>
<li><b>Carta:</b> Periodo 8, orientación Sur 2 – estrellas dobles en la orientación.</li>
<li><b>Sur (orientación, 8-3-8):</b> la puerta principal y una zona de estar abierta mantienen activa la estrella de agua 8, que está en retirada; una estantería sólida allí le da a la estrella de montaña 8 algo en lo que apoyarse.</li>
<li><b>Norte (asiento, 9-4-7):</b> la estrella de montaña 9 – la estrella regente del Periodo 9 – en la parte trasera. Un buen lugar para el dormitorio principal. En 2027 el 5 anual está aquí, así que este año no hay reformas en el Norte.</li>
<li><b>Oeste (6-1-1):</b> el clásico 1-6, con la estrella de agua próxima 1 – un buen lugar para un despacho o una oficina en casa.</li>
<li><b>Este (2-6-5) y Noroeste (5-9-2):</b> el 2 y el 5 juntos – trastero, baño, cuarto de servicio.</li></ul>
<h3>Elegir fechas</h3>
<p>Mudarse, empezar una reforma, abrir un negocio: la tradición también elige <b>cuándo</b>. La elección de fechas (擇日) es una disciplina propia, basada en el calendario chino. BaZi Academy tiene un almanaque para ello; este curso solo añade una regla de las Estrellas Voladoras: no empezar obras en la zona del 5 Amarillo, el 2 Negro, el Tai Sui o el Rompedor del Año de este año.</p>
<p class="tip">Has terminado el curso. Pruébalo en tu propia casa – y recuerda que una lectura describe lo que la tradición ve en un lugar. Lo que hagas con tu casa depende de ti.</p>`,
    quiz: [
      { q: '¿Qué va primero en una lectura?', opts: ['La carta', 'Las estrellas anuales', 'Mirar el lugar en sí', 'Los remedios'], a: 2, ex: 'La forma va primero: la calle, el terreno, la luz y la puerta principal. La carta nunca se impone a lo que ves.' },
      { q: 'En la casa de ejemplo, ¿dónde iría el dormitorio principal?', opts: ['En el Este (2-5)', 'En el Norte, con la estrella de montaña 9', 'En el Noroeste (5-2)', 'En el centro'], a: 1, ex: 'El Norte tiene la estrella de montaña 9, la estrella regente del Periodo 9, en la parte trasera de la casa – bueno para descansar.' },
      { q: '¿Qué añaden las Estrellas Voladoras a la elección de una fecha para obras?', opts: ['Nada', 'No empezar en la zona del 5 Amarillo, el 2 Negro, el Tai Sui o el Rompedor del Año de este año', 'Empezar siempre el 4 de febrero', 'Empezar solo en el Periodo 9'], a: 1, ex: 'Las obras no se empiezan en las zonas de las aflicciones del año.' },
    ] },
};
