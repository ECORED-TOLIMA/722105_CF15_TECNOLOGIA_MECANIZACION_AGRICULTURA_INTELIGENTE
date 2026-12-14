<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Calidad del agua y condiciones climáticas

    .row.mt-4(data-aos="fade-down")
      .col-lg-7.mb-4.mb-lg-0
        .cajon.color-primario.p-4
          p.mb-0 La calidad del agua influye en la preparación de la mezcla y en el funcionamiento del equipo. El agua puede contener sedimentos que obstruyan los filtros o minerales disueltos que afecten el comportamiento de ciertos productos. Como algunas de estas características pasan inadvertidas a simple vista, conviene conocer la fuente y verificar las propiedades del agua que sean relevantes para el agroinsumo seleccionado.
        p.mt-4.mb-0 Las condiciones del lote también influyen en lo que ocurre con las gotas desde que salen de la boquilla hasta que llegan al cultivo. El viento puede desplazarlas fuera del área prevista, mientras que la temperatura y la humedad relativa afectan su evaporación. La lluvia y el estado del follaje, por su parte, pueden modificar cuánto producto permanece sobre las hojas. Estas condiciones se comprueban antes de preparar la mezcla y se vuelven a revisar durante la aplicación.
      .col-lg-5
        figure
          img(src="@/assets/curso/temas/t3/foto-marco-1.png").w-100

    Separador

    #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 3.1. Criterios de uso y propiedades físicas y químicas del agua

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/temas/t3/banner-1.png").w-100
    .bg-2.p-4(data-aos="fade-down")
      p.mb-0 La evaluación comienza en la fuente de abastecimiento. Una muestra tomada en el punto donde se llena el equipo permite analizar si hay sedimentos, restos vegetales o partículas suspendidas. Esta revisión ayuda a detectar problemas físicos, pero la apariencia del agua aporta información limitada sobre sus características químicas. Un agua transparente, por ejemplo, puede contener calcio y magnesio disueltos o presentar un pH que afecte a determinados productos.

    p.mt-4(data-aos="fade-down") La siguiente tabla reúne cuatro propiedades del agua y explica cómo puede utilizarse cada dato antes de preparar la mezcla. Su interpretación depende del producto que se va a aplicar y de las indicaciones de su etiqueta:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 4.
      span Propiedades del agua y criterios para preparar la mezcla

    .tabla-a.tabla--cf15.tabla--4col-b(data-aos="fade-down")
      table
        thead
          tr
            th Propiedad
            th Qué indica
            th Cómo puede influir en la aplicación
            th Qué se verifica antes de preparar la mezcla
        tbody
          tr
            td
              b Turbidez y sedimentos.
            td La turbidez indica la pérdida de transparencia por partículas suspendidas. Los sedimentos pueden acumularse en el fondo.
            td Las partículas pueden obstruir filtros y boquillas o interferir con el comportamiento de algunos productos.
            td Se analiza la muestra y se comprueba si la fuente o el sistema de filtración proporciona agua en condiciones adecuadas.
          tr
            td
              b pH.
            td Indica si el agua es ácida, neutra o alcalina.
            td Puede afectar la estabilidad de ciertos ingredientes activos. El efecto depende del producto.
            td Se mide el pH de la fuente y se comparan los resultados con las indicaciones aplicables al producto.
          tr
            td
              b Dureza.
            td Se relaciona principalmente con la presencia de calcio y magnesio disueltos.
            td Estos minerales pueden reducir el desempeño de algunos productos sensibles a la dureza del agua.
            td Se consulta un análisis de la fuente o se utiliza un método de medición adecuado, según la información que se requiera.
          tr
            td
              b Conductividad eléctrica.
            td Ofrece una indicación general de la presencia de sustancias disueltas que conducen la electricidad.
            td Una lectura distinta de la habitual puede indicar un cambio en el agua y justificar una revisión más detallada.
            td Se compara la lectura con los valores habituales de la fuente. Para identificar la dureza o los minerales presentes se requieren mediciones específicas.

    p.mt-4(data-aos="fade-down") Ejemplificando un poco, la siguiente ilustración muestra una de las comprobaciones que se pueden hacer antes del llenado, donde la trabajadora mide el pH de una muestra de agua para disponer de un dato que pueda comparar con las indicaciones del producto:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 4.
          span Medición del pH del agua antes de preparar la mezcla
        figure
          img(src="@/assets/curso/temas/t3/figura-4-movil.png" alt="Figura 4. Medición del pH del agua antes de preparar la mezcla, que muestra a una trabajadora agrícola introduciendo la sonda de un medidor portátil en un recipiente con agua. Sobre la mesa se aprecian un frasco de muestra y un cuaderno de registro.").w-100.d-block.d-md-none
          .bg-3.marco-figura.d-none.d-md-block
            img(src="@/assets/curso/temas/t3/figura-4.png" alt="Figura 4. Medición del pH del agua antes de preparar la mezcla, que muestra a una trabajadora agrícola introduciendo la sonda de un medidor portátil en un recipiente con agua. Sobre la mesa se aprecian un frasco de muestra y un cuaderno de registro.").w-100

    Separador

    #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 3.2. Viento en la aplicación

    .row.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t3/foto-marco-2.png").w-100
      .col-lg-7
        p La velocidad del viento indica qué tan rápido se mueve el aire, mientras que su dirección permite anticipar hacia dónde podrían desplazarse las gotas. Estos datos se interpretan juntos. Una velocidad que se mantiene dentro de las condiciones indicadas para el producto puede coincidir con un flujo de aire dirigido hacia una vivienda, una fuente de agua o un cultivo sensible. La ubicación de estos sitios debe considerarse al decidir si se inicia o se continúa la labor.
        .cajon.color-secundario.p-4.mt-4
          p.mb-0 En un mismo lote, la pendiente, los árboles y las construcciones pueden modificar la circulación del aire. Por ello, la medición se realiza en un lugar representativo del área de aplicación, evitando que el cuerpo o un obstáculo cercano bloquee el flujo que llega al instrumento. También se aprecian las ráfagas y los cambios de dirección, pues una sola lectura puede pasar por alto variaciones relevantes para la aspersión.

    p.mt-4(data-aos="fade-down") La siguiente ilustración muestra cómo se complementan dos acciones en campo; en ella, una trabajadora utiliza un anemómetro portátil para medir la velocidad del viento y se apoya en una manga de viento para reconocer hacia dónde se mueve el aire:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 5.
          span Medición del viento antes de la aplicación
        figure
          img(src="@/assets/curso/temas/t3/figura-5-movil.png" alt="Figura 5. Medición del viento antes de la aplicación, que muestra a una trabajadora agrícola sosteniendo un anemómetro portátil junto a un cultivo de café. Al fondo se aprecia una manga de viento que señala el sentido en que se mueve el aire.").w-100.d-block.d-md-none
          .bg-3.marco-figura.d-none.d-md-block
            img(src="@/assets/curso/temas/t3/figura-5.png" alt="Figura 5. Medición del viento antes de la aplicación, que muestra a una trabajadora agrícola sosteniendo un anemómetro portátil junto a un cultivo de café. Al fondo se aprecia una manga de viento que señala el sentido en que se mueve el aire.").w-100

    Separador

    #t_3_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 3.3. Temperatura y humedad relativa

    p.mt-4(data-aos="fade-down") La temperatura y la humedad relativa influyen en el tiempo que tardan en evaporarse las gotas desde que salen de la boquilla hasta que llegan al cultivo. Para interpretar su efecto, se consideran ambas variables en conjunto, ya que una temperatura alta combinada con una humedad relativa baja puede acelerar la evaporación y reducir el tamaño de las gotas durante su recorrido.

    .titulo-tercer-nivel.mt-4(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t3/icono-pill.svg")
      .titulo-tercer-nivel__texto
        h3 Temperatura

    p(data-aos="fade-down") La temperatura indica qué tan caliente o frío está el aire en el momento de la aplicación. Una lectura tomada en el lote permite conocer las condiciones reales de la labor y comprobar si han cambiado desde la planeación.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Para relacionar la temperatura con el comportamiento de las gotas, se tienen en cuenta las siguientes características:

    .row.mt-5(data-aos="fade-down")
      .col-md-4.mb-4.mb-md-0
        .tarjeta-avatar
          img(src="@/assets/curso/temas/t3/icono-1.svg" style="width: 150px").m-auto
          .tarjeta.bg-10.r-20
            .p-4
              h4.text-center Unidad de medida
              p.text-center.mb-0 Se expresa habitualmente en grados Celsius (°C) y se registra junto con la hora de medición.
      .col-md-4.mb-4.mb-md-0
        .tarjeta-avatar
          img(src="@/assets/curso/temas/t3/icono-2.svg" style="width: 150px").m-auto
          .tarjeta.bg-10.r-20
            .p-4
              h4.text-center Variación durante la jornada
              p.text-center.mb-0 Puede aumentar o disminuir entre la preparación del equipo y la aplicación, por lo que conviene actualizar la lectura si las condiciones cambian.
      .col-md-4
        .tarjeta-avatar
          img(src="@/assets/curso/temas/t3/icono-3.svg" style="width: 150px").m-auto
          .tarjeta.bg-10.r-20
            .p-4
              h4.text-center Efecto sobre las gotas
              p.text-center.mb-0 Una temperatura alta puede favorecer la evaporación del agua de la mezcla, especialmente cuando la humedad relativa es baja.

    .titulo-tercer-nivel.mt-5(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t3/icono-pill.svg")
      .titulo-tercer-nivel__texto
        h3 Humedad relativa

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t3/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 La humedad relativa indica, en porcentaje, cuánto vapor de agua contiene el aire respecto del máximo que podría contener a esa misma temperatura. Este dato ayuda a estimar si el aire favorece una evaporación más rápida o más lenta de las gotas.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Para interpretar la lectura de humedad relativa durante la aplicación, se consideran las siguientes características:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        ul.lista-ul.lista-ul--compacta
          li
            img(src="@/assets/curso/temas/t3/vineta.svg").vineta-img
            span Unidad de medida: se expresa en porcentaje (%) y se registra junto con la temperatura, porque ambas variables están relacionadas.
          li
            img(src="@/assets/curso/temas/t3/vineta.svg").vineta-img
            span Humedad relativa baja: favorece la evaporación de las gotas, que pueden hacerse más pequeñas antes de alcanzar la superficie objetivo y resultar más susceptibles a la deriva.
          li
            img(src="@/assets/curso/temas/t3/vineta.svg").vineta-img
            span Humedad relativa alta: tiende a reducir la velocidad de evaporación de las gotas. La humedad del follaje se verifica por separado, porque corresponde al agua presente sobre las hojas.
        .cajon.color-primario.p-4
          p.mb-0 Las dos lecturas se comparan con las indicaciones del producto y se interpretan junto con las condiciones del viento. Si los valores cambian durante la jornada, se verifica nuevamente si las condiciones permiten continuar la aplicación.

    Separador

    #t_3_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 3.4. Probabilidad de lluvia y humedad del follaje

    .row.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t3/foto-marco-3.png").w-100
      .col-lg-7
        p El pronóstico de lluvia ayuda a decidir si se dispone del tiempo necesario para realizar la aplicación y para que el producto permanezca en el follaje durante el intervalo indicado en la etiqueta, cuando corresponda. Si llueve poco después de aplicar, parte del producto puede desprenderse o escurrir. El efecto depende de la formulación, del tiempo transcurrido y de las características de la lluvia.
        .cajon.color-secundario.p-4.mt-4
          p.mb-0 También conviene analizar las hojas antes de iniciar. El follaje puede estar húmedo por rocío, lluvia previa o riego, incluso si el pronóstico anuncia tiempo seco. Si sobre las hojas ya hay gotas de agua o escurrimiento, el líquido aplicado puede acumularse en ciertos puntos y desplazarse hacia los bordes. Por eso se valoran por separado la posibilidad de lluvia después de la aplicación y la humedad presente sobre las hojas al momento de aplicar.

    .row.mx-0.mt-4(data-aos="fade-down")
      .col-lg-9.bg-3.p-4
        .etiqueta-oscura.mb-3
          p.mb-0
            b Ejemplo aplicado sobre lluvia prevista y follaje húmedo
        p En un lote de café se planea una aplicación foliar. Al recorrer el cultivo, la persona encargada encuentra hojas húmedas por el rocío y percibe que el pronóstico indica posibilidad de lluvia más tarde. Para decidir si mantiene el horario previsto, hace dos comprobaciones:
        ul.lista-ul.lista-ul--compacta.mb-0
          li
            img(src="@/assets/curso/temas/t3/vineta.svg").vineta-img
            span
              b Estado del follaje,
              |  revisa varias plantas y analiza si el agua forma gotas o escurre. Con esta información y las indicaciones del producto, decide si conviene esperar a que cambie la condición de las hojas.
          li
            img(src="@/assets/curso/temas/t3/vineta.svg").vineta-img
            span
              b Tiempo disponible después de la aplicación,
              |  consulta si el producto requiere un intervalo sin lluvia y lo compara con el pronóstico y con la duración estimada de la labor. Si ese intervalo no se puede asegurar razonablemente, reprograma la aplicación.
      .col-lg-3.px-0
        img(src="@/assets/curso/temas/t3/ilustracion-1.png").w-100

    Separador

    #t_3_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 3.5. Deriva e inversión térmica

    p.mt-4(data-aos="fade-down") La deriva es el desplazamiento del producto fuera del área objetivo durante o después de la aplicación. En la deriva de gotas influyen el tamaño de las gotas, la altura desde la que se liberan y las condiciones del aire. Las gotas finas pueden permanecer más tiempo suspendidas y desplazarse con el viento. Antes de aplicar, conviene identificar qué hay en la dirección del flujo de aire y comprobar que la configuración del equipo corresponde a la labor prevista.

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/temas/t3/banner-2.png").w-100
    .bg-2.p-4(data-aos="fade-down")
      p.mb-0 Una inversión térmica se produce cuando el aire cercano al suelo queda más frío que el que se encuentra encima. Esta disposición limita la mezcla vertical del aire y puede mantener suspendidas las gotas finas, que luego pueden desplazarse lateralmente. Una noche despejada y con poco viento favorece estas condiciones, especialmente hacia el amanecer. La calma por sí sola no confirma una inversión, pero es una señal para revisar las condiciones con mayor cuidado. Ante indicios de inversión térmica, conviene aplazar la aplicación hasta que el aire se mezcle nuevamente.

    Separador

    #t_3_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 3.6. Monitoreo y registro de las condiciones climáticas

    .row.mt-4(data-aos="fade-down")
      .col-lg-7.mb-4.mb-lg-0
        .cajon.color-primario.p-4
          p.mb-0 El monitoreo comienza antes de cargar la mezcla y continúa mientras se realiza la labor. Las mediciones iniciales respaldan la decisión de aplicar. Las revisiones posteriores permiten reconocer cambios que podrían afectar la cobertura o aumentar el riesgo de deriva. Registrar la hora, el lugar y lo que se decidió facilita explicar por qué una aplicación se realizó, se interrumpió o se reprogramó.
        .row.align-items-start.mt-4
          .col-auto
            figure
              img(src="@/assets/curso/temas/t3/icono-4.svg" style="width: 84px")
          .col
            p.mb-0 La siguiente tabla organiza las variables que se revisan en campo. Los datos se interpretan en conjunto y se comparan con la etiqueta y las condiciones de operación del equipo:
      .col-lg-5
        figure
          img(src="@/assets/curso/temas/t3/foto-marco-4.png").w-100

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 5.
      span Monitoreo de las condiciones climáticas en campo

    .tabla-a.tabla--cf15.tabla--4col-b(data-aos="fade-down")
      table
        thead
          tr
            th Variable
            th Cómo se comprueba
            th Qué se registra
            th Qué decisión orienta
        tbody
          tr
            td
              b Velocidad y dirección del viento.
            td Se mide la velocidad con un anemómetro y se revisa la dirección con una manga de viento u otro indicador disponible.
            td Hora, velocidad, unidad de medida, dirección y presencia de ráfagas.
            td Determinar si se puede iniciar o continuar la labor según las condiciones encontradas y la ubicación de áreas sensibles.
          tr
            td
              b Temperatura y humedad relativa.
            td Se miden en un punto representativo del lote con los instrumentos disponibles.
            td Temperatura, humedad relativa y hora de lectura.
            td Valorar si las condiciones favorecen la evaporación de las gotas y si se mantienen dentro de las indicaciones aplicables.
          tr
            td
              b Probabilidad de lluvia.
            td Se consulta el pronóstico y se revisa su evolución durante la jornada.
            td Hora de consulta, período de lluvia previsto y cambios encontrados.
            td Verificar si se dispone del intervalo sin lluvia requerido para el producto, cuando corresponda.
          tr
            td
              b Humedad del follaje.
            td Se inspeccionan hojas de distintos puntos del lote para analizar rocío, gotas o escurrimiento.
            td Estado del follaje y hora de la revisión.
            td Determinar si las hojas están en condiciones adecuadas para recibir la aplicación.
          tr
            td
              b Cambios durante la labor.
            td Se repiten las mediciones cuando se presentan ráfagas, cambios de dirección o variaciones visibles de las condiciones.
            td Nueva lectura, sector del lote y decisión tomada.
            td Decidir si se continúa, se suspende temporalmente o se reprograma la aplicación.

    .row.justify-content-center.mt-5(data-aos="fade-down")
      .col-lg-10
        .bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t3/icono-reflexion.svg" style="width: 52px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 En un lote, las condiciones pueden parecer favorables al comenzar la jornada y cambiar mientras se prepara el equipo. Si el viento empieza a dirigirse hacia un cultivo vecino y el pronóstico anuncia lluvia más temprano de lo previsto, ¿qué datos volvería a verificar y qué anotaría en el registro para justificar su decisión de continuar o aplazar la aplicación?

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
