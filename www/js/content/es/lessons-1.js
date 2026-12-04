// Spanish texts of lessons 1–6 (neutral Spanish, tú). Same structure as the English: title, summary, body (HTML with
// the same data-diagram pictures) and the quiz with the same right answers.
export const LESSONS_ES_1 = {
  what: { title: 'Qué es el feng shui – y qué no es', summary: 'El qi, las dos escuelas, el asiento y la orientación',
    body: `<p><b>Feng shui</b> (風水, <i>fēng shuǐ</i>) significa «viento y agua». El nombre viene de uno de los textos más antiguos sobre el tema, el <i>Libro de los Enterramientos</i> (葬書), atribuido a Guo Pu (siglo IV): <i>«El qi cabalga el viento y se dispersa; se retiene donde se encuentra con el agua.»</i></p>
<p>El <b>qi</b> (氣) es la idea central: la fuerza vital o energía que se mueve por la tierra, por los edificios y por las personas. El feng shui se pregunta dónde se acumula el qi, dónde pasa con prisa y dónde se estanca – y cómo se puede organizar una casa para que apoye a las personas que viven en ella.</p>
<h3>Dos escuelas, una práctica</h3>
<ul><li><b>Escuela de la Forma</b> (巒頭, <i>luán tóu</i>, «cabezas de montaña»): lee el paisaje y el edificio – colinas, agua, caminos, edificios vecinos, la forma de las habitaciones. Es la parte más antigua.</li>
<li><b>Escuela de la Brújula</b> (理氣, <i>lǐ qì</i>, «el patrón del qi»): lee las direcciones y el tiempo con la brújula. Las <b>Estrellas Voladoras</b> (玄空飛星), el método de este curso, pertenecen a ella, igual que las <b>Ocho Mansiones</b> (八宅).</li></ul>
<p>Los practicantes usan las dos. Un dicho clásico lo expresa así: <i>la forma es el cuerpo, la brújula es cómo funciona</i> (巒頭為體，理氣為用). Una carta nunca sustituye a mirar el lugar real.</p>
<h3>Asiento y orientación</h3>
<p>Todo edificio tiene una <b>orientación</b> (向, <i>xiàng</i>) – la parte delantera, donde recibe el qi, normalmente el lado de la entrada principal y la calle – y un <b>asiento</b> (坐, <i>zuò</i>), la parte trasera, que da apoyo. En las Estrellas Voladoras todo parte de esta única dirección.</p>
<div data-diagram="sit-face"></div>
<p class="tip">En un piso, las escuelas difieren: la mayoría toma la orientación de todo el edificio (el lado de su entrada principal); algunas toman el lado del piso con más luz y apertura, como el balcón. Este curso usa la orientación del edificio y menciona el otro criterio donde importa.</p>
<h3>Lo que el feng shui no es</h3>
<p>No es decoración de interiores, y no es una tienda de amuletos. Muchas «curas» que se venden en su nombre son marketing moderno. La práctica tradicional trata del lugar, la dirección y el tiempo – y de cómo usas tus habitaciones.</p>
<p class="note">El feng shui es conocimiento tradicional para aprender y reflexionar. No sustituye a un peritaje del edificio, a un médico ni al consejo profesional.</p>`,
    quiz: [
      { q: '¿Qué significa «feng shui» literalmente?', opts: ['Tierra y cielo', 'Viento y agua', 'Luz y sombra', 'Montaña y río'], a: 1, ex: '風 es viento, 水 es agua – del antiguo dicho según el cual el qi se dispersa con el viento y el agua lo retiene.' },
      { q: '¿A qué escuela pertenecen las Estrellas Voladoras?', opts: ['Escuela de la Forma', 'Escuela de la Brújula', 'A ninguna', 'A las dos por igual'], a: 1, ex: 'Las Estrellas Voladoras leen las direcciones y el tiempo con la brújula: escuela de la Brújula (理氣).' },
      { q: '¿Qué es la «orientación» de un edificio?', opts: ['El lado con más ventanas', 'La parte trasera que da apoyo', 'La parte delantera, donde recibe el qi', 'La dirección del norte magnético'], a: 2, ex: 'La orientación (向) es la parte delantera – normalmente el lado de la entrada principal y la calle. El asiento (坐) es la parte trasera.' },
    ] },

  elements: { title: 'El yin y el yang y los cinco elementos', summary: 'Generar, controlar y debilitar',
    body: `<p>Dos ideas recorren toda la metafísica china, y el feng shui usa las dos constantemente.</p>
<h3>Yin y yang</h3>
<p>El <b>yin</b> (陰) es la ladera en sombra de la colina: quieta, receptiva, oscura, silenciosa. El <b>yang</b> (陽) es la ladera soleada: activa, luminosa, en movimiento. Ninguno es bueno ni malo – un dormitorio pide más yin, un salón más yang. En las Estrellas Voladoras, el yin y el yang también deciden si una estrella vuela <b>hacia delante o hacia atrás</b> por la casa (lección 11).</p>
<h3>Los cinco elementos</h3>
<p>Los <b>cinco elementos</b> (五行, <i>wǔ xíng</i>, mejor «cinco fases») son <b>Madera, Fuego, Tierra, Metal y Agua</b>. Cada una de las nueve estrellas pertenece a uno de ellos, y también cada dirección. Toca los botones para ver cómo se relacionan:</p>
<div data-diagram="elements"></div>
<ul><li><b>Generación</b> (生): la Madera alimenta el Fuego, el Fuego hace Tierra (ceniza), la Tierra da Metal, el Metal lleva Agua (condensación), el Agua nutre la Madera.</li>
<li><b>Control</b> (剋): la Madera rompe la Tierra, la Tierra contiene el Agua, el Agua apaga el Fuego, el Fuego funde el Metal, el Metal corta la Madera.</li>
<li><b>Debilitamiento</b> (洩): lo que un elemento genera lo agota. El Fuego debilita la Madera, el Metal debilita la Tierra, el Agua debilita el Metal.</li></ul>
<h3>Por qué importa en casa</h3>
<p>La forma tradicional de tratar una estrella difícil es suave: no se lucha contra ella, se la <b>debilita</b>. El 2 y el 5 son estrellas de Tierra, así que la tradición usa <b>Metal</b> (latón, un cuenco de metal), que la Tierra genera y que por eso la agota. El Fuego las alimentaría – el error clásico es una lámpara roja en la zona del 5 Amarillo. Una estrella buena, en cambio, se apoya con el elemento que la genera.</p>
<p class="tip">Los cinco elementos son también el núcleo del BaZi, la carta natal china. BaZi Academy los enseña a fondo.</p>`,
    quiz: [
      { q: '¿Qué elemento genera el Fuego?', opts: ['Agua', 'Madera', 'Metal', 'Tierra'], a: 1, ex: 'La Madera alimenta el Fuego en el ciclo de generación.' },
      { q: 'El 5 Amarillo es una estrella de Tierra. ¿Qué elemento la debilita según la tradición?', opts: ['Fuego', 'Madera', 'Metal', 'Agua'], a: 2, ex: 'La Tierra genera Metal, así que el Metal agota la Tierra. El Fuego la alimentaría.' },
      { q: '¿Qué elemento controla el Agua?', opts: ['Tierra', 'Fuego', 'Madera', 'Metal'], a: 0, ex: 'La Tierra contiene el Agua.' },
    ] },

  bagua: { title: 'Los ocho trigramas y el Bagua del Cielo Posterior', summary: 'Ocho direcciones, ocho trigramas, ocho miembros de la familia',
    body: `<p>Un <b>trigrama</b> (卦, <i>guà</i>) es una pila de tres líneas, cada una entera (yang) o partida (yin). Hay exactamente ocho, y en feng shui cada uno representa una dirección.</p>
<p>La disposición que se usa para las direcciones es el <b>Bagua del Cielo Posterior</b> (後天八卦), tradicionalmente vinculado al rey Wen de Zhou. Describe el mundo en movimiento – las estaciones y el curso del día: el Fuego en el Sur (mediodía, verano), el Agua en el Norte (medianoche, invierno), el Trueno en el Este (mañana, primavera), el Lago en el Oeste (tarde, otoño). Toca un trigrama:</p>
<div data-diagram="bagua"></div>
<h3>La familia de los trigramas</h3>
<p>Cada trigrama es también un miembro de una familia: el Cielo ☰ el padre, la Tierra ☷ la madre, y tres hijos y tres hijas. La lectura tradicional de una casa a veces relaciona una dirección con el miembro de la familia de su trigrama – el Noroeste con el padre, el Suroeste con la madre.</p>
<h3>Los números</h3>
<p>Cada dirección tiene además un número, del cuadrado Lo Shu de la próxima lección: Norte 1, Suroeste 2, Este 3, Sureste 4, el centro 5, Noroeste 6, Oeste 7, Noreste 8, Sur 9. Estos números son las <b>nueve estrellas</b> – y sus palacios «de origen».</p>
<p class="tip">Existe también una disposición del <b>Cielo Anterior</b> (先天八卦), con el Cielo en el Sur y la Tierra en el Norte. Describe el orden ideal y se usa en otros métodos. Para las direcciones de la casa, el feng shui usa la disposición del Cielo Posterior. I Ching Academy explica las dos.</p>`,
    quiz: [
      { q: '¿Qué trigrama está en el Sur en el Bagua del Cielo Posterior?', opts: ['Kan, Agua', 'Li, Fuego', 'Qian, Cielo', 'Zhen, Trueno'], a: 1, ex: 'Li ☲, el Fuego, está en el Sur: mediodía y verano.' },
      { q: '¿Cuál es el número Lo Shu del Noroeste?', opts: ['2', '4', '6', '8'], a: 2, ex: 'El Noroeste es Qian, el Cielo, con el número 6.' },
      { q: '¿Qué miembro de la familia es el trigrama Kun ☷, la Tierra?', opts: ['El padre', 'El hijo mayor', 'La madre', 'La hija menor'], a: 2, ex: 'Kun, tres líneas yin, es la madre. Su dirección es el Suroeste.' },
    ] },
  loshu: { title: 'El cuadrado Lo Shu y el vuelo de las estrellas', summary: 'El cuadrado mágico y el camino que sigue cada estrella',
    body: `<p>Cuenta la leyenda que Yu el Grande, mientras domaba las inundaciones, vio salir del río Luo una tortuga con un dibujo de puntos en el caparazón. Ese dibujo es el <b>Lo Shu</b> (洛書, «escritura del Luo»), un cuadrado con los números del 1 al 9:</p>
<div data-diagram="loshu"></div>
<p>Cada fila, cada columna y las dos diagonales suman <b>15</b>. El 5 está en el centro; los números impares ocupan las cuatro direcciones cardinales, los pares las esquinas. Los mapas chinos tradicionales ponen <b>el Sur arriba</b>, por eso el 9 se dibuja arriba – la app te deja elegir.</p>
<h3>El camino de vuelo</h3>
<p>Ahora sigue los números en orden: el 5 en el centro, luego 6, 7, 8, 9, 1, 2, 3, 4. Visitan los palacios en un orden fijo: <b>centro → Noroeste → Oeste → Noreste → Sur → Norte → Suroeste → Este → Sureste</b>. Este es el <b>camino de vuelo</b> (飛星路線), y es el corazón de las Estrellas Voladoras.</p>
<p>Pon cualquier otro número en el centro y deja que vuele por el mismo camino, contando hacia arriba: así se hace cada carta de este curso – la carta del periodo, las estrellas anuales, las estrellas mensuales. Contar <b>hacia abajo</b> da un vuelo hacia atrás. Pruébalo:</p>
<div data-diagram="flight"></div>
<p class="tip">Con el 1 en el centro volando hacia delante obtienes las estrellas de 2026 – la misma cuadrícula que en la pantalla «Este año». Con el 9 en el centro, las de 2027.</p>`,
    quiz: [
      { q: '¿Cuánto suma cada fila del Lo Shu?', opts: ['9', '10', '15', '45'], a: 2, ex: 'Cada fila, columna y diagonal suma 15.' },
      { q: 'Después del centro, ¿qué palacio visita primero una estrella?', opts: ['Norte', 'Noroeste', 'Sur', 'Este'], a: 1, ex: 'El camino va centro → Noroeste → Oeste → Noreste → Sur → Norte → Suroeste → Este → Sureste.' },
      { q: 'El 7 está en el centro y vuela hacia delante. ¿Qué estrella cae en el Noroeste?', opts: ['6', '7', '8', '9'], a: 2, ex: 'Hacia delante significa contar hacia arriba: el Noroeste, la primera parada, recibe 7 + 1 = 8.' },
    ] },

  compass: { title: 'La brújula y las 24 montañas', summary: 'Cómo se divide el círculo – y cómo medir tu casa',
    body: `<p>La brújula del feng shui, el <b>luopan</b> (羅盤), divide el círculo en ocho palacios de 45°, y cada palacio en tres <b>montañas</b> (山) de 15°: <b>24 montañas</b> en total. Cada una tiene un nombre – uno de los troncos celestiales, una de las doce ramas terrestres o, en las cuatro esquinas, un trigrama:</p>
<div data-diagram="ring24"></div>
<p>Las tres montañas de un palacio se cuentan en el sentido de las agujas del reloj como 1, 2 y 3 – Sur 1 (Bing 丙), Sur 2 (Wu 午), Sur 3 (Ding 丁). La orientación de una casa se da siempre como una de estas 24, porque dos casas del mismo palacio pueden tener cartas distintas.</p>
<h3>Cómo medir</h3>
<ol class="how-to">
<li><b>Encuentra el lado de la orientación.</b> Normalmente la entrada principal y la calle. Si la puerta está en un lateral, la orientación sigue siendo la fachada del edificio.</li>
<li><b>Ponte fuera</b>, a 2–3 pasos delante del lado de la orientación, de espaldas al edificio, y sostén la brújula en horizontal.</li>
<li><b>Aléjate del metal</b>: coches, barandillas, farolas, una funda de móvil con imán. Las armaduras de acero del edificio también pueden desviar la aguja; por eso te pones fuera.</li>
<li><b>Mide tres veces</b> en puntos distintos a lo largo de la fachada y quédate con el valor que se repite.</li></ol>
<p>El feng shui usa el <b>norte magnético</b>, la lectura de la aguja. No la corrijas al norte geográfico. Una brújula de móvil sirve, pero puede desviarse varios grados – compárala con una brújula de verdad si puedes.</p>
<h3>Las líneas entre montañas</h3>
<p>Cerca de la línea entre dos montañas (小空亡) o entre dos palacios (大空亡), la tradición considera que una carta no es clara. Si tu lectura cae a menos de unos 1,5° de una de esas líneas, vuelve a medir con especial cuidado. La app te avisa cuando ocurre.</p>`,
    quiz: [
      { q: '¿Cuántos grados abarca una montaña?', opts: ['5°', '15°', '30°', '45°'], a: 1, ex: '360° / 24 montañas = 15°. Tres montañas forman un palacio de 45°.' },
      { q: '¿Qué montaña es Sur 2?', opts: ['Bing 丙', 'Wu 午', 'Ding 丁', 'Zi 子'], a: 1, ex: 'Sur 1 es Bing, Sur 2 es Wu (172,5°–187,5°), Sur 3 es Ding.' },
      { q: '¿Dónde te pones para medir la dirección de orientación?', opts: ['En el centro de la casa', 'En la puerta trasera', 'Fuera, delante del lado de la orientación, de espaldas al edificio', 'En el balcón, mirando al edificio'], a: 2, ex: 'Fuera, a unos pasos delante del lado de la orientación, mirando en dirección contraria al edificio y lejos del metal.' },
    ] },

  form: { title: 'Escuela de la Forma: el terreno alrededor de tu casa', summary: 'Los cuatro animales celestiales, caminos y agua, la puerta principal',
    body: `<p>Antes de cualquier brújula, el feng shui mira el lugar en sí. El emplazamiento ideal de los clásicos es un sillón: una colina detrás, elevaciones suaves a ambos lados y una vista abierta al frente.</p>
<h3>Los cuatro animales celestiales</h3>
<p>Ponte en la puerta principal, mirando hacia fuera. Los cuatro lados a tu alrededor llevan el nombre de cuatro animales:</p>
<div data-diagram="animals"></div>
<ul><li><b>Tortuga Negra</b> (玄武), detrás: apoyo. Una colina, un edificio más alto o una hilera sólida de árboles detrás de la casa se consideran buenos.</li>
<li><b>Fénix Rojo</b> (朱雀), delante: un espacio abierto, el <b>salón luminoso</b> (明堂), donde el qi puede reunirse antes de entrar – un jardín delantero, una plaza, una calle tranquila. Algo bajo a lo lejos es lo ideal.</li>
<li><b>Dragón Verde</b> (青龍), a tu izquierda: algo más alto que el lado derecho.</li>
<li><b>Tigre Blanco</b> (白虎), a tu derecha: algo más bajo, para que el tigre se quede tranquilo.</li></ul>
<p>En la ciudad, los edificios vecinos ocupan el lugar de las colinas. Pocas casas se ajustan al ideal, y no pasa nada – la imagen te ayuda a ver lo que apoya un lugar y lo que le falta.</p>
<h3>Caminos y agua</h3>
<p>Los caminos cuentan como <b>agua virtual</b>: transportan qi. Una calle o un río que rodea la casa, como si la abrazara, se considera favorable. Una calle que apunta directamente a la puerta principal – un cruce en T – o la esquina afilada de un edificio dirigida a la casa se consideran <b>sha qi</b> (煞氣), energía cortante. La respuesta tradicional es taparla: un seto, un muro, un árbol.</p>
<h3>La puerta principal</h3>
<p>La puerta principal es la <b>boca del qi</b> (氣口): por donde respira la casa. Debería abrirse libremente, a un espacio que no sea estrecho, y ser fácil de encontrar. El desorden, una planta muerta o una luz rota en la entrada son cosas que la tradición siempre arregla primero.</p>
<p class="tip">Las Estrellas Voladoras se apoyan en esto: una buena estrella de agua necesita apertura real o agua delante, una buena estrella de montaña necesita un apoyo real. La lección 13 muestra cómo trabajan juntas la carta y el terreno.</p>`,
    quiz: [
      { q: '¿Qué animal está detrás de la casa?', opts: ['Fénix Rojo', 'Dragón Verde', 'Tortuga Negra', 'Tigre Blanco'], a: 2, ex: 'La Tortuga Negra (玄武) está detrás: apoyo, idealmente una colina o un edificio más alto.' },
      { q: 'De pie en la puerta principal mirando hacia fuera, ¿dónde está el Dragón Verde?', opts: ['Delante', 'A tu izquierda', 'A tu derecha', 'Detrás'], a: 1, ex: 'El Dragón está a tu izquierda y el Tigre a tu derecha – vistos desde la puerta, mirando hacia fuera.' },
      { q: '¿Como qué cuentan los caminos en la escuela de la Forma?', opts: ['Montañas', 'Agua virtual', 'Sha qi, siempre', 'Nada'], a: 1, ex: 'Los caminos transportan qi como el agua. Rodear la casa es bueno; apuntar directamente a la puerta es sha qi.' },
    ] },
};
