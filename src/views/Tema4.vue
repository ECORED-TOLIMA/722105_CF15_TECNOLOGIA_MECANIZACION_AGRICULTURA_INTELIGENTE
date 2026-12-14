<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Calibración, regulación y operación de equipos

    .bloque-texto-g.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t4/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 La calibración permite determinar cuánto líquido o material sólido entrega un equipo por unidad de superficie. Para que la prueba represente las condiciones de trabajo, se realiza con una velocidad, un ancho de aplicación y una configuración acordes con el lote. Al relacionar la cantidad descargada con la superficie cubierta, se puede comprobar si el equipo alcanza el valor previsto antes de iniciar la labor.

    p.mt-4(data-aos="fade-down") Durante la operación, un cambio de boquilla, de velocidad o de apertura del dosificador puede modificar la cantidad aplicada por hectárea. Cada ajuste se verifica mediante una nueva medición, de modo que se pueda preparar la cantidad de mezcla o fertilizante necesaria y comprobar si el consumo corresponde a la superficie tratada.

    Separador

    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 4.1. Fundamentos de la calibración

    .row.mt-4(data-aos="fade-down")
      .col-lg-7.mb-4.mb-lg-0
        .cajon.color-secundario.p-4
          p.mb-0 Calibrar consiste en medir cuánto aplica el equipo con una configuración determinada y comparar el resultado con la cantidad prevista. La regulación consiste en modificar un ajuste, como la presión de una aspersora o la apertura de una abonadora, para alcanzar ese valor. Después de regular, se repite la medición para comprobar el efecto del cambio.
        p.mt-4.mb-0 Las siguientes variables relacionan la descarga del equipo con la superficie que cubre. Sus unidades permiten distinguir cuánto sale por minuto y cuánto se aplica por hectárea:
      .col-lg-5
        figure
          img(src="@/assets/curso/temas/t4/foto-marco-1.png").w-100

    .tarjeta--container.tarjeta--container--4.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-2.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t4/icono-1.svg" style="width: 98px").m-auto
        h4.text-center Caudal o descarga
        p.mb-0 Indica la cantidad que entrega el equipo en un tiempo determinado. En una boquilla se expresa habitualmente en litros por minuto (L/min), mientras que en un dosificador de sólidos puede expresarse en kilogramos por minuto (kg/min).
      .col-md.tarjeta.bg-5.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t4/icono-2.svg" style="width: 98px").m-auto
        h4.text-center Velocidad de avance
        p.mb-0 Indica qué tan rápido se desplaza el equipo en el lote. Si la descarga y el ancho se mantienen, al aumentar la velocidad se cubre más superficie en el mismo tiempo y disminuye la cantidad aplicada por hectárea.
      .col-md.tarjeta.bg-1.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t4/icono-3.svg" style="width: 98px").m-auto
        h4.text-center Ancho efectivo de trabajo
        p.mb-0 Corresponde al ancho de la franja que se considera cubierta en cada pasada. Se utiliza junto con la distancia recorrida para calcular la superficie tratada y establecer la separación entre pasadas.
      .col-md.tarjeta.bg-8.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t4/icono-4.svg" style="width: 98px").m-auto
        h4.text-center Cantidad aplicada por hectárea
        p.mb-0 En una aspersora se expresa como volumen de mezcla en litros por hectárea (L/ha). En una abonadora para fertilizantes sólidos se expresa habitualmente en kilogramos por hectárea (kg/ha). En aplicaciones líquidas se registran por separado el volumen de mezcla y la dosis del producto.

    Separador

    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 4.2. Calibración de boquillas en equipos de barras

    p.mt-4(data-aos="fade-down") La calibración de una aspersora de barras permite comprobar si el caudal de las boquillas alcanza el volumen previsto por hectárea y si las salidas equivalentes descargan cantidades similares. Un promedio cercano al objetivo puede ocultar que una boquilla descarga por encima o por debajo de lo esperado, por lo que conviene medir cada salida y registrar su posición en la barra.

    .titulo-tercer-nivel.mt-4(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t4/icono-pill.svg")
      .titulo-tercer-nivel__texto
        h3 Paso a paso sobre la calibración de una aspersora de barras

    p(data-aos="fade-down") A continuación, se relaciona la secuencia que corresponde a una aplicación de cobertura continua con boquillas del mismo tipo y tamaño, instaladas a intervalos regulares. La prueba de descarga se realiza con agua limpia, con el equipo previamente inspeccionado y siguiendo las indicaciones del fabricante:

    .row.align-items-center.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-6.mb-4.mb-lg-0
        LineaTiempoD.linea-tiempo-d--cf15.color-acento-botones
          .row(numero="1" titulo="Definir el volumen objetivo y medir la separación entre boquillas")
            .col-12
              p.mb-0 Se establece el volumen de aplicación en L/ha de acuerdo con la labor y las indicaciones del producto. Luego se mide en metros la distancia entre dos boquillas consecutivas.
          .row(numero="2" titulo="Determinar la velocidad real de avance")
            .col-12
              p.mb-0 Se cronometra el recorrido de una distancia conocida en un sector representativo del lote, con la marcha y el régimen que se utilizarán en la labor. Para calcular la velocidad en km/h, se divide la distancia en metros entre el tiempo en segundos y se multiplica por 3,6.
          .row(numero="3" titulo="Calcular el caudal objetivo por boquilla")
            .col-12
              p Se multiplica el volumen de aplicación por la velocidad y por la separación entre boquillas. El resultado se divide entre 600, que convierte las unidades utilizadas en el cálculo.
              .formula
                p.mb-0
                  b Caudal por boquilla (L/min) = [volumen de aplicación (L/ha) × velocidad (km/h) × separación (m)] ÷ 600
          .row(numero="4" titulo="Medir y comparar la descarga")
            .col-12
              p.mb-0 Con el equipo detenido y el circuito operando a la presión de trabajo, se recoge durante un minuto el agua de cada boquilla en un recipiente graduado. Se comparan las lecturas con el caudal objetivo y entre posiciones equivalentes. Si una salida se desvía de la tolerancia aplicable, se detiene y despresuriza el circuito antes de revisar el filtro, la boquilla o su conexión.
          .row(numero="5" titulo="Repetir la prueba y registrar los ajustes")
            .col-12
              p.mb-0 Después de corregir una falla o cambiar un parámetro, se mide nuevamente la descarga. Se registran la velocidad, la separación, el tipo de boquilla, la presión y los caudales obtenidos para reproducir la configuración durante la labor.
      .col-lg-4.d-none.d-lg-block
        figure
          img(src="@/assets/curso/temas/t4/ilustracion-1.png" style="width: 396px").m-auto

    p.mt-4(data-aos="fade-down") Basado en lo anterior, la siguiente ilustración representa la medición del caudal. El cronómetro permite controlar el tiempo de recolección y el recipiente graduado permite determinar el volumen descargado:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 6.
          span Medición del caudal de una boquilla en una aspersora de barras
        figure
          img(src="@/assets/curso/temas/t4/figura-6-movil.png" alt="Figura 6. Medición del caudal de una boquilla en una aspersora de barras, que muestra a una trabajadora agrícola con un cronómetro junto a una aspersora de barras estacionaria. Debajo de una boquilla, un recipiente graduado recoge el agua de la prueba.").w-100.d-block.d-md-none
          .bg-3.marco-figura.d-none.d-md-block
            img(src="@/assets/curso/temas/t4/figura-6.png" alt="Figura 6. Medición del caudal de una boquilla en una aspersora de barras, que muestra a una trabajadora agrícola con un cronómetro junto a una aspersora de barras estacionaria. Debajo de una boquilla, un recipiente graduado recoge el agua de la prueba.").w-100

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .row.mx-0
          .col-lg-5.px-0
            img(src="@/assets/curso/temas/t4/ilustracion-2.png").w-100
          .col-lg-7.bg-7.p-4
            .etiqueta-acento.mb-3
              p.mb-0
                b Ejemplo aplicado sobre el cálculo del caudal objetivo
            p.mb-0 Una aspersora de barras debe aplicar 200 L/ha. La velocidad medida en el lote es 6 km/h y la separación entre boquillas es 0,50 m. Con estos datos, el caudal objetivo es (200 × 6 × 0,50) ÷ 600 = 1 L/min por boquilla. En una prueba de un minuto, se espera recoger aproximadamente un litro en cada salida equivalente.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        p.mb-0 Si una sola boquilla entrega menos agua que las demás, la revisión se concentra primero en esa posición. Se comprueban el filtro, la boquilla y su instalación, y después se repite la medición. Cambiar la presión de toda la barra modificaría también la descarga de las salidas que ya funcionan de acuerdo con lo previsto.

    Separador

    #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 4.3. Calibración de boquillas en equipos de espalda

    .row.mt-4(data-aos="fade-down")
      .col-lg-7.mb-4.mb-lg-0
        .cajon.color-primario.p-4
          p.mb-0 En una aspersora de espalda, el ritmo de marcha, la altura de la lanza y la regularidad del bombeo, cuando es manual, influyen en la cantidad de líquido que llega a cada franja. La prueba se realiza con la persona que efectuará la labor y con la misma técnica que utilizará en el lote, para que el resultado corresponda a sus condiciones de trabajo.
        p.mt-4 El método por superficie relaciona el volumen de agua utilizado con el área cubierta. Se delimita una superficie de prueba, se llena el depósito con agua limpia hasta un nivel conocido y se asperja el área con la técnica prevista. Al finalizar, se mide cuánta agua se necesita para recuperar el nivel inicial. Esa cantidad equivale al volumen descargado en la prueba y permite hacer la conversión a litros por hectárea.
        .formula
          p.mb-0
            b Volumen de aplicación (L/ha) = [agua utilizada (L) × 10 000] ÷ superficie de prueba (m²)
      .col-lg-5
        figure
          img(src="@/assets/curso/temas/t4/foto-marco-2.png").w-100

    .bloque-texto-g.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t4/foto-2.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Si se utilizan 2 L de agua en una superficie de 100 m², el volumen estimado es de 200 L/ha. Se repite la prueba para verificar que las mediciones sean consistentes. Si hay diferencias marcadas entre recorridos, se revisan el ritmo de marcha, el ancho de la franja y la regularidad de la descarga antes de usar el resultado para calcular la mezcla.

    Separador

    #t_4_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 4.4. Regulación de los parámetros de operación

    p.mt-4(data-aos="fade-down") La regulación parte del resultado de la calibración. Si todas las boquillas descargan de manera similar y el volumen por hectárea difiere del objetivo, se revisan los parámetros generales del equipo. Si la diferencia se concentra en una salida, se comprueba primero esa posición. El ajuste depende de qué resultado se quiere corregir, ya sea la cantidad aplicada o la forma en que se distribuye.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 La siguiente tabla relaciona cada parámetro con su efecto y con la comprobación que permite verificar el ajuste:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 6.
      span Parámetros de regulación y comprobaciones en equipos de aspersión

    .tabla-a.tabla--cf15.tabla--3col-b(data-aos="fade-down")
      table
        thead
          tr
            th Parámetro
            th Qué modifica
            th Qué se comprueba después del ajuste
        tbody
          tr
            td
              b Velocidad de avance.
            td Modifica la superficie cubierta en un tiempo determinado. Con el mismo caudal y ancho, al aumentar la velocidad disminuye el volumen aplicado por hectárea.
            td Se mide nuevamente la velocidad en un tramo representativo y se recalcula el volumen por hectárea.
          tr
            td
              b Presión de trabajo.
            td Influye en el caudal y el tamaño de gota.
            td Se verifica que esté dentro del rango de la boquilla y que el caudal y la clase de gota correspondan a la labor.
          tr
            td
              b Tipo y tamaño de boquilla.
            td Determinan el patrón de aspersión y las opciones de caudal y tamaño de gota disponibles.
            td Se confirma que el modelo elegido alcance el caudal requerido y se comprueba la descarga con agua limpia.
          tr
            td
              b Altura de la barra.
            td Influye en la superposición de los patrones de boquillas vecinas.
            td Se verifica que la altura y la nivelación correspondan al patrón, al espaciamiento y a las indicaciones del fabricante.
          tr
            td
              b Separación entre pasadas.
            td Determina cómo se enlazan las franjas consecutivas.
            td Se verifica que la distancia entre recorridos corresponda al ancho efectivo y evite franjas sin tratar o con doble aplicación.

    Separador

    #t_4_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 4.5. Cálculo de la dosis por tanque y verificación del volumen aplicado

    .row.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t4/foto-marco-3.png").w-100
      .col-lg-7
        .cajon.color-secundario.p-4
          p.mb-0 Cuando la etiqueta expresa la dosis como cantidad de producto por hectárea, primero se calcula la superficie que puede cubrir el volumen de mezcla que se va a preparar. Después se determina cuánto producto corresponde a esa superficie. Para una carga parcial se hace el cálculo con el área pendiente, lo que permite preparar la cantidad de mezcla necesaria para terminar la labor.
        .row.align-items-start.mt-4
          .col-auto
            figure
              img(src="@/assets/curso/temas/t4/icono-5.svg" style="width: 84px")
          .col
            p.mb-0 La siguiente tabla relaciona los datos del cálculo con una carga completa, una carga parcial y la comprobación en campo. Se emplean un volumen calibrado de 200 L/ha y una dosis hipotética de 0,8 L de producto por hectárea:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 7.
      span Cálculo de la cantidad por tanque y verificación en campo

    .tabla-a.tabla--cf15.tabla--3col(data-aos="fade-down")
      table
        thead
          tr
            th Cálculo
            th Relación entre los datos
            th Ejemplo
        tbody
          tr
            td
              b Superficie cubierta por una carga.
            td Volumen de mezcla que se va a preparar ÷ volumen calibrado por hectárea.
            td Una carga de 300 L cubre #[b 1,5 ha] a razón de 200 L/ha.
          tr
            td
              b Cantidad de producto para la carga.
            td Superficie que se va a tratar × dosis de producto por hectárea.
            td Para 1,5 ha, se requieren #[b 1,2 L] de producto en una mezcla de 300 L de volumen final.
          tr
            td
              b Volumen de una carga parcial.
            td Superficie pendiente × volumen calibrado por hectárea.
            td Para tratar 0,5 ha, se requieren #[b 100 L] de mezcla.
          tr
            td
              b Cantidad de producto para la carga parcial.
            td Superficie pendiente × dosis de producto por hectárea.
            td Para 0,5 ha, se requieren #[b 0,4 L] de producto en una mezcla de 100 L de volumen final.
          tr
            td
              b Volumen aplicado en campo.
            td Volumen utilizado ÷ superficie efectivamente tratada.
            td Si se utilizan 300 L en 1,5 ha, el volumen aplicado es de #[b 200 L/ha].

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .cajon.color-primario.p-4
          p.mb-0 La comprobación final indica si el consumo de mezcla corresponde a la superficie tratada. La uniformidad se verifica por separado, porque una aplicación puede alcanzar el volumen promedio previsto y, aun así, dejar franjas con diferencias de cobertura.

    Separador

    #t_4_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 4.6. Calibración de equipos para fertilizantes sólidos

    p.mt-4(data-aos="fade-down") En una abonadora, la calibración permite verificar cuántos kilogramos de fertilizante se aplican por hectárea y cómo se distribuyen los gránulos a lo ancho de la franja. La apertura del dosificador, la velocidad y las características del material influyen en el resultado. Si cambia el fertilizante o se modifica un ajuste que afecte la descarga, se comprueba nuevamente la cantidad aplicada.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Los siguientes controles se seleccionan según el mecanismo de distribución del equipo y el dato que se necesita verificar:

    AcordionA.acordion--cf15.mt-4(tipo="a" data-aos="fade-down")
      .row.align-items-center(titulo="Descarga localizada")
        .col-lg-6.mb-4.mb-lg-0
          p En los equipos de descarga localizada, el fertilizante se deposita en puntos o franjas próximas a las hileras del cultivo. Durante la calibración se recoge por separado el material de cada salida durante el mismo tiempo o sobre la misma distancia de prueba. Luego se pesa el contenido de cada recipiente y se comparan las salidas programadas para entregar la misma cantidad.
          p.mb-0 Si una salida entrega menos material que las demás, se revisan el conducto, la apertura y el estado del dosificador para identificar una posible obstrucción o un ajuste diferente. Después de corregir la causa, se repite la prueba para comprobar que las salidas equivalentes entreguen cantidades similares y que la descarga corresponda a la dosis prevista.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t4/foto-ac-1.png").w-100
      .row.align-items-center(titulo="Distribución al voleo")
        .col-lg-6.mb-4.mb-lg-0
          p En la distribución al voleo, la abonadora esparce los gránulos hacia ambos lados de su trayectoria. Para verificar cómo se reparte el fertilizante, se colocan bandejas colectoras de igual tamaño a intervalos regulares, en sentido transversal al avance del equipo. Después de una pasada de prueba, se pesa por separado el material de cada bandeja para comparar la distribución en el centro y en los extremos de la franja.
          p.mb-0 La cantidad recogida suele disminuir hacia los bordes, por lo que las franjas de dos pasadas consecutivas se superponen de manera controlada. Los resultados de las bandejas permiten estimar el ancho efectivo de trabajo y definir la separación entre recorridos, de modo que se reduzcan las zonas con poco fertilizante o con acumulación de material.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t4/foto-ac-2.png").w-100
      .row.align-items-center(titulo="Cantidad aplicada por hectárea")
        .col-lg-6.mb-4.mb-lg-0
          p Para determinar la dosis real, se registra la masa total descargada durante un recorrido de prueba y se calcula la superficie correspondiente. Esta se obtiene al multiplicar la distancia recorrida por el ancho efectivo de trabajo. Si la superficie se calcula en metros cuadrados, se divide entre 10 000 para convertirla a hectáreas y luego se divide la masa descargada, en kilogramos, entre esa superficie.
          p.mb-0 El resultado, expresado en kg/ha, se compara con la dosis prevista. Si la cantidad aplicada es mayor o menor, se ajusta la apertura del dosificador y se repite la prueba en condiciones equivalentes. Registrar el ajuste y el resultado final facilita reproducir la configuración cuando se trabaja con el mismo fertilizante y en condiciones similares.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t4/foto-ac-3.png").w-100

    p.mt-4(data-aos="fade-down") La siguiente ilustración muestra el pesaje del fertilizante recogido en una bandeja. Al comparar la masa de las muestras tomadas a lo ancho de la franja, se puede identificar si unas posiciones reciben más material que otras:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 7.
          span Pesaje del fertilizante granulado durante la calibración
        figure
          img(src="@/assets/curso/temas/t4/figura-7-movil.png" alt="Figura 7. Pesaje del fertilizante granulado durante la calibración, que muestra a una trabajadora agrícola colocando una bandeja con fertilizante granulado sobre una balanza. Junto a la balanza hay otra bandeja y, al fondo, un tractor con una abonadora estacionada.").w-100.d-block.d-md-none
          .bg-3.marco-figura.d-none.d-md-block
            img(src="@/assets/curso/temas/t4/figura-7.png" alt="Figura 7. Pesaje del fertilizante granulado durante la calibración, que muestra a una trabajadora agrícola colocando una bandeja con fertilizante granulado sobre una balanza. Junto a la balanza hay otra bandeja y, al fondo, un tractor con una abonadora estacionada.").w-100

    .row.justify-content-center.mt-5(data-aos="fade-down")
      .col-lg-10
        .bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t4/icono-reflexion.svg" style="width: 62px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 Una aspersora entrega el caudal previsto durante la prueba estacionaria, pero al terminar la labor se registra un consumo de mezcla por hectárea menor que el planificado. ¿Qué datos de la velocidad, el ancho efectivo o la superficie tratada comprobaría primero? ¿Qué prueba repetiría antes de decidir si es necesario cambiar la presión?

</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
