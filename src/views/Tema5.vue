<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Dosificación homogénea y a tasa variable

    p.mt-4(data-aos="fade-down") Las necesidades de un cultivo pueden cambiar dentro de un mismo lote. El análisis del suelo, el historial de rendimiento o las mediciones del cultivo ayudan a determinar si conviene mantener una cantidad uniforme de agroinsumo o asignar dosis diferentes a determinados sectores. La decisión depende de la necesidad agronómica, la calidad de los datos y la capacidad del equipo para ejecutar los ajustes.

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/temas/t5/banner-1.png").w-100
    .bg-2.p-4(data-aos="fade-down")
      p.mb-0 En ambos casos, la dosis planificada debe corresponder con la cantidad que realmente entrega el equipo. Cuando se trabaja a tasa variable, también es necesario comprobar que el cambio de dosis ocurra en el lugar previsto. Una diferencia en la posición del equipo, en las unidades del archivo o en la respuesta del dosificador puede alterar la distribución, incluso si el consumo total se aproxima al valor calculado.

    Separador

    #t_5_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 5.1. Tipos de dosificación, ventajas y limitaciones

    .row.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t5/foto-marco-1.png").w-100
      .col-lg-7
        .cajon.color-secundario.p-4
          p.mb-0 La dosificación homogénea, también llamada dosificación a tasa fija, establece la misma cantidad de agroinsumo por unidad de superficie en toda el área que se va a tratar. La dosificación a tasa variable cambia esa cantidad entre zonas del lote o según mediciones obtenidas durante el desplazamiento. En ambas modalidades, el equipo debe estar calibrado y ajustado para entregar la dosis prevista.
        p.mt-4.mb-0 La siguiente tabla compara la información que requiere cada modalidad, las condiciones en las que puede utilizarse y sus principales limitaciones:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 8.
      span Comparación de la dosificación homogénea y a tasa variable

    .tabla-a.tabla--cf15.tabla--3col-c(data-aos="fade-down")
      table
        thead
          tr
            th Aspecto
            th Dosificación homogénea
            th Dosificación a tasa variable
        tbody
          tr
            td
              b Cantidad aplicada.
            td Se mantiene la misma dosis por unidad de superficie en el área tratada.
            td La dosis cambia según la prescripción de cada zona o las mediciones captadas durante la labor.
          tr
            td
              b Información requerida.
            td Se requiere una recomendación agronómica representativa del área y los datos de calibración del equipo.
            td Se requieren datos que sustenten las diferencias entre zonas o una regla calibrada que convierta las lecturas de un sensor en dosis.
          tr
            td
              b Condiciones de uso.
            td Es apropiada cuando las necesidades son similares o la información disponible sustenta una recomendación común.
            td Es apropiada cuando existen diferencias comprobadas y pueden delimitarse o detectarse a una escala que el equipo pueda manejar.
          tr
            td
              b Ventaja principal.
            td Facilita la preparación de la labor y la comprobación de una sola dosis de trabajo.
            td Permite distribuir el insumo según las necesidades identificadas en diferentes partes del lote.
          tr
            td
              b Limitación principal.
            td Una dosis común puede quedar por encima o por debajo de lo requerido en algunos sectores cuando el lote presenta diferencias importantes.
            td La exactitud depende de los datos, la configuración y la capacidad del equipo para cambiar de dosis en el tramo previsto.
          tr
            td
              b Verificación en campo.
            td Se compara la cantidad aplicada por hectárea con la dosis establecida y se comprueba la uniformidad de la distribución.
            td Se comprueba la cantidad entregada en distintas zonas y la respuesta del equipo al pasar de una dosis a otra.

    Separador

    #t_5_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 5.2. Dosificación según la variabilidad espacial mediante mapas y sensores

    p.mt-4(data-aos="fade-down") La variabilidad espacial es el cambio de una característica de un lugar a otro dentro del lote. Por ejemplo, dos sectores pueden presentar distintos niveles de un nutriente en el suelo o diferencias en el desarrollo del cultivo. Para asignar dosis diferentes, se determina si esas diferencias son relevantes para el insumo que se va a aplicar y si están respaldadas por datos suficientes.

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t5/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Una diferencia en el vigor del cultivo puede estar relacionada con la disponibilidad de nutrientes, la humedad del suelo o el estado sanitario de las plantas. Por eso, antes de ajustar la dosis, se identifica qué condición explica la diferencia y si el agroinsumo seleccionado puede atenderla. Esta revisión ayuda a decidir en qué sectores se justifica modificar la cantidad aplicada.

    p.mt-4(data-aos="fade-down") Con la información sobre las condiciones del suelo y del cultivo, se puede determinar en qué sectores del lote conviene ajustar la dosis. Los siguientes recursos ayudan a caracterizar esas diferencias y a definir cuánto insumo aplicar en cada zona:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-3.p-4
          ImagenInfografica.imagen-infografica--cf15.color-acento-botones.d-none.d-md-block
            template(v-slot:imagen)
              figure
                img(src="@/assets/curso/temas/t5/infografia-1.png").w-100.d-none.d-md-block
            .tarjeta.color-primario.p-3(x="42.7%" y="18.5%" numero="+")
              .h5.mb-2 Mapa de prescripción
              p.mb-0 Asigna una dosis de agroinsumo a cada zona a partir del diagnóstico y de la recomendación agronómica. El archivo se carga en la terminal para que el controlador relacione la posición del equipo con la dosis correspondiente. Así, dos sectores con diferentes necesidades de fertilización pueden recibir cantidades distintas por hectárea.
            .tarjeta.color-primario.p-3(x="75.2%" y="41.5%" numero="+")
              .h5.mb-2 Sensores en campo
              p.mb-0 Registran características del suelo o del cultivo mientras el equipo avanza. El sistema interpreta cada lectura mediante una regla previamente configurada y la convierte en una dosis. Para que el ajuste responda a la necesidad del cultivo, la regla debe relacionar la característica medida con el insumo que se va a aplicar.
            .tarjeta.color-primario.p-3(x="15%" y="80%" numero="+")
              .h5.mb-2 Mapa de diagnóstico
              p.mb-0 Representa cómo cambia una característica dentro del lote, como el nivel de un nutriente o el vigor del cultivo. Ayuda a identificar sectores con valores similares y a seleccionar puntos donde conviene realizar un muestreo adicional. Sus datos sirven de base para determinar si las diferencias justifican un manejo por zonas.
          figure
            img(src="@/assets/curso/temas/t5/infografia-1.png").w-100.d-block.d-md-none
          .d-md-none
            p
              b Mapa de diagnóstico.
              |  Representa cómo cambia una característica dentro del lote, como el nivel de un nutriente o el vigor del cultivo. Ayuda a identificar sectores con valores similares y a seleccionar puntos donde conviene realizar un muestreo adicional. Sus datos sirven de base para determinar si las diferencias justifican un manejo por zonas.
            p
              b Mapa de prescripción.
              |  Asigna una dosis de agroinsumo a cada zona a partir del diagnóstico y de la recomendación agronómica. El archivo se carga en la terminal para que el controlador relacione la posición del equipo con la dosis correspondiente. Así, dos sectores con diferentes necesidades de fertilización pueden recibir cantidades distintas por hectárea.
            p.mb-0
              b Sensores en campo.
              |  Registran características del suelo o del cultivo mientras el equipo avanza. El sistema interpreta cada lectura mediante una regla previamente configurada y la convierte en una dosis. Para que el ajuste responda a la necesidad del cultivo, la regla debe relacionar la característica medida con el insumo que se va a aplicar.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .row.mx-0
          .col-lg-5.px-0
            img(src="@/assets/curso/temas/t5/ilustracion-2.png").w-100
          .col-lg-7.bg-7.p-4
            .etiqueta-acento.mb-3
              p.mb-0
                b Ejemplo aplicado sobre distribución del fertilizante por zonas
            p.mb-0 Un lote de 5 ha presenta dos zonas con recomendaciones diferentes para un mismo fertilizante. La zona A comprende 2 ha y tiene una dosis prevista de 100 kg/ha, mientras que la zona B comprende 3 ha y requiere 150 kg/ha. Con estas recomendaciones se calculan 200 kg para la zona A y 450 kg para la zona B, para un total de 650 kg.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        p.mb-0 Una dosis fija de 130 kg/ha también consumiría 650 kg en todo el lote, aunque entregaría 30 kg/ha más de lo previsto en la zona A y 20 kg/ha menos en la zona B. El ejemplo muestra por qué la cantidad total utilizada y su distribución dentro del lote deben verificarse por separado.

    Separador

    #t_5_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 5.3. Concepto, tipos y componentes de los sistemas de dosificación a tasa variable

    p.mt-4(data-aos="fade-down") Un sistema de dosificación a tasa variable combina datos del lote o del cultivo con un mecanismo capaz de modificar la descarga durante el recorrido. En un sistema basado en mapas, el controlador relaciona la posición del equipo con la zona del mapa de prescripción y solicita la dosis asignada. En un sistema basado en sensores, utiliza mediciones tomadas en campo para determinar la dosis en el momento. Los sistemas combinados emplean ambas fuentes de información.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Los siguientes componentes intervienen en la comunicación entre los datos, la orden de aplicación y la descarga del agroinsumo:

    .row.align-items-center.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-7.mb-4.mb-lg-0
        LineaTiempoD.linea-tiempo-d--cf15.color-acento-botones
          .row(numero="1" titulo="Receptor de posicionamiento o sensor de campo")
            .col-12
              p.mb-0 El receptor del sistema global de navegación por satélite (GNSS) ubica el equipo dentro del lote cuando se trabaja con un mapa. El sensor de campo registra una característica del suelo o del cultivo cuando la dosis se determina a partir de mediciones durante el recorrido.
          .row(numero="2" titulo="Terminal y controlador de dosis")
            .col-12
              p.mb-0 La terminal permite consultar la información del trabajo, como la prescripción cargada o la dosis solicitada. El controlador combina ese dato con parámetros como la velocidad y el ancho efectivo, y envía al dosificador la orden de ajuste.
          .row(numero="3" titulo="Actuador y dosificador")
            .col-12
              p.mb-0 El actuador ejecuta la orden del controlador. Por ejemplo, en una abonadora puede modificar la apertura de una compuerta o la velocidad de una banda dosificadora para cambiar la cantidad de fertilizante entregada por unidad de tiempo.
          .row(numero="4" titulo="Sensores de verificación")
            .col-12
              p.mb-0 Cuando el equipo dispone de sensores de caudal, masa u otras variables, estos aportan información sobre la respuesta del dosificador. Según el sistema, el valor registrado puede proceder de una medición directa o de una estimación calculada por el controlador.
      .col-lg-4.d-none.d-lg-block
        figure
          img(src="@/assets/curso/temas/t5/ilustracion-1.png" style="width: 396px").m-auto

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        p La siguiente figura representa la consulta de un mapa de prescripción en la terminal del tractor. Las áreas diferenciadas en la pantalla corresponden a sectores del lote a los que se pueden asignar distintas dosis de fertilizante.
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 8.
          span Consulta del mapa de prescripción en la terminal del tractor
        figure
          .bg-3.marco-figura
            img(src="@/assets/curso/temas/t5/figura-8.png" alt="Figura 8. Consulta del mapa de prescripción en la terminal del tractor, que muestra a una trabajadora agrícola consultando una pantalla con el mapa de un lote dividido en tres zonas. En el mapa aparece un símbolo que representa la posición del tractor y, detrás de la cabina, se encuentra una abonadora.").w-100

    Separador

    #t_5_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 5.4. Técnicas y procedimientos de configuración, #[em firmware] y #[em software]

    p.mt-4(data-aos="fade-down") Una configuración adecuada permite que el equipo ejecute en campo la aplicación que se planificó para el lote. Si los datos ingresados no corresponden a las condiciones reales de trabajo, la cantidad entregada o el lugar donde cambia la dosis pueden diferir de lo previsto. Por eso, antes de iniciar la labor se comprueba que el equipo interprete correctamente la información de la tarea.

    .titulo-tercer-nivel.mt-4(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t5/icono-pill.svg")
      .titulo-tercer-nivel__texto
        h3 Archivo de prescripción y unidades de trabajo

    .row.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t5/foto-marco-2.png").w-100
      .col-lg-7
        p El archivo de prescripción debe corresponder al lote, al agroinsumo y a la labor prevista. Al importarlo, se comprueba que los límites y las zonas coincidan con el área de trabajo y que las cantidades se expresen en la unidad que utiliza el equipo. Por ejemplo, si la recomendación está en kilogramos de nutriente por hectárea y el dosificador trabaja en kilogramos de fertilizante comercial por hectárea, se convierte la dosis según la composición del producto.
        p La revisión del archivo incluye las siguientes comprobaciones:
        ul.lista-ul.lista-ul--compacta.mb-0
          li
            img(src="@/assets/curso/temas/t5/vineta.svg").vineta-img
            span Confirmar que se cargó la versión del mapa correspondiente a la labor.
          li
            img(src="@/assets/curso/temas/t5/vineta.svg").vineta-img
            span Verificar que cada zona tenga asignada la dosis prevista.
          li
            img(src="@/assets/curso/temas/t5/vineta.svg").vineta-img
            span Comprobar que las unidades del archivo coincidan con las configuradas en la terminal.

    .titulo-tercer-nivel.mt-5(data-aos="fade-right")
      .titulo-tercer-nivel__icono
        img(src="@/assets/curso/temas/t5/icono-pill.svg")
      .titulo-tercer-nivel__texto
        h3 Parámetros del equipo y respuesta del dosificador

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t5/foto-2.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 El controlador utiliza datos como el ancho efectivo, la velocidad de avance y el factor de calibración para calcular cuánto material debe descargar el equipo. En los sistemas que trabajan con mapas, también puede requerir la distancia entre la antena y el punto de aplicación. Este dato ayuda a ubicar el lugar donde se entrega el producto, ya que la antena y el dosificador pueden estar en posiciones diferentes.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Para comprobar que la descarga y los cambios de dosis correspondan a las condiciones del lote, se consideran las siguientes verificaciones:

    ol.lista-ol--cuadro.lista-ol--cuadro-cf15.mt-4(data-aos="fade-down")
      li
        .lista-ol--cuadro__vineta
          span 1
        p.mb-0 Registrar el ancho efectivo de trabajo y el factor de calibración correspondiente al material utilizado.
      li
        .lista-ol--cuadro__vineta
          span 2
        p.mb-0 Configurar la distancia entre la antena y el punto de aplicación si el equipo requiere ese dato.
      li
        .lista-ol--cuadro__vineta
          span 3
        p.mb-0 Comprobar cuánto tarda el dosificador en alcanzar la nueva descarga y valorar si ese tiempo es adecuado para la velocidad de avance y el tamaño de las zonas.

    .banda-firmware.mt-5(data-aos="fade-down")
      .py-4.py-md-5
        .titulo-tercer-nivel
          .titulo-tercer-nivel__icono
            img(src="@/assets/curso/temas/t5/icono-pill.svg")
          .titulo-tercer-nivel__texto
            h3 Función del #[em firmware] y del #[em software]
        .row
          .col-lg-4.mb-4.mb-lg-0
            figure
              img(src="@/assets/curso/temas/t5/foto-marco-3.png").w-100
          .col-lg-8
            p El #[em firmware] es el programa integrado en dispositivos como el receptor, la terminal o el controlador. Interviene en el funcionamiento de cada componente y en el intercambio de datos entre ellos. El #[em software] permite preparar el mapa, cargar la tarea en la terminal y consultar los registros de aplicación. La compatibilidad entre ambos contribuye a que el controlador reciba la información y la utilice con los valores y las unidades previstos.
            p La compatibilidad del sistema se verifica mediante las siguientes comprobaciones:
            ul.lista-ul.lista-ul--compacta.mb-0
              li
                img(src="@/assets/curso/temas/t5/vineta.svg").vineta-img
                span Confirmar que el formato del archivo sea compatible con la terminal.
              li
                img(src="@/assets/curso/temas/t5/vineta.svg").vineta-img
                span Verificar que las versiones instaladas permitan la comunicación entre los componentes del equipo.
              li
                img(src="@/assets/curso/temas/t5/vineta.svg").vineta-img
                span Comprobar que las dosis y las unidades se conserven al importar la prescripción.

    Separador

    #t_5_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 5.5. Criterios y técnicas de operación, verificación y seguridad

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/temas/t5/banner-2.png").w-100
    .bg-2.p-4(data-aos="fade-down")
      p.mb-0 Antes de iniciar la aplicación, se comprueba que el equipo esté calibrado con el material que se va a utilizar y que pueda responder dentro del intervalo de dosis previsto. Durante el recorrido, la velocidad debe ser compatible con la capacidad de respuesta del dosificador. Si una zona es muy corta o el equipo avanza demasiado rápido, el mecanismo puede tardar en alcanzar la nueva dosis y mantener parte del ajuste anterior en el tramo siguiente.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Los siguientes controles ayudan a identificar diferencias entre la dosis programada y la cantidad que el equipo entrega en campo:

    AcordionA.acordion--cf15.mt-4(tipo="a" data-aos="fade-down")
      .row.align-items-center(titulo="Comprobación de dosis en condiciones de trabajo")
        .col-lg-6.mb-4.mb-lg-0
          p La descarga se verifica con valores representativos del intervalo de dosis programado. En una abonadora, se recoge y pesa el fertilizante entregado durante una prueba y se compara el resultado con la cantidad esperada para las condiciones del ensayo. Comprobar más de una dosis permite determinar si el equipo responde de manera consistente cuando cambia la cantidad solicitada.
          p.mb-0 Si el resultado se aparta de lo previsto, se revisan los parámetros que intervienen en el cálculo de la descarga, como el factor de calibración, la velocidad de avance y el ancho efectivo de trabajo. Después de cualquier ajuste, se repite la medición en condiciones equivalentes para confirmar que la diferencia se corrigió.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t5/foto-ac-1.png").w-100
      .row.align-items-center(titulo="Verificación al cambiar de zona")
        .col-lg-6.mb-4.mb-lg-0
          p Al pasar de una zona a otra, se comprueba que la terminal identifique el sector correcto y que el controlador solicite la dosis asignada en el mapa de prescripción. También se verifica la respuesta del dosificador, porque puede existir un intervalo entre el envío de la orden y el momento en que el equipo alcanza la nueva descarga. Ese intervalo cobra importancia cuando las zonas son cortas o la velocidad de avance es alta.
          p.mb-0 Si se pierde la señal de posicionamiento necesaria, falta la prescripción de un sector o el dosificador deja de responder, se suspende la aplicación en el área afectada y se sigue el procedimiento indicado por el fabricante. Antes de continuar, se comprueba que el sistema haya recuperado la información requerida y pueda ejecutar el cambio de dosis en el lugar previsto.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t5/foto-ac-2.png").w-100
      .row.align-items-center(titulo="Comparación de la prescripción con el registro de aplicación")
        .col-lg-6.mb-4.mb-lg-0
          p El mapa de prescripción indica la dosis prevista para cada zona. Cuando el equipo genera un mapa de aplicación, ambos archivos se comparan para identificar sectores con diferencias, especialmente cerca de los límites entre zonas. La revisión por sector es importante porque el consumo total puede coincidir con lo planificado, aunque la cantidad distribuida en algunos puntos sea mayor o menor que la prevista.
          p.mb-0 Antes de interpretar una diferencia, se verifica si el sistema registró la dosis solicitada por el controlador, una estimación o una medición de la descarga. Una dosis solicitada confirma la orden enviada al dosificador. Para determinar cuánto material se entregó, ese dato se complementa con comprobaciones en campo, como el pesaje del fertilizante recogido durante una prueba.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t5/foto-ac-3.png").w-100
      .row.align-items-center(titulo="Intervención segura del equipo")
        .col-lg-6.mb-4.mb-lg-0
          p Si una falla requiere revisar una compuerta, una banda o un disco distribuidor, se detiene el equipo y se aíslan las fuentes de energía según el manual del fabricante. Esta precaución permite revisar el componente en condiciones seguras y reduce el riesgo de que una pieza se ponga en movimiento durante la intervención.
          p.mb-0 Antes de reanudar la labor, se comprueba que el componente intervenido haya quedado instalado correctamente y que la descarga corresponda al ajuste previsto. En aplicaciones de plaguicidas, cualquier cambio de configuración también exige verificar que las dosis programadas para cada zona se mantengan dentro de las condiciones de uso autorizadas en la etiqueta.
        .col-lg-6
          figure
            img(src="@/assets/curso/temas/t5/foto-ac-4.png").w-100

    .row.justify-content-center.mt-5(data-aos="fade-down")
      .col-lg-10
        .bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t5/icono-reflexion.svg" style="width: 53px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 El registro indica que una abonadora utilizó la cantidad total de fertilizante prevista, pero reporta diferencias cerca de los límites entre zonas. ¿Qué datos del mapa, de la velocidad y de la respuesta del dosificador ayudarían a explicar esas diferencias? ¿Qué comprobación en campo permitiría confirmar si la dosis cambió en el lugar previsto?

</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
