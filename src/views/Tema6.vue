<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 6
      h1 Uniformidad y eficiencia de la aplicación

    .row.mt-4(data-aos="fade-down")
      .col-lg-7.mb-4.mb-lg-0
        .cajon.color-primario.p-4
          p.mb-0 Una aplicación puede utilizar la cantidad de mezcla prevista y, aun así, dejar sectores con coberturas diferentes. Para evaluar la calidad de la labor, se comprueba cómo se distribuye el producto dentro de la franja, entre pasadas y en las partes del cultivo que deben recibirlo. Estas mediciones ayudan a identificar si una diferencia se relaciona con la configuración del equipo, las condiciones del lote o la forma de realizar el recorrido.
        p.mt-4.mb-0 La evaluación también considera el tiempo y los recursos utilizados. Una operación que cubre más hectáreas por hora puede generar repeticiones si quedan sectores sin tratar, mientras que una labor con buena cobertura puede incluir demoras que eleven su costo. Al relacionar los resultados de la aplicación con los registros de campo, se pueden identificar ajustes que mejoren el desempeño sin afectar la calidad de la labor.
      .col-lg-5
        figure
          img(src="@/assets/curso/temas/t6/foto-marco-1.png").w-100

    Separador

    #t_6_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 6.1. Concepto, características y objetivo de la uniformidad

    p.mt-4(data-aos="fade-down") La uniformidad de la aplicación describe qué tan regular es la distribución del agroinsumo entre los puntos que deben recibir un tratamiento equivalente. Su objetivo es reducir las diferencias no previstas, como franjas con poca cobertura, sectores sin tratar o zonas donde se acumula producto. Por eso, además de comprobar la cantidad total utilizada, se evalúa cómo se repartió dentro del área tratada.

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/temas/t6/banner-1.png").w-100
    .bg-2.p-4(data-aos="fade-down")
      p.mb-0 La uniformidad se interpreta según la superficie a la que debe llegar el producto y la dosis prevista. En una aplicación foliar, por ejemplo, la evaluación puede centrarse en la parte externa del cultivo o incluir el interior del follaje si el tratamiento debe llegar hasta allí. En una aplicación a tasa variable, la comparación se realiza entre puntos con la misma dosis programada, porque las diferencias entre zonas corresponden a lo previsto en el mapa.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Las siguientes características permiten valorar la distribución del agroinsumo durante la labor:

    .row.align-items-center.mt-4(data-aos="fade-down")
      .col-lg-3.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t6/foto-marco-2.png").w-100
      .col-lg-9
        ul.lista-ul.lista-ul--compacta.mb-0
          li
            img(src="@/assets/curso/temas/t6/vineta.svg").vineta-img
            span Los puntos equivalentes de una misma pasada reciben cantidades similares. Una diferencia concentrada en una sola posición puede orientar la revisión de una boquilla, una salida del dosificador o la nivelación del equipo.
          li
            img(src="@/assets/curso/temas/t6/vineta.svg").vineta-img
            span La distribución se mantiene durante el avance. Los cambios de velocidad o las interrupciones en la descarga pueden generar sectores que reciban una cantidad distinta de la prevista.
          li
            img(src="@/assets/curso/temas/t6/vineta.svg").vineta-img
            span La separación entre recorridos permite enlazar las franjas tratadas sin dejar espacios sin cubrir ni generar acumulaciones por traslapes excesivos.
          li
            img(src="@/assets/curso/temas/t6/vineta.svg").vineta-img
            span El producto llega a las partes del cultivo o del suelo previstas para el tratamiento. Si la aplicación debe alcanzar el interior del follaje, se incluyen puntos de evaluación en esa parte de la planta.
          li
            img(src="@/assets/curso/temas/t6/vineta.svg").vineta-img
            span En una aplicación a tasa variable, los puntos de una misma zona deben recibir cantidades similares cuando tienen la misma dosis asignada. En los límites entre zonas se verifica que el cambio ocurra en el lugar previsto.

    Separador

    #t_6_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 6.2. Evaluación de la uniformidad con papel hidrosensible

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t6/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 El papel hidrosensible cambia de color al entrar en contacto con gotas que contienen agua. Las manchas que quedan en la tarjeta permiten comparar la cobertura en distintos puntos del lote o del cultivo. Para que los resultados sean comparables, se registra la posición de cada tarjeta y se mantiene una orientación equivalente entre las muestras que cumplen la misma función.

    p.mt-4(data-aos="fade-down") La siguiente ilustración muestra la ubicación de tarjetas a distintas alturas de un cafeto antes de una prueba de aspersión. Al conservar la identificación de cada posición, se pueden relacionar los resultados con la parte del follaje donde se recogió la muestra:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 9.
          span Ubicación de tarjetas hidrosensibles en el follaje
        figure
          img(src="@/assets/curso/temas/t6/figura-9-movil.png" alt="Figura 9. Ubicación de tarjetas hidrosensibles en el follaje, que muestra a una trabajadora agrícola fijando una tarjeta amarilla a un soporte junto a un cafeto. Otras dos tarjetas están instaladas a diferente altura entre las ramas.").w-100.d-block.d-md-none
          .bg-3.marco-figura.d-none.d-md-block
            img(src="@/assets/curso/temas/t6/figura-9.png" alt="Figura 9. Ubicación de tarjetas hidrosensibles en el follaje, que muestra a una trabajadora agrícola fijando una tarjeta amarilla a un soporte junto a un cafeto. Otras dos tarjetas están instaladas a diferente altura entre las ramas.").w-100

    p.mt-4(data-aos="fade-down") Complementando lo anterior, la siguiente tabla relaciona los datos que se pueden obtener de las tarjetas con la información que aportan. Cada resultado se interpreta según la ubicación de la muestra y las condiciones de la prueba:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 9.
      span Indicadores para interpretar el papel hidrosensible

    .tabla-a.tabla--cf15.tabla--3col-d(data-aos="fade-down")
      table
        thead
          tr
            th Indicador
            th Cómo se obtiene
            th Qué permite identificar
        tbody
          tr
            td
              b Porcentaje de cobertura.
            td Se calcula la proporción de la superficie de la tarjeta ocupada por las manchas.
            td Permite comparar cuánto se cubrió en posiciones equivalentes o en distintas partes del follaje.
          tr
            td
              b Densidad de impactos.
            td Se cuentan las manchas distinguibles por unidad de superficie, generalmente por centímetro cuadrado.
            td Ayuda a comparar la cantidad de impactos entre tarjetas. Si las manchas se unen, el conteo pierde precisión.
          tr
            td
              b Distribución de las manchas.
            td Se compara cómo se reparten las marcas dentro de la tarjeta y entre tarjetas de distintas posiciones.
            td Ayuda a identificar concentraciones, espacios con pocos impactos o diferencias entre el interior y el exterior del follaje.
          tr
            td
              b Tamaño de las manchas.
            td Se mide o se compara el diámetro de las marcas.
            td Permite describir las huellas de los impactos. Para estimar el tamaño original de las gotas se requiere una corrección, porque el líquido se expande al tocar el papel.

    p.mt-4(data-aos="fade-down") Las tarjetas aportan evidencia sobre el depósito en los puntos donde se instalaron. Para determinar el resultado del tratamiento, esta información se complementa con otras comprobaciones, como el volumen aplicado por hectárea y el seguimiento del objetivo agronómico.

    Separador

    #t_6_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 6.3. Tamaño de gota, traslapes y altura de aplicación

    .row.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t6/foto-marco-3.png").w-100
      .col-lg-7
        .cajon.color-secundario.p-4
          p.mb-0 El tamaño de gota influye en la cantidad de impactos que pueden llegar a la superficie objetivo y en la posibilidad de que el viento los desplace. La altura de aplicación modifica el ancho que alcanza el patrón de aspersión, mientras que el traslape determina cómo se unen los patrones de las boquillas y las franjas de las pasadas consecutivas.
        .row.align-items-start.mt-4
          .col-auto
            figure
              img(src="@/assets/curso/temas/t6/icono-4.svg" style="width: 84px")
          .col
            p.mb-0 Cuando la cobertura es irregular, la ubicación de las diferencias ayuda a decidir qué revisar en el equipo o en el recorrido. Los siguientes factores permiten relacionar esas diferencias con la formación de las gotas y su distribución en la franja tratada:

    .tarjeta--container.tarjeta--container--3.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-2.p-4
        .row.justify-content-center.mb-3
          .col-7
            figure
              img(src="@/assets/curso/temas/t6/icono-1.svg" style="width: 150px").m-auto
        h4.text-center Tamaño de gota
        p.mb-0 Para un mismo volumen de mezcla, las gotas más finas pueden generar más impactos, pero son más susceptibles a la evaporación y al desplazamiento por el viento. Las gotas más gruesas tienden a reducir la deriva. El tamaño adecuado depende de la cobertura requerida y de las indicaciones del producto.
      .col-md.tarjeta.bg-5.p-4
        .row.justify-content-center.mb-3
          .col-7
            figure
              img(src="@/assets/curso/temas/t6/icono-2.svg" style="width: 150px").m-auto
        h4.text-center Traslapes
        p.mb-0 En una barra con boquillas de abanico, la superposición controlada de los patrones vecinos ayuda a distribuir la mezcla de manera continua. Entre pasadas, la distancia recorrida de una franja a otra debe corresponder al ancho efectivo de trabajo para evitar espacios sin tratar o zonas con doble aplicación.
      .col-md.tarjeta.bg-1.p-4
        .row.justify-content-center.mb-3
          .col-7
            figure
              img(src="@/assets/curso/temas/t6/icono-3.svg" style="width: 150px").m-auto
        h4.text-center Altura de aplicación
        p.mb-0 La distancia entre la boquilla y la superficie objetivo modifica el ancho del patrón de aspersión. En equipos de barras, la altura se ajusta según el ángulo de aspersión, la separación entre boquillas y las indicaciones del fabricante. Si la altura cambia durante el recorrido, la cobertura puede variar, aunque el caudal permanezca constante.

    p.mt-4(data-aos="fade-down") Si la baja cobertura se repite en los límites entre pasadas, conviene comprobar primero la separación entre recorridos. Si aparece entre los patrones de boquillas vecinas, se revisan la altura y la nivelación de la barra. Después de cualquier ajuste, se repite la comprobación en condiciones equivalentes para determinar si mejoró la distribución.

    Separador

    #t_6_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 6.4. Otros métodos de evaluación de la uniformidad

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t6/foto-2.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 El método de evaluación se elige según la pregunta que se necesita responder. Si se sospecha una falla en una boquilla, se compara el caudal de esa salida con el de las demás. Si se quiere conocer cómo se reparte el líquido a lo ancho de una barra, se utiliza un banco de patrones. En la aplicación de sólidos, se pueden utilizar bandejas para medir la distribución de los gránulos.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 La siguiente tabla indica qué dato aporta cada método y cómo se utiliza para orientar una revisión del equipo o de la labor:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 10.
      span Métodos complementarios para evaluar la uniformidad

    .tabla-a.tabla--cf15.tabla--3col-e(data-aos="fade-down")
      table
        thead
          tr
            th Método
            th Qué se mide
            th Cómo se interpreta el resultado
        tbody
          tr
            td
              b Medición del caudal por boquilla.
            td Volumen de agua descargado por cada salida durante el mismo tiempo y a la misma presión de trabajo.
            td Una diferencia entre boquillas equivalentes orienta la revisión del filtro, la boquilla o la conexión de la posición afectada.
          tr
            td
              b Banco de patrones para aspersión líquida.
            td Volumen de agua recogido en canales consecutivos ubicados transversalmente bajo la barra.
            td La comparación entre canales permite identificar sectores con mayor o menor descarga y comprobar cómo se superponen los patrones de las boquillas.
          tr
            td
              b Bandejas colectoras para fertilizante sólido.
            td Masa de gránulos recogida en bandejas ubicadas a través de la franja de trabajo.
            td La distribución de las muestras ayuda a estimar el ancho efectivo y a definir la separación entre pasadas de una abonadora al voleo.
          tr
            td
              b Registro de cobertura del equipo.
            td Trayectoria, área registrada y posibles vacíos o traslapes, cuando el equipo genera estos datos.
            td Permite ubicar sectores para verificar en campo. El recorrido registrado aporta información sobre el desplazamiento del equipo y se complementa con mediciones del depósito.

    p.mt-4(data-aos="fade-down") Complementando la información anterior, en la siguiente ilustración que se presenta, los canales del banco conducen el agua hacia recipientes separados. Al comparar los volúmenes recogidos se puede determinar cómo se reparte la descarga a lo ancho de la barra bajo las condiciones de la prueba:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 10.
          span Evaluación de la distribución transversal en un banco de patrones
        figure
          img(src="@/assets/curso/temas/t6/figura-10-movil.png" alt="Figura 10. Evaluación de la distribución transversal en un banco de patrones, que muestra a una trabajadora registrando los niveles de agua recogidos bajo una barra con boquillas. Los canales inclinados de la mesa conducen el agua hacia recipientes individuales.").w-100.d-block.d-md-none
          .bg-3.marco-figura.d-none.d-md-block
            img(src="@/assets/curso/temas/t6/figura-10.png" alt="Figura 10. Evaluación de la distribución transversal en un banco de patrones, que muestra a una trabajadora registrando los niveles de agua recogidos bajo una barra con boquillas. Los canales inclinados de la mesa conducen el agua hacia recipientes individuales.").w-100

    .row.justify-content-center.align-items-start.mt-4(data-aos="fade-down")
      .col-auto
        figure
          img(src="@/assets/curso/temas/t6/icono-6.svg" style="width: 84px")
      .col-lg-9
        p.mb-0 Una prueba estacionaria puede indicar que la barra distribuye el líquido de manera regular y, aun así, quedar una franja con poca cobertura durante el recorrido. En el siguiente documento se comparan dos pasadas de prueba con agua, se identifica dónde se produjo la diferencia y se comprueba si ajustar la separación entre recorridos mejora la cobertura:

    .tarjeta.bg-11.p-4.mt-4
      .row.justify-content-around.align-items-center
        .col-auto
          img(src="@/assets/curso/temas/t6/1.svg", style="width: 66px")
        .col
          .row.justify-content-between.align-items-center
            .col.mb-3.mb-sm-0
              h4.mb-1(style="color: #000000 !important") ¿Por qué quedó una franja con poca cobertura? 
              p.text-small.mb-0 Una prueba estacionaria puede indicar que la barra distribuye el líquido de manera regular y, aun así, quedar una franja con poca cobertura durante el recorrido. En el siguiente documento se comparan dos pasadas de prueba con agua, se identifica dónde se produjo la diferencia y se comprueba si ajustar la separación entre recorridos mejora la cobertura.
    
            .col-sm-auto
              a.boton.color-acento-botones(:href="obtenerLink('/downloads/Anexo_franja_con_poca_cobertura.pdf')" target="_blank")
                span.text-black Descargar
                i.fas.fa-file-download.text-black

    Separador

    #t_6_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 6.5. Concepto, características y finalidad de la eficiencia operativa

    p.mt-4(data-aos="fade-down") La eficiencia operativa relaciona el trabajo realizado con los recursos utilizados, como el tiempo, la mano de obra, el combustible y el equipo. En una aplicación mecanizada, permite analizar cuánto tiempo se dedica a tratar el lote y cuánto se emplea en maniobras, recargas, ajustes o esperas. Distinguir estos tiempos ayuda a identificar en qué momentos se puede mejorar la organización de la labor.

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/temas/t6/banner-2.png").w-100
    .bg-2.p-4(data-aos="fade-down")
      p.mb-0 Su finalidad es aprovechar mejor los recursos y mantener las condiciones de aplicación previstas. Por ejemplo, si las recargas obligan a recorrer varias veces una distancia larga, se puede reorganizar el abastecimiento. El cambio mejora la eficiencia cuando reduce el tiempo de traslado y permite conservar el volumen de aplicación y la cobertura requeridos.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Las siguientes características de la eficiencia operativa permiten interpretar el desempeño de la labor en las condiciones reales del lote:

    .banda-firmware.mt-4(data-aos="fade-down")
      .py-4.py-md-5
        .row.align-items-center
          .col-lg-3.mb-4.mb-lg-0
            figure
              img(src="@/assets/curso/temas/t6/foto-marco-4.png").w-100
          .col-lg-9
            ul.lista-ul.lista-ul--compacta.mb-0
              li
                img(src="@/assets/curso/temas/t6/vineta.svg").vineta-img
                span Se puede medir con indicadores como la superficie tratada por hora, el tiempo empleado en las recargas y el consumo de combustible por hectárea.
              li
                img(src="@/assets/curso/temas/t6/vineta.svg").vineta-img
                span Comprende tanto el tiempo de aplicación como el dedicado a maniobras, recargas y ajustes, porque estas actividades también forman parte de la jornada de campo.
              li
                img(src="@/assets/curso/temas/t6/vineta.svg").vineta-img
                span Depende de las condiciones del lote y del equipo. La forma del terreno, la longitud de las franjas y la capacidad del depósito influyen en la frecuencia de los giros y las recargas.
              li
                img(src="@/assets/curso/temas/t6/vineta.svg").vineta-img
                span Puede mejorar mediante la organización del trabajo. Planificar los recorridos y coordinar el abastecimiento permite reducir desplazamientos y esperas durante la aplicación.
              li
                img(src="@/assets/curso/temas/t6/vineta.svg").vineta-img
                span Está vinculada con la calidad de la labor. Un ahorro de tiempo o combustible representa una mejora cuando se mantienen el volumen por hectárea y la uniformidad requeridos.

    p.mt-4(data-aos="fade-down") Para aprovechar este análisis, se prioriza el ajuste que responde a la principal dificultad de la jornada. Si las demoras se concentran en las recargas, por ejemplo, se reorganiza el abastecimiento y se compara el tiempo empleado en la siguiente labor. Al revisar ese resultado junto con la superficie tratada y la uniformidad de la aplicación, se puede decidir si conviene mantener el cambio.

    Separador

    #t_6_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 6.6. Criterios técnicos para evaluar la eficiencia, la eficacia y la efectividad

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t6/foto-3.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 La evaluación integral de una aplicación considera el uso de los recursos, el cumplimiento del objetivo de la labor y el resultado obtenido en las condiciones reales del lote. Para orientar esta evaluación, se plantean tres preguntas. ¿Cómo se utilizaron el tiempo y los recursos? ¿Se alcanzó el objetivo definido antes de la labor? ¿Cómo se comportó el resultado en los distintos sectores del lote?

    p.mt-4(data-aos="fade-down") Los siguientes aspectos explican los criterios que permiten responder estas preguntas. Cada uno indica qué se evalúa y qué información se puede utilizar para valorar el resultado de la aplicación:

    .row.mt-4(data-aos="fade-down")
      .col-sm-6.col-lg-4.mb-4.mb-lg-0
        .tarjeta--boton.tarjeta--boton-cf15.p-4.h-100
          .row.justify-content-center.mb-3
            .col-auto
              figure.icono-doble
                img(src="@/assets/curso/temas/t6/icono-boton-1.svg" style="width: 116px").icono-doble__normal
                img(src="@/assets/curso/temas/t6/icono-boton-1-hover.svg" style="width: 116px").icono-doble__hover
          h3.text-center Eficiencia
          p.text-center.mb-0 Analiza cuánta superficie se trató con el tiempo y los recursos empleados. El área cubierta por hora, las recargas y el costo por hectárea ayudan a identificar dónde se concentran las demoras o los gastos.
      .col-sm-6.col-lg-4.mb-4.mb-lg-0
        .tarjeta--boton.tarjeta--boton-cf15.p-4.h-100
          .row.justify-content-center.mb-3
            .col-auto
              figure.icono-doble
                img(src="@/assets/curso/temas/t6/icono-boton-2.svg" style="width: 116px").icono-doble__normal
                img(src="@/assets/curso/temas/t6/icono-boton-2-hover.svg" style="width: 116px").icono-doble__hover
          h3.text-center Eficacia
          p.text-center.mb-0 Compara el resultado de la aplicación con el objetivo definido antes de la labor. En el control de malezas, el seguimiento se realiza en el momento previsto para comprobar si se alcanzó el nivel de control establecido.
      .col-sm-6.col-lg-4
        .tarjeta--boton.tarjeta--boton-cf15.p-4.h-100
          .row.justify-content-center.mb-3
            .col-auto
              figure.icono-doble
                img(src="@/assets/curso/temas/t6/icono-boton-3.svg" style="width: 116px").icono-doble__normal
                img(src="@/assets/curso/temas/t6/icono-boton-3-hover.svg" style="width: 116px").icono-doble__hover
          h3.text-center Efectividad
          p.text-center.mb-0 Valora el resultado de la intervención en el lote bajo sus condiciones reales. Además del resultado frente al objetivo, puede considerar si este se mantuvo en el período de seguimiento y si fue consistente en los sectores que presentaban condiciones diferentes.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .row.mx-0
          .col-lg-5.px-0
            img(src="@/assets/curso/temas/t6/ilustracion-1.png").w-100
          .col-lg-7.bg-3.p-4
            .etiqueta-oscura.mb-3
              p.mb-0
                b Ejemplo aplicado sobre la cobertura y resultado del tratamiento
            p.mb-0 En un cafetal se comparan tarjetas instaladas en el exterior y en el interior del follaje. Las tarjetas externas presentan una cobertura promedio del 22 % y las internas, del 8 %. Aunque el equipo utilizó el volumen de mezcla previsto, las mediciones indican que los dos grupos de tarjetas recibieron depósitos distintos. Si el tratamiento debe llegar al interior de la planta, el resultado orienta la revisión de la dirección de la aspersión, la posición de las boquillas y la forma de recorrer las hileras.

    p.mt-4(data-aos="fade-down") Los porcentajes corresponden a un caso hipotético. Para determinar la eficacia del tratamiento, se complementa la prueba de cobertura con el seguimiento del problema que se buscaba controlar. Así es posible relacionar la distribución lograda con el resultado agronómico y con el tiempo necesario para realizar la labor.

    Separador

    #t_6_7.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 6.7. Indicadores de eficiencia operativa, capacidad de campo y costo por hectárea

    .row.mt-4(data-aos="fade-down")
      .col-lg-7.mb-4.mb-lg-0
        .cajon.color-primario.p-4
          p.mb-0 La capacidad teórica de campo estima la superficie que el equipo podría cubrir por hora si trabajara de forma continua a un ancho y una velocidad determinados. La capacidad efectiva se calcula con el área realmente tratada y el tiempo de campo registrado, incluidas las maniobras, recargas y pausas propias de la labor. Comparar las dos capacidades permite calcular la eficiencia de campo e identificar cuánto tiempo se dedicó a actividades distintas de la aplicación.
        .row.align-items-start.mt-4
          .col-auto
            figure
              img(src="@/assets/curso/temas/t6/icono-5.svg" style="width: 84px")
          .col
            p.mb-0 La siguiente tabla reúne los cálculos a partir de una labor hipotética. El equipo trabaja con un ancho de 10 m y una velocidad de 6 km/h, trata 12 ha en 3 horas y registra un costo total de operación de $360 000 COP:
      .col-lg-5
        figure
          img(src="@/assets/curso/temas/t6/foto-marco-5.png").w-100

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 11.
      span Indicadores de capacidad, eficiencia y costo de la aplicación

    .tabla-a.tabla--cf15.tabla--3col-f(data-aos="fade-down")
      table
        thead
          tr
            th Indicador
            th Cálculo
            th Resultado del ejemplo
        tbody
          tr
            td
              b Capacidad teórica de campo.
            td [Ancho de trabajo (m) × velocidad (km/h)] ÷ 10.
            td (10 × 6) ÷ 10 = #[b 6 ha/h].
          tr
            td
              b Capacidad efectiva de campo.
            td Área realmente tratada (ha) ÷ tiempo de campo (h).
            td 12 ÷ 3 = #[b 4 ha/h].
          tr
            td
              b Eficiencia de campo.
            td (Capacidad efectiva ÷ capacidad teórica) × 100.
            td (4 ÷ 6) × 100 = #[b 66,7 %].
          tr
            td
              b Costo de operación por hectárea.
            td Costo total de operación ÷ área realmente tratada (ha).
            td $360 000 ÷ 12 = #[b $30 000 COP/ha].

    p.mt-4(data-aos="fade-down") Para comparar jornadas o equipos, se mantiene el mismo criterio para contabilizar el tiempo y los costos. Si en una jornada se incluye el traslado al lote y en otra solo se registra el tiempo de campo, la comparación pierde consistencia. Los indicadores se analizan junto con las comprobaciones de uniformidad para identificar si una mejora en el tiempo o en el costo mantiene la calidad de la aplicación.

    .row.justify-content-center.mt-5(data-aos="fade-down")
      .col-lg-10
        .bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t6/icono-reflexion.svg" style="width: 57px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 Dos equipos trataron la misma superficie. Uno registró un costo menor por hectárea, pero dejó sectores con poca cobertura. El otro requirió más tiempo y logró una distribución más regular. ¿Qué datos adicionales consultaría para decidir cuál realizó la labor con mejores resultados y qué ajuste propondría para la próxima aplicación?

</template>

<script>
export default {
  name: 'Tema6',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
