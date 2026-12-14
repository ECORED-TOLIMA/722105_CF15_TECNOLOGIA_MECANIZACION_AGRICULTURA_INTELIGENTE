<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 7
      h1 Acciones de mejora e informe técnico

    p.mt-4(data-aos="fade-down") Al finalizar una aplicación, los datos de campo permiten comparar lo planificado con lo ejecutado. Una diferencia de cobertura, una demora recurrente o una cantidad aplicada distinta de la prevista pueden orientar una acción de mejora. Para elegir el ajuste, se precisa dónde ocurrió la diferencia, se revisan las evidencias disponibles y se define cómo se comprobará si el cambio produjo el resultado esperado.

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/temas/t7/banner-1.png").w-100
    .bg-2.p-4(data-aos="fade-down")
      p.mb-0 El registro de campo y el informe técnico cumplen funciones complementarias. El registro conserva los datos de la labor, mientras que el informe los organiza e interpreta para sustentar decisiones. Al vincular ambos documentos con la fecha, el lote y el equipo utilizado, se puede reconstruir lo sucedido y dar seguimiento a los cambios en jornadas posteriores.

    Separador

    #t_7_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 7.1. Concepto, características y ciclos de mejora

    .row.mt-4(data-aos="fade-down")
      .col-lg-4.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t7/foto-marco-1.png").w-100
      .col-lg-8
        .cajon.color-secundario.p-4
          p.mb-0 Una acción de mejora es una medida que se adopta para corregir una desviación, reducir la posibilidad de que se repita o mejorar el desempeño de la labor. Su formulación parte de un hallazgo concreto. Si se detectan franjas con menor cobertura, por ejemplo, la medida se define después de establecer en qué posiciones ocurre la diferencia y qué ajuste puede atenderla. Una acción bien formulada identifica lo que se hará, quién será responsable y cómo se verificará el resultado.
        p.mt-4.mb-0 El ciclo PHVA organiza la mejora en cuatro fases descritas a continuación; cada una aporta información para decidir si el cambio funciona y en qué condiciones conviene mantenerlo:

    .row.mt-5(data-aos="fade-down")
      .col-sm-6.col-lg-3.mb-4.mb-lg-0
        .tarjeta--letra.tarjeta--letra-1.p-4.h-100
          .tarjeta--letra__badge P
          h4.text-center Planear
          p.text-center.mb-0 Se describe el hallazgo, se revisan sus posibles causas y se define el resultado esperado. También se establecen el indicador, el responsable y el momento de la comprobación.
      .col-sm-6.col-lg-3.mb-4.mb-lg-0
        .tarjeta--letra.tarjeta--letra-2.p-4.h-100
          .tarjeta--letra__badge H
          h4.text-center Hacer
          p.text-center.mb-0 Se ejecuta el ajuste en las condiciones definidas y se registran los cambios realizados. Este registro permite relacionar el resultado posterior con la medida aplicada.
      .col-sm-6.col-lg-3.mb-4.mb-lg-0
        .tarjeta--letra.tarjeta--letra-3.p-4.h-100
          .tarjeta--letra__badge V
          h4.text-center Verificar
          p.text-center.mb-0 Se comparan los datos de la prueba con el resultado inicial y con el criterio acordado. Se tienen en cuenta las condiciones de ambas mediciones para determinar si los resultados son comparables.
      .col-sm-6.col-lg-3
        .tarjeta--letra.tarjeta--letra-4.p-4.h-100
          .tarjeta--letra__badge A
          h4.text-center Actuar
          p.text-center.mb-0 Si el cambio logra el resultado esperado, se incorpora a la preparación o ejecución de la labor. Si la diferencia persiste, se revisa el análisis y se formula un nuevo ajuste.

    Separador

    #t_7_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 7.2. Técnicas de análisis de causas

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t7/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Un hallazgo describe lo ocurrido y aporta un punto de partida para investigar su origen. Cuando una franja presenta baja cobertura, la causa puede estar relacionada con el caudal de una boquilla, la altura de la barra, la separación entre recorridos o las condiciones del aire. Por eso, las explicaciones se tratan inicialmente como posibilidades y se contrastan con los datos antes de decidir qué corregir.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 La siguiente tabla relaciona tres técnicas de análisis con el tipo de pregunta que ayudan a resolver en una aplicación agrícola:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 12.
      span Técnicas para analizar las causas de una desviación

    .tabla-a.tabla--cf15.tabla--4col-c(data-aos="fade-down")
      table
        thead
          tr
            th Técnica
            th En qué consiste
            th Cómo se aplica en campo
            th Evidencia que ayuda a comprobar la causa
        tbody
          tr
            td
              b Comparación entre lo previsto y lo ejecutado.
            td Contrasta los datos de la planeación con los registros de la labor.
            td Se comparan la velocidad, el ancho de trabajo o el volumen por hectárea registrados con los valores establecidos en la calibración.
            td Registro de calibración, mediciones en campo y datos de operación.
          tr
            td
              b Diagrama de causa y efecto.
            td Agrupa las posibles causas de un problema en categorías para organizar la revisión.
            td Ante una cobertura irregular, se agrupan las posibles causas según el equipo, la forma de aplicación, las condiciones ambientales o la forma de medir.
            td Pruebas de caudal, tarjetas hidrosensibles, registros meteorológicos y datos del recorrido.
          tr
            td
              b Preguntas sucesivas sobre la causa.
            td Indaga por qué ocurrió una desviación y profundiza mientras la evidencia permita relacionar un hecho con el siguiente.
            td Si las recargas generaron demoras, se revisa en qué parte del abastecimiento se concentró el tiempo y qué condición ocasionó la espera.
            td Horarios de recarga, tiempos de desplazamiento y registro de disponibilidad de agua.

    p.mt-4(data-aos="fade-down") En la siguiente ilustración, dos personas comparan tarjetas hidrosensibles con distinta densidad de impactos. Para interpretar la diferencia, es necesario relacionar cada tarjeta con su posición en el cultivo y con las condiciones de la prueba:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 11.
          span Comparación de tarjetas hidrosensibles para analizar una diferencia de cobertura
        figure
          img(src="@/assets/curso/temas/t7/figura-11-movil.png" alt="Figura 11. Comparación de tarjetas hidrosensibles para analizar una diferencia de cobertura, que muestra a una trabajadora señalando una tarjeta con pocos impactos sobre una mesa. A su lado hay otra tarjeta con más impactos y un compañero registra la comparación.").w-100.d-block.d-md-none
          .bg-3.marco-figura.d-none.d-md-block
            img(src="@/assets/curso/temas/t7/figura-11.png" alt="Figura 11. Comparación de tarjetas hidrosensibles para analizar una diferencia de cobertura, que muestra a una trabajadora señalando una tarjeta con pocos impactos sobre una mesa. A su lado hay otra tarjeta con más impactos y un compañero registra la comparación.").w-100

    Separador

    #t_7_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 7.3. Formulación y seguimiento de acciones de mejora

    p.mt-4(data-aos="fade-down") Una acción de mejora se formula de manera que pueda ejecutarse y comprobarse. Una indicación general como «mejorar la cobertura» señala el resultado deseado, pero deja pendiente la medida que se realizará. Para que el equipo de trabajo pueda llevarla a cabo, se precisa el ajuste, se asigna un responsable y se define qué evidencia permitirá valorar su efecto.

    .row.justify-content-center.mt-4(data-aos="fade-right")
      .col-lg-10
        .titulo-tercer-nivel
          .titulo-tercer-nivel__icono
            img(src="@/assets/curso/temas/t7/icono-pill.svg")
          .titulo-tercer-nivel__texto
            h3 Paso a paso para formular y comprobar una acción de mejora
        p.mb-0 La siguiente secuencia parte de una diferencia documentada y termina con una decisión sobre el ajuste realizado. Se utiliza cuando los datos de campo permiten delimitar el problema y programar una nueva comprobación:

    .row.align-items-center.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-7.mb-4.mb-lg-0
        LineaTiempoD.linea-tiempo-d--cf15.color-acento-botones
          .row(numero="1" titulo="Describir y delimitar el hallazgo")
            .col-12
              p.mb-0 Se registra qué ocurrió, en qué parte del lote y con qué frecuencia. Se conserva el dato inicial que servirá de referencia para la comparación, como el número de puntos con baja cobertura o el tiempo empleado en las recargas.
          .row(numero="2" titulo="Comprobar la causa que se quiere atender")
            .col-12
              p.mb-0 Se revisan los registros y se hacen las mediciones pertinentes para determinar si la causa propuesta explica el hallazgo. Si la evidencia es insuficiente, se amplía la revisión antes de seleccionar la medida.
          .row(numero="3" titulo="Definir la acción y el criterio de cumplimiento")
            .col-12
              p.mb-0 Se escribe qué se hará, quién lo realizará, cuándo se hará la prueba y qué resultado permitirá decidir si el ajuste funciona. El indicador debe poder medirse en condiciones comparables con las de la comprobación inicial.
          .row(numero="4" titulo="Ejecutar el ajuste y repetir la medición")
            .col-12
              p.mb-0 Se registra la configuración utilizada y se repite la comprobación con el mismo método. Si cambian las condiciones del lote, el equipo o la forma de muestreo, se documentan esas diferencias al interpretar el resultado.
          .row(numero="5" titulo="Decidir si se mantiene la medida")
            .col-12
              p.mb-0 Si el ajuste cumple el criterio acordado, se incorpora a la práctica de trabajo y se registra la decisión. Si el resultado es parcial o la diferencia persiste, se documenta lo aprendido y se determina qué aspecto requiere una nueva revisión.
      .col-lg-4.d-none.d-lg-block
        figure
          img(src="@/assets/curso/temas/t7/ilustracion-1.png" style="width: 396px").m-auto

    .row.mx-0.mt-4(data-aos="fade-down")
      .col-lg-4.px-0
        img(src="@/assets/curso/temas/t7/ilustracion-2.png").w-100
      .col-lg-8.bg-3.p-4
        .etiqueta-oscura.mb-3
          p.mb-0
            b Ejemplo aplicado sobre la corrección de franjas con baja cobertura
        p En una prueba con agua se instalaron tarjetas en seis puntos de unión entre pasadas. Cuatro quedaron por debajo del criterio de cobertura definido para la prueba. Al comparar el recorrido con el ancho efectivo del equipo, se encontró que las pasadas estaban más separadas de lo previsto. La acción consistió en ajustar esa distancia al ancho efectivo comprobado y repetir la prueba con seis tarjetas ubicadas en posiciones equivalentes.
        p.mb-0 En la segunda prueba, los seis puntos cumplieron el criterio de cobertura. El responsable registró la separación utilizada, las condiciones de la prueba y el resultado anterior y posterior al ajuste. Con esa evidencia, el equipo de trabajo incorporó la separación verificada a la planeación de la siguiente jornada y programó una nueva comprobación en campo.

    Separador

    #t_7_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 7.4. Concepto, características e importancia del informe técnico

    p.mt-4(data-aos="fade-down") El informe técnico es un documento que explica qué labor se realizó, cómo se evaluó y qué decisiones se tomaron a partir de los resultados. En una aplicación de agroinsumos, reúne información de la calibración, las condiciones de trabajo, la cobertura y los tiempos de operación. Al relacionar estos datos con el objetivo de la labor, permite identificar qué se cumplió y qué aspectos requieren revisión.

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t7/foto-2.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Su importancia radica en que deja evidencia de por qué se tomó una decisión y cómo se puede verificar su resultado. Si se detectan franjas con poca cobertura, el informe permite ubicar los puntos afectados, consultar la configuración utilizada y revisar qué pruebas respaldan el ajuste propuesto.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Las siguientes características permiten que el informe sustente decisiones y facilite el seguimiento de la labor:

    .row.align-items-center.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t7/foto-marco-2.png").w-100
      .col-lg-7
        ul.lista-ul.lista-ul--compacta.mb-0
          li
            img(src="@/assets/curso/temas/t7/vineta.svg").vineta-img
            span Identifica el lote, la fecha, el equipo y el propósito de la evaluación para situar los resultados en las condiciones en que se obtuvieron.
          li
            img(src="@/assets/curso/temas/t7/vineta.svg").vineta-img
            span Presenta los datos con sus unidades y explica cómo se obtuvieron, de modo que otra persona pueda interpretarlos o repetir la comprobación.
          li
            img(src="@/assets/curso/temas/t7/vineta.svg").vineta-img
            span Distingue los resultados medidos de su interpretación. Una cobertura baja en un punto es un resultado, mientras que atribuirla a la separación entre pasadas requiere evidencia adicional.
          li
            img(src="@/assets/curso/temas/t7/vineta.svg").vineta-img
            span Relaciona las conclusiones y las acciones de mejora con los registros, las mediciones y las pruebas que las respaldan.
          li
            img(src="@/assets/curso/temas/t7/vineta.svg").vineta-img
            span Deja establecido qué ajuste se realizará, quién será responsable y cómo se comprobará su efecto en una labor posterior.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .cajon.color-primario.p-4
          p.mb-0 Al quedar documentado el resultado de la aplicación, el equipo de trabajo cuenta con un punto de partida para la siguiente jornada. Si se modifica un ajuste, como la separación entre pasadas, el informe permite recuperar los datos de la prueba inicial y compararlos con los de la nueva aplicación. Con esa comparación se determina si el cambio mejoró la cobertura y si conviene incorporarlo a la forma habitual de trabajo.

    Separador

    #t_7_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 7.5. Tipos, estructura y usos del informe técnico

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/temas/t7/banner-2.png").w-100
    .bg-2.p-4(data-aos="fade-down")
      p.mb-0 Los informes técnicos convierten los datos de campo en información útil para tomar decisiones sobre la aplicación de agroinsumos. Su alcance depende de la pregunta que se necesita responder y del momento en que se elabora. Al finalizar la jornada puede ser necesario explicar cómo se completó la labor, mientras que una revisión posterior puede centrarse en la calidad de la aplicación o en el efecto de un ajuste.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Según la decisión que se necesita tomar, se distinguen tres tipos de informes:

    .row.align-items-center.mt-4(data-aos="fade-down")
      .col-lg-8.mb-4.mb-lg-0
        AcordionA.acordion--cf15(tipo="a")
          .row(titulo="Informe de ejecución")
            .col-12
              p.mb-0 Se utiliza al cerrar la jornada para dejar claro qué parte de la labor se completó y qué quedó pendiente. Si la aplicación se interrumpió por un cambio en la dirección del viento, el informe identifica hasta qué punto se trató el lote y qué franja se debe retomar. Esta precisión ayuda a continuar el trabajo sin repetir la aplicación en sectores ya tratados.
          .row(titulo="Informe de evaluación")
            .col-12
              p.mb-0 Se elabora cuando se necesita determinar si la aplicación cumplió un criterio técnico. Si las tarjetas del interior del follaje presentan menor cobertura que las externas, el informe explica si esa diferencia es relevante para el objetivo del tratamiento. También señala qué comprobaciones adicionales permitirían determinar su causa antes de cambiar la configuración del equipo.
          .row(titulo="Informe de seguimiento")
            .col-12
              p.mb-0 Se utiliza después de implementar una acción de mejora para determinar si conviene mantenerla. Si se ajustó la separación entre pasadas para corregir franjas con baja cobertura, el informe compara las mediciones iniciales con las obtenidas tras el cambio y verifica si la diferencia persiste. Con esa información se decide si se adopta el ajuste o se programa otra comprobación.
      .col-lg-4.d-none.d-lg-block
        figure
          img(src="@/assets/curso/temas/t7/ilustracion-3.png").w-100

    p.mt-4(data-aos="fade-down") Aunque cada informe responde a una pregunta distinta, todos requieren una estructura que permita consultar la información y sustentar las decisiones. La siguiente tabla presenta las secciones que se pueden adaptar al propósito de cada informe:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 13.
      span Estructura del informe técnico de aplicación

    .tabla-a.tabla--cf15.tabla--3col(data-aos="fade-down")
      table
        thead
          tr
            th Sección
            th Información que incluye
            th Para qué se utiliza
        tbody
          tr
            td
              b Identificación y propósito.
            td Finca, lote, fecha, cultivo, responsables y objetivo del informe.
            td Delimitar la labor o la situación que se documenta.
          tr
            td
              b Descripción de la labor y método de evaluación.
            td Equipo, configuración, área tratada, condiciones de trabajo y forma de obtener los datos.
            td Explicar cómo se ejecutó y se comprobó la aplicación.
          tr
            td
              b Resultados.
            td Mediciones, unidades y diferencias frente a los criterios establecidos.
            td Presentar los datos que respaldan el análisis.
          tr
            td
              b Análisis de hallazgos.
            td Interpretación de las diferencias, causas comprobadas y aspectos que requieren verificación adicional.
            td Explicar qué permite concluir la evidencia y qué queda por comprobar.
          tr
            td
              b Conclusiones y seguimiento.
            td Decisión adoptada, acción acordada, responsable y fecha o momento de verificación.
            td Dejar definido cómo se continuará la labor y cómo se evaluará el ajuste.
          tr
            td
              b Anexos.
            td Registros de campo, fichas de calibración, mapas o resultados de las pruebas.
            td Facilitar la consulta y la comprobación de los datos del informe.

    Separador

    #t_7_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 7.6. Registros de aplicación y trazabilidad

    p.mt-4(data-aos="fade-down") La trazabilidad permite reconstruir qué se aplicó, dónde, cuándo y en qué condiciones. Para lograrlo, los registros de calibración, aplicación y evaluación se vinculan con la misma identificación de la labor. Tanto en papel como en formato digital, una referencia común facilita recuperar la información de una jornada y relacionarla con las decisiones posteriores.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Los siguientes datos ayudan a reconstruir la aplicación y a relacionarla con los resultados del seguimiento:

    .banda-firmware.mt-4(data-aos="fade-down")
      .py-4.py-md-5
        .row.align-items-center
          .col-lg-4.mb-4.mb-lg-0
            figure
              img(src="@/assets/curso/temas/t7/foto-marco-3.png").w-100
          .col-lg-8
            ul.lista-ul.lista-ul--compacta.mb-0
              li
                img(src="@/assets/curso/temas/t7/vineta.svg").vineta-img
                span Registrar la fecha, el lote, el cultivo, el área tratada y la persona responsable para identificar la labor.
              li
                img(src="@/assets/curso/temas/t7/vineta.svg").vineta-img
                span Consignar el producto utilizado, su número de lote cuando corresponda, la dosis y las unidades de medida. En aplicaciones líquidas, diferenciar la dosis del producto del volumen de mezcla aplicado.
              li
                img(src="@/assets/curso/temas/t7/vineta.svg").vineta-img
                span Identificar el equipo y la configuración utilizada, y vincular el registro de calibración correspondiente.
              li
                img(src="@/assets/curso/temas/t7/vineta.svg").vineta-img
                span Registrar las condiciones de trabajo, las novedades y las decisiones tomadas durante la jornada, como una suspensión o un cambio de configuración.
              li
                img(src="@/assets/curso/temas/t7/vineta.svg").vineta-img
                span Vincular las comprobaciones de cobertura, los mapas de aplicación y los resultados del seguimiento cuando estén disponibles. En las aplicaciones de plaguicidas, registrar los períodos de reingreso y carencia que correspondan conforme a la etiqueta.

    p.mt-4(data-aos="fade-down") La siguiente ilustración muestra cómo se complementan dos registros de una misma labor, donde una trabajadora diligencia la ficha de campo y consulta el mapa del recorrido para asociar la información con el lote tratado:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 12.
          span Registro de la aplicación y consulta del recorrido en el lote
        figure
          img(src="@/assets/curso/temas/t7/figura-12-movil.png" alt="Figura 12. Registro de la aplicación y consulta del recorrido en el lote, que muestra a una trabajadora diligenciando un formato de campo junto a una tableta. La pantalla presenta el contorno del lote y las líneas del recorrido.").w-100.d-block.d-md-none
          .bg-3.marco-figura.d-none.d-md-block
            img(src="@/assets/curso/temas/t7/figura-12.png" alt="Figura 12. Registro de la aplicación y consulta del recorrido en el lote, que muestra a una trabajadora diligenciando un formato de campo junto a una tableta. La pantalla presenta el contorno del lote y las líneas del recorrido.").w-100

    .row.justify-content-center.mt-5(data-aos="fade-down")
      .col-lg-10
        .bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t7/icono-reflexion.svg" style="width: 55px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 En una jornada se registraron el producto, la dosis y el área tratada, pero quedaron sin documentar el equipo utilizado y los cambios realizados durante la labor. Días después se identificaron franjas con poca cobertura. ¿Qué información habría facilitado reconstruir lo sucedido? ¿Cómo registraría el próximo ajuste para comprobar si corrigió la diferencia?

</template>

<script>
export default {
  name: 'Tema7',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
