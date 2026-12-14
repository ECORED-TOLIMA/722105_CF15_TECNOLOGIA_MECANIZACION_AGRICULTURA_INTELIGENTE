<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Equipos y boquillas para la aplicación homogénea

    .row.mt-4(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t2/foto-marco-1.png").w-100
      .col-lg-8
        .row.align-items-start
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-1.svg" style="width: 84px")
          .col
            p.mb-0 Una aplicación homogénea busca mantener la dosis prevista en toda el área tratada y distribuir el producto de manera uniforme sobre la superficie objetivo. En una aplicación líquida, el resultado depende de cómo se combinan el equipo, la boquilla, la presión, la altura de trabajo y la velocidad de avance. Una variación en cualquiera de estos factores puede dejar franjas con poca cobertura o zonas donde se superponen las pasadas.
        .cajon.color-secundario.p-4.mt-4
          p.mb-0 El estado del equipo también influye en el resultado. Una manguera deteriorada puede presentar fugas, una boquilla obstruida puede producir un chorro irregular y una boquilla desgastada puede descargar más líquido de lo previsto. La inspección antes de la jornada y la limpieza al finalizar permiten detectar estos problemas y conservar las condiciones de trabajo.

    Separador

    #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 2.1. Tipos, características, componentes y accesorios de los equipos

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 El tipo de equipo se selecciona según la superficie que se va a tratar, el acceso al lote, la forma del cultivo y la presentación del agroinsumo. En aplicaciones líquidas, el equipo conduce la mezcla hasta la boquilla, donde se forman las gotas. En aplicaciones de productos granulados, el equipo dosifica y distribuye el material mediante mecanismos como compuertas o discos esparcidores.

    p.mt-4(data-aos="fade-down") La FAO distingue los equipos portátiles de palanca y los motorizados según la forma en que generan presión o transportan las gotas. La siguiente tabla relaciona el funcionamiento de los equipos con las condiciones en las que se pueden utilizar:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 3.
      span Equipos para la aplicación de agroinsumos

    .tabla-a.tabla--cf15.tabla--4col(data-aos="fade-down")
      table
        thead
          tr
            th Tipo de equipo
            th Cómo funciona
            th Uso habitual
            th Qué se debe verificar
        tbody
          tr
            td
              b Aspersora de espalda manual.
            td Una bomba accionada por palanca impulsa el líquido hacia una lanza con boquilla.
            td Aplicaciones localizadas, parcelas pequeñas o zonas de difícil acceso.
            td Estado de la manguera, el gatillo y la boquilla. Durante la aplicación, regularidad del bombeo y del avance.
          tr
            td
              b Aspersora de espalda motorizada.
            td Un motor acciona la bomba que impulsa el líquido hacia la lanza o el conjunto de boquillas.
            td Aplicaciones con equipos portátiles que requieren bombeo continuo.
            td Estabilidad de la presión, estado de las conexiones y autonomía del equipo.
          tr
            td
              b Aspersora de barras.
            td Distribuye el líquido mediante varias boquillas instaladas a intervalos regulares en una barra.
            td Aplicaciones en franjas de terreno o cultivos con espacio para el desplazamiento del equipo.
            td Altura y nivelación de la barra, estado de las boquillas y uniformidad de la descarga.
          tr
            td
              b Equipo de aspersión asistida por aire.
            td Una corriente de aire ayuda a transportar las gotas hacia el follaje.
            td Cultivos arbustivos o arbóreos en los que se requiere dirigir la aspersión al interior de la copa.
            td Dirección del aire, orientación de las salidas y correspondencia con la altura y densidad del follaje.
          tr
            td
              b Abonadora para productos granulados.
            td Dosifica el material desde una tolva y lo deposita o esparce según el mecanismo de distribución.
            td Aplicación de fertilizantes sólidos en bandas o sobre la superficie del lote.
            td Fluidez de los gránulos, ajuste de la compuerta y ancho efectivo de distribución.

    p.mt-4(data-aos="fade-down") Una vez seleccionado el equipo, conviene identificar las piezas que intervienen en el recorrido del líquido desde el depósito hasta la boquilla. En los siguientes ítems se explica la función de cada componente y qué revisar para detectar fugas, obstrucciones o cambios en la aspersión:

    .tarjeta--container.tarjeta--container--4.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-2.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-2.svg" style="width: 98px").m-auto
        h4.text-center Depósito y tapa
        p.mb-0 Contienen la mezcla. Se revisan el cierre, el estado del tanque y el filtro de llenado, cuando el equipo cuenta con él.
      .col-md.tarjeta.bg-5.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-3.svg" style="width: 98px").m-auto
        h4.text-center Bomba, regulador y manómetro
        p.mb-0 La bomba impulsa el líquido. Cuando el equipo dispone de regulador y manómetro, estos permiten ajustar y consultar la presión en el punto de medición.
      .col-md.tarjeta.bg-1.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-4.svg" style="width: 98px").m-auto
        h4.text-center Mangueras, conexiones y filtros
        p.mb-0 Las mangueras transportan el líquido y los filtros retienen partículas que podrían obstruir el circuito o las boquillas. Una conexión floja o un filtro saturado pueden alterar la descarga.
      .col-md.tarjeta.bg-8.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t2/icono-5.svg" style="width: 98px").m-auto
        h4.text-center Lanza o barra, portaboquillas y boquillas
        p.mb-0 La lanza o la barra sostiene y orienta las salidas. Los portaboquillas fijan las boquillas y estas definen el patrón con el que se distribuyen las gotas. Según el modelo, se pueden incorporar accesorios como válvulas antigoteo o protectores de boquilla.

    Separador

    #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 2.2. Inspección de equipos y técnicas de aplicación

    p.mt-4(data-aos="fade-down") La inspección previa permite comprobar que el equipo funciona antes de cargar la mezcla. Las guías de buenas prácticas de aplicación terrestre recomiendan revisar las mangueras, las conexiones, los controles y las salidas del equipo conforme a las instrucciones del fabricante. Una revisión en seco permite identificar daños visibles. La prueba con agua limpia permite analizar cómo se comporta el equipo en funcionamiento.

    .titulo-tercer-nivel.mt-4(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t2/icono-pill.svg")
      .titulo-tercer-nivel__texto
        h3 Paso a paso. Inspección previa de una aspersora

    p(data-aos="fade-down") La siguiente secuencia va de la revisión externa a la prueba de funcionamiento. Se realiza con el equipo previamente limpio, en el área destinada a la revisión y con los elementos de protección correspondientes:

    .row.align-items-center.mt-4(data-aos="fade-down")
      .col-lg-8.mb-4.mb-lg-0
        LineaTiempoD.linea-tiempo-d--cf15.color-acento-botones
          .row(numero="1" titulo="Ubicar el equipo y comprobar que esté sin presión")
            .col-12
              p.mb-0 Se coloca la aspersora sobre una superficie estable. Antes de desmontar filtros, boquillas o conexiones, se comprueba que el sistema esté despresurizado según las indicaciones del fabricante.
          .row(numero="2" titulo="Revisar el depósito y las conexiones")
            .col-12
              p.mb-0 Se revisa el estado del tanque, la tapa, las mangueras y sus uniones. En una aspersora de espalda se comprueban las correas. En una aspersora de barras se revisan los soportes y la nivelación.
          .row(numero="3" titulo="Verificar los filtros y las boquillas")
            .col-12
              p.mb-0 Se comprueba que estén limpios, bien instalados y que correspondan a la configuración prevista. En una barra destinada a cubrir una franja continua se revisa que las posiciones equivalentes lleven boquillas del mismo tipo y tamaño.
          .row(numero="4" titulo="Realizar una prueba con agua limpia")
            .col-12
              p.mb-0 Se opera el equipo dentro de las condiciones de trabajo indicadas por el fabricante. Se revisan las conexiones, el funcionamiento del cierre y la forma del patrón de aspersión para detectar fugas, goteos o descargas irregulares.
          .row(numero="5" titulo="Corregir y verificar de nuevo")
            .col-12
              p.mb-0 Si se encuentra una falla, se detiene y despresuriza el equipo antes de intervenirlo. Tras corregirla, se repite la prueba con agua. Cuando el equipo funciona correctamente, se continúa con la verificación de la calibración antes de preparar la mezcla.
      .col-lg-4.d-none.d-lg-block
        figure
          img(src="@/assets/curso/temas/t2/ilustracion-1.png").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Ejemplificando lo anterior, la siguiente ilustración muestra la revisión externa de una aspersora de espalda:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 3.
          span Inspección de la conexión de una aspersora de espalda
        figure
          .bg-3.marco-figura
            img(src="@/assets/curso/temas/t2/figura-3.png" alt="Figura 3. Inspección de la conexión de una aspersora de espalda, que muestra a una trabajadora agrícola con guantes y gafas de protección revisando la unión de la manguera con la lanza. El depósito de la aspersora está cerrado y apoyado sobre una mesa.").w-100

    p.mt-4(data-aos="fade-down") Durante la aplicación, la técnica depende de cómo se dirige la aspersión. Con una lanza manual, se procura mantener una distancia y un movimiento regulares respecto de la superficie objetivo. Con una barra, se conservan la altura y la velocidad previstas en la calibración, además de la separación entre pasadas. En ambos casos, la regularidad del movimiento ayuda a evitar vacíos y traslapes excesivos.

    Separador

    #t_2_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 2.3. Tipos, usos y criterios de selección de boquillas

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/temas/t2/banner-1.png").w-100
    .bg-2.p-4(data-aos="fade-down")
      p.mb-0 La boquilla transforma el líquido en gotas y determina cómo se distribuyen a la salida. Su elección influye en el caudal, la cobertura y la posibilidad de que las gotas se desplacen fuera del área objetivo. Los patrones en abanico y en cono responden a distintas necesidades de distribución. Para escoger una boquilla se parte de la superficie que se quiere cubrir y de las condiciones de aplicación indicadas para el producto.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Los siguientes tipos permiten relacionar la forma del patrón con el uso previsto:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-3.p-4
          ImagenInfografica.imagen-infografica--cf15.color-acento-botones.d-none.d-md-block
            template(v-slot:imagen)
              figure
                img(src="@/assets/curso/temas/t2/infografia-1.png").w-100.d-none.d-md-block
            .tarjeta.color-primario.p-3(x="15.6%" y="15.5%" numero="+")
              .h5.mb-2 Abanico plano
              p.mb-0 Forma una lámina de aspersión que se abre lateralmente. Es común en equipos de barras. En aplicaciones de cobertura continua, la altura y la separación entre boquillas se ajustan para que los patrones se superpongan de forma controlada.
            .tarjeta.color-primario.p-3(x="42.2%" y="27.5%" numero="+")
              .h5.mb-2 Cono hueco
              p.mb-0 Concentra la descarga en el perímetro de un cono. Se utiliza en determinadas aplicaciones dirigidas al follaje y es frecuente en equipos asistidos por aire. La elección depende de la cobertura requerida y de las condiciones de uso del producto.
            .tarjeta.color-primario.p-3(x="70.6%" y="36.6%" numero="+")
              .h5.mb-2 Inducción de aire
              p.mb-0 Incorpora aire al flujo y suele generar gotas más gruesas que una boquilla convencional comparable, dentro de las condiciones de trabajo del modelo. Se considera cuando se busca reducir la proporción de gotas finas susceptibles a la deriva y se puede mantener la cobertura requerida.
          figure
            img(src="@/assets/curso/temas/t2/infografia-1.png").w-100.d-block.d-md-none
          .d-md-none
            p
              b Abanico plano.
              |  Forma una lámina de aspersión que se abre lateralmente. Es común en equipos de barras. En aplicaciones de cobertura continua, la altura y la separación entre boquillas se ajustan para que los patrones se superpongan de forma controlada.
            p
              b Cono hueco.
              |  Concentra la descarga en el perímetro de un cono. Se utiliza en determinadas aplicaciones dirigidas al follaje y es frecuente en equipos asistidos por aire. La elección depende de la cobertura requerida y de las condiciones de uso del producto.
            p.mb-0
              b Inducción de aire.
              |  Incorpora aire al flujo y suele generar gotas más gruesas que una boquilla convencional comparable, dentro de las condiciones de trabajo del modelo. Se considera cuando se busca reducir la proporción de gotas finas susceptibles a la deriva y se puede mantener la cobertura requerida.

    p.mt-4(data-aos="fade-down") Al comparar modelos, se revisa primero la etiqueta del producto y luego la ficha técnica de la boquilla. El patrón indica cómo se reparte el líquido. El caudal expresa cuánto descarga la boquilla en un tiempo determinado. El tamaño de gota y el rango de presión permiten valorar si esa descarga puede lograr la cobertura prevista en las condiciones de la labor. La decisión se toma considerando el conjunto de estos datos.

    Separador

    #t_2_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 2.4. Presión de trabajo y tamaño de gota

    .bloque-texto-g.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t2/foto-2.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 La presión de trabajo es la presión con la que el líquido llega a la boquilla durante la aspersión. En una misma boquilla hidráulica, al aumentar la presión suele aumentar el caudal y disminuir el tamaño de gota. La magnitud del cambio depende del modelo y se verifica en su ficha técnica. Por eso se revisan tanto la descarga como la clase de gota antes de cambiar la presión durante la labor.

    p.mt-4(data-aos="fade-down") Las gotas finas pueden alcanzar una mayor densidad de impactos, pero son más susceptibles a desplazarse fuera del objetivo. Las gotas más gruesas suelen reducir ese riesgo, siempre que permitan cubrir adecuadamente la superficie. La decisión depende del producto, de la cobertura requerida y de las condiciones de aplicación.

    .row.mx-0.mt-4(data-aos="fade-down")
      .col-lg-8.bg-3.p-4
        .etiqueta-oscura.mb-3
          p.mb-0
            b Ejemplo aplicado sobre descarga irregular en una barra
        p Durante una prueba con agua limpia, una de las boquillas de la barra produce un abanico más estrecho que las demás. Como la diferencia se percibe en una sola posición, la primera comprobación se concentra en esa salida.
        ul.lista-ul.lista-ul--compacta.mb-0
          li
            img(src="@/assets/curso/temas/t2/vineta.svg").vineta-img
            span
              b Revisión de la salida
              |, se detiene y despresuriza el equipo para examinar el filtro y la boquilla de esa posición. Una obstrucción parcial o una pieza diferente pueden explicar el cambio en el patrón.
          li
            img(src="@/assets/curso/temas/t2/vineta.svg").vineta-img
            span
              b Verificación después del ajuste
              |, una vez corregida la causa, se repite la prueba con agua y se compara el patrón con el de las posiciones equivalentes. Aumentar la presión de toda la barra modificaría la descarga de las demás boquillas y podría dejar sin resolver el problema localizado.
      .col-lg-4.px-0
        img(src="@/assets/curso/temas/t2/ilustracion-2.png").w-100

    Separador

    #t_2_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 2.5. Limpieza y mantenimiento de equipos y boquillas

    p.mt-4(data-aos="fade-down") La limpieza retira residuos de la mezcla anterior y ayuda a conservar el paso del líquido. El mantenimiento permite detectar desgaste, fugas y daños en los componentes. Las indicaciones de limpieza del producto y del fabricante del equipo orientan el lavado del depósito, las líneas y los elementos desmontables. Esta revisión es especialmente importante al cambiar de producto, porque pueden quedar residuos en mangueras, filtros y uniones incluso después de vaciar el tanque.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 El cuidado del equipo se organiza según la parte que se revisa y el problema que se busca prevenir, teniendo en cuenta lo siguiente:

    AcordionA.acordion--cf15.mt-4(tipo="a" data-aos="fade-down")
      .row.align-items-center(titulo="Depósito y circuito")
        .col-lg-6.mb-4.mb-lg-0
          p Se limpian el depósito, las mangueras y las líneas de distribución siguiendo el procedimiento indicado para el producto utilizado y el modelo del equipo. Al revisar el interior del depósito, se presta atención al fondo y a las uniones, donde pueden quedar sedimentos o restos de mezcla. Limpiar todo el circuito ayuda a evitar que estos residuos lleguen a las boquillas durante la siguiente aplicación.
          p.mb-0 El agua de lavado puede arrastrar residuos del producto, por lo que se maneja conforme a las indicaciones aplicables. La limpieza se realiza en un lugar que permita controlar el escurrimiento y evitar que el agua llegue a drenajes, pozos o corrientes. Antes de guardar el equipo, se comprueba que el depósito y el circuito queden en las condiciones indicadas por el fabricante.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t2/foto-ac-1.png").w-100
      .row.align-items-center(titulo="Filtros y boquillas")
        .col-lg-6.mb-4.mb-lg-0
          p Los filtros y las boquillas se desmontan con el equipo despresurizado. En los filtros se buscan partículas acumuladas que puedan restringir el paso del líquido. En las boquillas se revisa si hay obstrucciones o daños visibles en el orificio de salida. La limpieza se realiza con los implementos recomendados por el fabricante, ya que un utensilio que raye o deforme el orificio puede alterar el caudal y el patrón de aspersión.
          p.mb-0 Al montar nuevamente las piezas, se verifica que cada filtro y cada boquilla queden en la posición y orientación correspondientes. Después se realiza una prueba con agua limpia para comprobar que el líquido sale de forma regular y que las conexiones permanecen sin fugas. Si una boquilla sigue mostrando una descarga irregular, se revisa su estado antes de volver a utilizar el equipo.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t2/foto-ac-2.png").w-100
      .row.align-items-center(titulo="Sellos, mangueras y piezas desgastadas")
        .col-lg-6.mb-4.mb-lg-0
          p Se revisan los sellos, las mangueras y sus uniones en busca de fugas, grietas o deformaciones. Es importante analizar los puntos donde las mangueras se doblan o rozan con la estructura y las conexiones que se manipulan con frecuencia. Una señal de desgaste en estos lugares permite identificar una pieza que requiere atención antes de que falle durante la aplicación.
          p.mb-0 Si el patrón o el caudal de una boquilla continúa fuera de las especificaciones después de limpiarla, se evalúa su reemplazo por una pieza compatible con la configuración del equipo. Tras cambiar una boquilla, un sello o una manguera, se repite la prueba con agua limpia para verificar que la falla se corrigió y que el equipo funciona en las condiciones previstas.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t2/foto-ac-3.png").w-100
      .row.align-items-center(titulo="Registro de mantenimiento")
        .col-lg-6.mb-4.mb-lg-0
          p En el registro se anotan la fecha, el equipo revisado, la falla detectada y las piezas que se limpiaron, ajustaron o reemplazaron. También se consigna el resultado de la prueba posterior. Por ejemplo, si se cambió un sello por una fuga en la unión de la manguera, se indica si la conexión quedó sin fugas durante la comprobación con agua.
          p.mb-0 Consultar los registros anteriores ayuda a detectar fallas repetidas. Si un mismo filtro se obstruye con frecuencia o una conexión vuelve a presentar fugas, se puede revisar qué está originando el problema antes de limitarse a repetir la limpieza o el ajuste. Esta información permite programar las intervenciones pendientes antes de la siguiente jornada.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t2/foto-ac-4.png").w-100

    .row.justify-content-center.mt-5(data-aos="fade-down")
      .col-lg-10
        .bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t2/icono-reflexion.svg" style="width: 66px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 Al terminar una aplicación, el volumen de mezcla utilizado puede coincidir con lo previsto y, aun así, quedar franjas con poca cobertura. Además de revisar cuánto producto se gastó, ¿qué comprobaría en las boquillas, en la altura de trabajo y en la separación entre pasadas para explicar lo ocurrido?

</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
