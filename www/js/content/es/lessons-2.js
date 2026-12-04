// Spanish texts of lessons 7–11 (neutral Spanish, tú). Same structure as the English.
export const LESSONS_ES_2 = {
  mansions: { title: 'Ocho Mansiones: el Kua de la casa y tu Kua personal', summary: 'Grupos del Este y del Oeste, tus cuatro direcciones buenas',
    body: `<p>Antes de las Estrellas Voladoras hay un método de brújula más antiguo y sencillo: las <b>Ocho Mansiones</b> (八宅, <i>bā zhái</i>). No usa el tiempo en absoluto. Hace dos preguntas: ¿a qué trigrama pertenece la <b>casa</b>, y a qué trigrama pertenece cada <b>persona</b>?</p>
<h3>El Kua de la casa</h3>
<p>La casa toma el trigrama de su dirección de <b>asiento</b>. Una casa con el asiento al Norte (y orientada al Sur) es una <b>casa Kan</b> (坎宅), Kua de la casa 1. La casa de ejemplo de este curso tiene el asiento en Norte 2, así que también es una casa Kan.</p>
<h3>Tu Kua personal</h3>
<p>Tu <b>número Kua</b> (命卦, <i>mìng guà</i>) sale de tu año de nacimiento – el año solar, que empieza en Li Chun, así que un cumpleaños en enero cuenta para el año anterior. La fórmula tradicional usa además el sexo de nacimiento. Un Kua 5 no tiene trigrama; se convierte en 2 para los hombres y en 8 para las mujeres.</p>
<div data-diagram="kua"></div>
<h3>Grupos del Este y del Oeste</h3>
<p>Los ocho números Kua forman dos grupos. <b>Grupo del Este</b>: 1, 3, 4, 9 (Norte, Este, Sureste, Sur). <b>Grupo del Oeste</b>: 2, 6, 7, 8 (Suroeste, Noroeste, Oeste, Noreste). Tus cuatro direcciones buenas son siempre las cuatro de tu propio grupo:</p>
<ul><li><b>Sheng Qi</b> (生氣) – vitalidad y éxito, la mejor dirección hacia la que mirar cuando trabajas.</li>
<li><b>Tian Yi</b> (天醫) – salud, buena para la cama.</li>
<li><b>Yan Nian</b> (延年) – relaciones y armonía.</li>
<li><b>Fu Wei</b> (伏位) – tu propio trigrama: calma, claridad, estudio.</li></ul>
<p>Las cuatro direcciones del otro grupo son <b>Huo Hai</b> (禍害), <b>Wu Gui</b> (五鬼), <b>Liu Sha</b> (六煞) y <b>Jue Ming</b> (絕命), de la más suave a la más difícil. Sirven para un trastero, un baño o un cuarto de servicio.</p>
<p class="tip">Cómo lo usa este curso: las Estrellas Voladoras describen la <b>casa en el tiempo</b>, las Ocho Mansiones el <b>encaje entre una persona y una dirección</b>. Cuando las dos no coinciden, la mayoría de los practicantes de Estrellas Voladoras deja que las Estrellas Voladoras decidan dónde va la actividad y usa las Ocho Mansiones para elegir hacia dónde mirar al sentarse o al dormir. I Ching Academy explica con más detalle los trigramas y el método de las Ocho Mansiones.</p>`,
    quiz: [
      { q: 'Una casa tiene el asiento al Norte y está orientada al Sur. ¿Qué casa es?', opts: ['Una casa Li (9)', 'Una casa Kan (1)', 'Una casa Kun (2)', 'Una casa Qian (6)'], a: 1, ex: 'La casa toma el trigrama de su asiento: el Norte es Kan, número 1.' },
      { q: '¿Qué números Kua pertenecen al grupo del Este?', opts: ['1, 3, 4, 9', '2, 6, 7, 8', '1, 2, 3, 4', '6, 7, 8, 9'], a: 0, ex: 'Grupo del Este: 1, 3, 4, 9 – Norte, Este, Sureste y Sur.' },
      { q: 'Según la fórmula, un hombre nacido en 1986 tiene Kua 5. ¿Cuál usa?', opts: ['5', '8', '2', 'Ningún Kua'], a: 2, ex: 'El 5 no tiene trigrama: se convierte en 2 para los hombres y en 8 para las mujeres.' },
    ] },

  periods: { title: 'El tiempo: los tres ciclos y los nueve periodos', summary: 'Por qué importa el Periodo 9, y el periodo de tu casa',
    body: `<p>Lo que distingue a las Estrellas Voladoras de las Ocho Mansiones es el <b>tiempo</b>. La tradición divide el tiempo en un gran ciclo de <b>180 años</b>, los <b>Tres Ciclos</b> (三元, <i>sān yuán</i>): un ciclo superior, uno medio y uno inferior de 60 años cada uno. Cada ciclo tiene tres <b>periodos</b> (運, <i>yùn</i>) de 20 años – nueve periodos en total.</p>
<div data-diagram="periods"></div>
<p>Cada periodo lo rige la estrella del mismo número. El gran ciclo actual empezó en <b>1864</b>. El Periodo 8 fue de 2004 a 2023, regido por el 8 Blanco. El <b>Periodo 9</b> empezó en Li Chun, el 4 de febrero de <b>2024</b>, y dura hasta 2043, regido por el <b>9 Púrpura</b> (九紫), la estrella del fuego, la luz y la celebración. Después de 2043 empieza un nuevo gran ciclo con el Periodo 1.</p>
<h3>El periodo de un edificio</h3>
<p>Un edificio recibe el periodo en el que se <b>terminó</b> – su qi queda «fijado» entonces, como dice la tradición, igual que la carta natal de una persona. Este curso usa el año en que se terminó el edificio. Un edificio terminado en las primeras semanas de 2024 necesita una pregunta más: ¿antes o después de Li Chun?</p>
<p class="tip">Aquí las escuelas difieren. Algunas toman el año en que <b>te mudaste</b>. Algunas cuentan una <b>gran reforma</b> – tejado nuevo, el interior reconstruido, mucho tiempo vacío – como un nuevo comienzo en el periodo actual. La app usa el año en que se terminó el edificio; si sigues otro criterio, introduce ese año.</p>
<h3>Por qué importa ahora</h3>
<p>Una estrella es más fuerte en su propio periodo. Una casa construida en el Periodo 8 se organizó en torno al 8; desde 2024 el 9 es la estrella regente, y el 1 y el 2 son las estrellas que vienen. Por eso el cambio de periodo de 2024 fue un tema tan comentado entre los practicantes – y por eso las próximas lecciones miran qué estrella está en su tiempo.</p>`,
    quiz: [
      { q: '¿Cuánto dura un periodo?', opts: ['9 años', '20 años', '60 años', '180 años'], a: 1, ex: 'Nueve periodos de 20 años forman el gran ciclo de 180 años.' },
      { q: '¿Cuándo empezó el Periodo 9?', opts: ['El 1 de enero de 2024', 'En el Año Nuevo chino de 2024', 'En Li Chun, el 4 de febrero de 2024', 'En 2023'], a: 2, ex: 'Como cada año de las Estrellas Voladoras, el periodo empieza en Li Chun, hacia el 4 de febrero – en 2024.' },
      { q: '¿Qué periodo da este curso a un edificio?', opts: ['El del año en que se terminó', 'El del año en que se compró', 'Siempre el periodo actual', 'El del año en que se compró el terreno'], a: 0, ex: 'El curso usa el año en que se terminó el edificio. Otras escuelas toman el año de la mudanza o cuentan una gran reforma como un nuevo comienzo.' },
    ] },

  stars: { title: 'Las nueve estrellas, en su tiempo y fuera de su tiempo', summary: 'Nombres, elementos, y por qué la misma estrella puede ayudar o dañar',
    body: `<p>Los nueve números del Lo Shu son las <b>nueve estrellas</b> (九星). No son estrellas del cielo: son nueve clases de qi, cada una con un nombre tomado de la Osa Mayor, un color, un elemento y un carácter.</p>
<div data-diagram="stars9"></div>
<h3>En su tiempo y fuera de su tiempo</h3>
<p>La idea clave de las Estrellas Voladoras es que <b>ninguna estrella es simplemente buena o mala</b>. Una estrella que está <b>en su tiempo</b> (當令, <i>dāng lìng</i>) muestra su lado bueno; una estrella <b>fuera de su tiempo</b> (失令, <i>shī lìng</i>) muestra con más facilidad su lado difícil. En el Periodo 9:</p>
<ul><li>El <b>9</b> es la estrella regente – en su máxima fuerza.</li>
<li>El <b>1</b> y el <b>2</b> son las próximas (生氣) – ganan fuerza y regirán los Periodos 1 y 2.</li>
<li>El <b>8</b> está en retirada (退氣) – rigió el Periodo 8 y todavía ayuda, pero se va apagando.</li>
<li>El <b>3</b>, el <b>4</b>, el <b>6</b> y el <b>7</b> están fuera de su tiempo; su lado difícil sale con más facilidad.</li>
<li>El <b>5</b> se trata con cuidado en todos los periodos.</li></ul>
<p class="tip">Un ejemplo: el 2 es la estrella de la enfermedad cuando está fuera de su tiempo. En el Periodo 9 es una estrella próxima, así que muchos practicantes tratan ahora una estrella de agua 2 con más benevolencia que antes. La misma estrella, otro tiempo.</p>
<h3>Montaña y agua</h3>
<p>Cada palacio de la carta de una casa tiene dos de estas estrellas, una <b>estrella de montaña</b> (山星) y una <b>estrella de agua</b> (向星, «estrella de la orientación»). La estrella de montaña trata de las <b>personas</b> – salud, relaciones, el hogar. La estrella de agua trata de la <b>riqueza y la actividad</b>. Las lecciones 10 y 11 muestran de dónde vienen.</p>`,
    quiz: [
      { q: '¿Qué estrella rige el Periodo 9?', opts: ['El 8 Blanco', 'El 9 Púrpura', 'El 1 Blanco', 'El 5 Amarillo'], a: 1, ex: 'Cada periodo lo rige la estrella de su número: el Periodo 9, el 9 Púrpura.' },
      { q: '¿Qué significa «fuera de su tiempo»?', opts: ['La estrella siempre es mala', 'La estrella no está en su época, así que su lado difícil aparece con más facilidad', 'La estrella falta en la carta', 'La estrella está en el centro'], a: 1, ex: 'Ninguna estrella es simplemente buena o mala. Fuera de su tiempo, su lado difícil sale con más facilidad.' },
      { q: '¿Qué representa la estrella de montaña?', opts: ['La riqueza y la actividad', 'Las personas: salud y relaciones', 'El año', 'La puerta principal'], a: 1, ex: 'Las estrellas de montaña tratan de las personas, las estrellas de agua de la riqueza y la actividad.' },
    ] },
  chart1: { title: 'Construir la carta, paso 1: la estrella del periodo', summary: 'La carta del periodo, la base de toda carta de una casa',
    body: `<p>Toda carta de una casa empieza con la <b>carta del periodo</b> (運盤, <i>yùn pán</i>). Solo necesita una cosa: el periodo en el que se terminó el edificio.</p>
<p>Pon el número del periodo en el centro y deja que vuele <b>hacia delante</b> por el camino de vuelo de la lección 4: centro → Noroeste → Oeste → Noreste → Sur → Norte → Suroeste → Este → Sureste. Los números que obtienes son las <b>estrellas del periodo</b> (運星), dibujadas en grande en el medio de cada palacio.</p>
<div data-diagram="builder" data-steps="1"></div>
<p>La casa de ejemplo de este curso se construyó en el <b>Periodo 8</b>. Así que el 8 va al centro, el 9 al Noroeste, el 1 al Oeste, el 2 al Noreste, el <b>3 al Sur</b> y el <b>4 al Norte</b>, el 5 al Suroeste, el 6 al Este y el 7 al Sureste.</p>
<h3>Lo que te dice la carta del periodo</h3>
<ul><li>Todos los edificios del mismo periodo tienen la <b>misma carta del periodo</b>, sea cual sea su dirección. La dirección entra en el paso 2.</li>
<li>La carta del periodo siempre vuela hacia delante. Solo las estrellas de montaña y de agua pueden volar hacia atrás.</li>
<li>Los dos números que importan para el paso 2 son las estrellas del periodo del palacio del <b>asiento</b> y del palacio de la <b>orientación</b>. En la casa de ejemplo (asiento al Norte, orientación al Sur) son el 4 y el 3.</li></ul>
<p class="tip">Compruébalo tú: con el 9 en el centro (Periodo 9), ¿qué estrella cae en el Sur? Cuenta: Noroeste 1, Oeste 2, Noreste 3, Sur 4. Pon el dibujo en el Periodo 9 para verlo.</p>`,
    quiz: [
      { q: '¿Qué va en el centro de la carta del periodo?', opts: ['El número del periodo', 'La dirección del asiento', 'El año de la lectura', 'Siempre el 5'], a: 0, ex: 'El número del periodo va en el centro y vuela hacia delante.' },
      { q: 'La casa de ejemplo se construyó en el Periodo 8. ¿Qué estrella del periodo está en el Sur?', opts: ['8', '4', '3', '9'], a: 2, ex: 'Centro 8, Noroeste 9, Oeste 1, Noreste 2, Sur 3.' },
      { q: 'Dos casas construidas en el mismo periodo miran en direcciones distintas. Sus cartas del periodo son…', opts: ['iguales', 'imágenes en espejo', 'distintas', 'solo el centro es igual'], a: 0, ex: 'La carta del periodo depende solo del periodo; la dirección entra con las estrellas de montaña y de agua.' },
    ] },

  chart2: { title: 'Paso 2: estrellas de montaña y de agua', summary: 'Qué estrella va al centro, y hacia dónde vuela',
    body: `<p>Ahora entra la dirección. Dos estrellas más van al centro, y cada una vuela por los nueve palacios:</p>
<ul><li>La estrella del periodo del palacio del <b>asiento</b> se convierte en la <b>estrella de montaña</b> del centro (escrita a la izquierda, en verde en la app).</li>
<li>La estrella del periodo del palacio de la <b>orientación</b> se convierte en la <b>estrella de agua</b> del centro (a la derecha, en azul).</li></ul>
<h3>¿Hacia delante o hacia atrás?</h3>
<p>Esta es la única regla que hay que aprender. Cada una de las 24 montañas es yin o yang (lección 5). Toma la estrella que fue al centro y busca su <b>palacio de origen</b> en el Lo Shu (el 4 vive en el Sureste, el 3 en el Este …). Mira la montaña de ese palacio que está en la <b>misma posición</b> – primera, segunda o tercera – que tu montaña de asiento (o de orientación). Si esa montaña es <b>yang</b>, la estrella vuela hacia delante; si es <b>yin</b>, hacia atrás.</p>
<p>El 5 no tiene palacio de origen. Cuando el 5 va al centro, decide la propia montaña del asiento (o de la orientación).</p>
<div data-diagram="builder"></div>
<h3>La casa de ejemplo</h3>
<p>La casa de ejemplo tiene el asiento en <b>Norte 2</b> (Zi 子) y la orientación en <b>Sur 2</b> (Wu 午).</p>
<ul><li>Estrella de montaña: el Norte tiene la estrella del periodo 4. El 4 vive en el Sureste; la segunda montaña allí es Xun 巽, que es yang – las estrellas de montaña vuelan <b>hacia delante</b> desde el 4.</li>
<li>Estrella de agua: el Sur tiene la estrella del periodo 3. El 3 vive en el Este; la segunda montaña allí es Mao 卯, que es yin – las estrellas de agua vuelan <b>hacia atrás</b> desde el 3.</li></ul>
<p>Avanza por el dibujo para ver el resultado: en el Sur, el palacio de la orientación, tanto la estrella de montaña como la de agua son el <b>8</b> – la estrella del Periodo 8, el periodo en que se construyó la casa.</p>
<h3>Estrellas de reemplazo</h3>
<p>Cuando la orientación está cerca del borde de su montaña, muchas escuelas usan <b>estrellas de reemplazo</b> (替卦, <i>tì guà</i>): la estrella que va al centro se cambia por otra de una tabla fija antes de volar. La app lo hace a menos de 3° del borde de una montaña – pero solo en un borde hacia una vecina de yin/yang contrario, o al cruzar una línea de palacio: Sur 2 (午, yin) inclinado hacia Sur 1 (丙, yang) las usa; inclinado hacia Sur 3 (丁, yin como 午) no. Si la estrella que se reemplazaría es el 5, se queda el 5. Puedes desactivar las estrellas de reemplazo para cada casa.</p>
<p class="tip">Las escuelas difieren en los detalles: algunas no usan nunca estrellas de reemplazo, otras las usan en todos los bordes, y otras también reemplazan el 5. La app sigue una tabla publicada de las 432 cartas; la página «Sobre las fuentes» recoge estos puntos.</p>`,
    quiz: [
      { q: '¿Qué estrella se convierte en la estrella de agua del centro?', opts: ['La estrella del periodo del palacio del asiento', 'La estrella del periodo del palacio de la orientación', 'El número del periodo', 'Siempre el 9'], a: 1, ex: 'El palacio de la orientación da la estrella de agua, el palacio del asiento la estrella de montaña.' },
      { q: 'La estrella del centro es el 3, y la montaña en la misma posición en el Este es yin. ¿Cómo vuela?', opts: ['Hacia delante', 'Hacia atrás', 'Se queda en el centro', 'Depende del año'], a: 1, ex: 'Una montaña yin significa un vuelo hacia atrás, una montaña yang uno hacia delante.' },
      { q: '¿Qué decide la dirección cuando el 5 va al centro?', opts: ['El 5 siempre vuela hacia delante', 'La propia montaña del asiento o de la orientación', 'El año de construcción', 'El Kua del propietario'], a: 1, ex: 'El 5 no tiene palacio de origen, así que decide la propia montaña del asiento (o de la orientación).' },
    ] },
};
