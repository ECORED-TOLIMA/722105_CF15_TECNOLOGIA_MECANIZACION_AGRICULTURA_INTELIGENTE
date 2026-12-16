<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Agroinsumos y manejo seguro

    figure(data-aos="fade-down")
      img(src="@/assets/curso/temas/t1/banner-1.png").w-100
    .bg-2.p-4(data-aos="fade-down")
      p.mb-0 Antes de aplicar un agroinsumo, es necesario identificar la necesidad del cultivo o del suelo. La presencia de malezas, una deficiencia nutricional y un problema en las propiedades del suelo requieren decisiones diferentes. La elección del producto parte del diagnóstico del lote y considera el efecto que se busca, las condiciones del cultivo y la forma de aplicación.

    p.mt-4(data-aos="fade-down") El manejo del producto comienza desde que se recibe y se almacena. Un envase deteriorado, una etiqueta ilegible o una mezcla incompatible pueden afectar la calidad de la aplicación y aumentar la exposición de las personas y del ambiente. Mantener el producto identificado, organizar el área de trabajo y comprobar las indicaciones antes de abrir el envase permite controlar estos riesgos durante la preparación y el uso.

    Separador

    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 1.1. Concepto y finalidad de los agroinsumos

    .row.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/t1/foto-marco-1.png").w-100
      .col-lg-7
        p Los agroinsumos son productos que se utilizan en la producción agrícola para atender necesidades del cultivo o del suelo. Algunos aportan nutrientes, otros modifican propiedades del suelo y otros se emplean en el manejo de plagas, enfermedades o malezas. También existen productos que regulan procesos del crecimiento vegetal o facilitan la aplicación de otros insumos.
        .cajon.color-secundario.p-4.mt-4
          p.mb-0 La elección de un agroinsumo parte de la necesidad identificada en el cultivo o en el suelo. Cada grupo cumple una función distinta. Reconocer esas diferencias permite relacionar el producto con el resultado que se espera obtener en el lote.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-9
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 Los siguientes grupos ilustran cómo se relaciona la finalidad de cada agroinsumo con una decisión en campo:

    .tarjeta--container.tarjeta--container--4.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-2.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-1.svg" style="width: 98px").m-auto
        h4.text-center Fertilizantes
        p.mb-0 Aportan nutrientes que las plantas necesitan para su desarrollo. Su selección depende del nutriente requerido, de la etapa del cultivo y de las condiciones del suelo.
      .col-md.tarjeta.bg-5.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-2.svg" style="width: 98px").m-auto
        h4.text-center Acondicionadores del suelo
        p.mb-0 Se utilizan para modificar propiedades del suelo de acuerdo con la función del producto. Su elección depende de la condición que se busca corregir o mejorar.
      .col-md.tarjeta.bg-1.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-3.svg" style="width: 98px").m-auto
        h4.text-center Plaguicidas de uso agrícola
        p.mb-0 Se emplean para manejar problemas como insectos, enfermedades o malezas. La selección requiere identificar el problema fitosanitario y comprobar en la etiqueta que el uso corresponde al cultivo y al objetivo de control.
      .col-md.tarjeta.bg-8.p-4
        .row.justify-content-center.mb-3
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-4.svg" style="width: 98px").m-auto
        h4.text-center Bioinsumos
        p.mb-0 Pueden contribuir a la nutrición vegetal o al manejo biológico de problemas fitosanitarios, según su composición y finalidad. Su selección exige verificar qué función cumple el producto y cuáles son las condiciones de almacenamiento y aplicación indicadas.

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t1/foto-1.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Por ejemplo, el amarillamiento de las hojas puede estar asociado a una deficiencia nutricional, a un problema en las raíces o a un exceso de humedad. Si el diagnóstico confirma una deficiencia, la selección se orienta al nutriente requerido y a la forma adecuada de aportarlo. Si la causa es un exceso de humedad, la intervención se enfoca en las condiciones que lo originan. El diagnóstico permite decidir si un agroinsumo responde al problema percibido.

    p.mt-4(data-aos="fade-down") La siguiente línea de tiempo sitúa la nutrición vegetal, el manejo de plagas y la regulación de los insumos en su contexto histórico. Los hitos muestran cómo se ampliaron las opciones disponibles y cómo se incorporaron criterios para orientar su uso:

    .fondo-linea-tiempo.p-4.p-md-5.mt-4(data-aos="fade-down")
      LineaTiempoC.linea-tiempo-c--cf15
        .row(titulo="1913")
          .col-lg-6.mb-4.mb-lg-0
            figure
              img(src="@/assets/curso/temas/t1/foto-tl-1.png").w-100
          .col-lg-6
            h4 Producción industrial de amoníaco
            p.mb-0 Con el proceso Haber-Bosch, BASF puso en marcha en Oppau la primera planta industrial de síntesis de amoníaco. La disponibilidad de esta materia prima amplió las posibilidades de producir fertilizantes nitrogenados.
        .row(titulo="1959")
          .col-lg-6.mb-4.mb-lg-0
            figure
              img(src="@/assets/curso/temas/t1/foto-tl-2.png").w-100
          .col-lg-6
            h4 Publicación del concepto de control integrado
            p.mb-0 Stern y sus colaboradores plantearon en la revista Hilgardia combinar el control biológico y el químico. El análisis de la población de la plaga y el uso de umbrales permitían decidir cuándo intervenir.
        .row(titulo="1985")
          .col-lg-6.mb-4.mb-lg-0
            figure
              img(src="@/assets/curso/temas/t1/foto-tl-3.png").w-100
          .col-lg-6
            h4 Orientaciones internacionales para el uso de plaguicidas
            p.mb-0 La Organización de las Naciones Unidas para la Alimentación y la Agricultura adoptó un código de conducta para orientar la distribución y el uso de estos productos y proteger la salud y el ambiente.
        .row(titulo="2019")
          .col-lg-6.mb-4.mb-lg-0
            figure
              img(src="@/assets/curso/temas/t1/foto-tl-4.png").w-100
          .col-lg-6
            h4 Actualización del Manual Técnico Andino
            p.mb-0 La Comunidad Andina adoptó, mediante la Resolución 2075, una versión actualizada del manual para el registro y control de plaguicidas químicos de uso agrícola. El documento incluye criterios de evaluación y etiquetado.
        .row(titulo="2020")
          .col-lg-6.mb-4.mb-lg-0
            figure
              img(src="@/assets/curso/temas/t1/foto-tl-5.png").w-100
          .col-lg-6
            h4 Requisitos de registro de bioinsumos en Colombia
            p.mb-0 El Instituto Colombiano Agropecuario expidió la Resolución 068370, que estableció requisitos de registro para los bioinsumos de uso agrícola y para quienes desarrollan determinadas actividades relacionadas con estos productos.

    Separador

    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 1.2. Parámetros de clasificación y características de los agroinsumos

    .row.mt-4(data-aos="fade-down")
      .col-lg-7.mb-4.mb-lg-0
        .cajon.color-primario.p-4
          p.mb-0 Un agroinsumo puede clasificarse por su finalidad, su composición y su forma de presentación. Un fertilizante, por ejemplo, puede describirse por los nutrientes que aporta, por su presentación granulada o líquida y por la vía de aplicación indicada. Cada criterio aporta información diferente para seleccionar, almacenar o preparar el producto.
        .row.align-items-start.mt-4
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-5.svg" style="width: 84px")
          .col
            p.mb-0 La formulación es la forma en que se presenta el producto comercial. Un polvo soluble está diseñado para disolverse en agua. Una suspensión contiene partículas sólidas dispersas en un líquido y puede requerir agitación según las indicaciones del producto. En un fertilizante granulado, el tamaño y la uniformidad de los gránulos se consideran al seleccionar y regular el equipo de distribución.
      .col-lg-5
        figure
          img(src="@/assets/curso/temas/t1/foto-marco-2.png").w-100

    p.mt-4(data-aos="fade-down") La siguiente tabla relaciona los parámetros de clasificación con las decisiones que se toman desde la selección del producto hasta su aplicación:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 1.
      span Parámetros de clasificación y características de los agroinsumos

    .tabla-a.tabla--cf15.tabla--3col(data-aos="fade-down")
      table
        thead
          tr
            th Parámetro
            th Qué se percibe
            th Aplicación en campo
        tbody
          tr
            td
              b Finalidad.
            td La función principal del producto, como nutrir el cultivo, acondicionar el suelo o controlar un organismo.
            td Permite seleccionar el producto según la necesidad identificada en el lote.
          tr
            td
              b Composición.
            td Los nutrientes, ingredientes activos o agentes biológicos declarados, según el tipo de insumo.
            td Ayuda a comparar productos e identificar qué componente se relaciona con el efecto esperado.
          tr
            td
              b Concentración.
            td La cantidad declarada de un componente por unidad de masa o de volumen del producto.
            td Permite distinguir presentaciones con diferentes concentraciones y comprobar la dosis indicada para cada una.
          tr
            td
              b Formulación.
            td La presentación comercial, como solución, suspensión, polvo o gránulo.
            td Orienta la preparación, la medición y la selección del equipo.
          tr
            td
              b Propiedades físicas.
            td La solubilidad, el tamaño de partícula y la capacidad de absorber humedad, entre otras características.
            td Ayuda a prever el comportamiento del producto en la bodega, en la mezcla o durante la distribución.
          tr
            td
              b Vía de aplicación.
            td El lugar o medio de aplicación indicado, como el suelo o el follaje.
            td Permite elegir una técnica que deposite el producto en el sitio previsto.

    Separador

    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 1.3. Etiquetado y parámetros toxicológicos

    .row.bg-2.mx-0.mt-4.align-items-center(data-aos="fade-down")
      .col-lg-7.p-4
        p Antes de seleccionar o manipular un plaguicida, se consulta la etiqueta para confirmar la identidad del producto, el uso autorizado y las precauciones para la labor. Esta revisión es especialmente importante cuando se tienen envases de apariencia similar o productos con distintas concentraciones. Comprobar el cultivo, el problema que se busca controlar y la dosis permite determinar si el producto corresponde a la aplicación prevista.
        .row.align-items-start
          .col-auto
            figure
              img(src="@/assets/curso/temas/t1/icono-6.svg" style="width: 80px")
          .col
            p.mb-0 La toxicidad es la capacidad de una sustancia de producir efectos adversos en un organismo. En el trabajo agrícola, interpretar esta información ayuda a reconocer los peligros del producto y las situaciones en las que puede ocurrir una exposición.
      .col-lg-5.px-0.d-none.d-lg-block
        img(src="@/assets/curso/temas/t1/foto-2.png").w-100

    p.mt-4(data-aos="fade-down") Para interpretar la información toxicológica de la etiqueta, conviene distinguir los siguientes cuatro aspectos. Los dos primeros se relacionan con el tiempo de exposición. Los otros dos ayudan a comprender cómo se clasifica el producto y qué factores influyen en el riesgo durante la labor:

    PasosA.color-primario.mt-4(tipo="n" data-aos="fade-down")
      .row.align-items-center
        .col-lg-8.text-start.mb-4.mb-lg-0
          h4 Toxicidad aguda
          p.mb-0 Se refiere a los efectos adversos asociados a una exposición única o a varias exposiciones en un período corto. Una salpicadura durante la medición del concentrado es un ejemplo de una situación de exposición breve.
        .col-lg-4
          figure
            img(src="@/assets/curso/temas/t1/icono-paso-1.svg" style="width: 129px").m-auto
      .row.align-items-center.flex-row-reverse
        .col-lg-8.mb-4.mb-lg-0
          h4.text-end Toxicidad crónica
          p.mb-0.text-start Se relaciona con los efectos adversos asociados a exposiciones repetidas o prolongadas. Su evaluación permite considerar qué puede ocurrir cuando una persona entra en contacto con una sustancia de manera frecuente durante sus labores.
        .col-lg-4
          figure
            img(src="@/assets/curso/temas/t1/icono-paso-2.svg" style="width: 129px").m-auto
      .row.align-items-center
        .col-lg-8.text-start.mb-4.mb-lg-0
          h4 Categoría toxicológica
          p.mb-0 Indica cómo se ha clasificado el producto según los criterios aplicables de toxicidad aguda. Se interpreta junto con los pictogramas, las advertencias y las indicaciones de protección personal que figuran en la etiqueta.
        .col-lg-4
          figure
            img(src="@/assets/curso/temas/t1/icono-paso-3.svg" style="width: 129px").m-auto
      .row.align-items-center.flex-row-reverse
        .col-lg-8.mb-4.mb-lg-0
          h4.text-end Factores de exposición
          p.mb-0.text-start El riesgo durante la labor depende de la vía de contacto, la cantidad y la duración de la exposición. Al medir un concentrado o lavar el equipo pueden presentarse distintas formas de contacto con el producto. Identificarlas ayuda a elegir las medidas de protección para cada tarea.
        .col-lg-4
          figure
            img(src="@/assets/curso/temas/t1/icono-paso-4.svg" style="width: 129px").m-auto

    p.mt-4(data-aos="fade-down") Una vez identificados los peligros del producto, la etiqueta también orienta decisiones sobre la aplicación, el ingreso al lote y la cosecha. La siguiente tabla reúne los datos que se consultan en cada momento y la decisión que permite tomar cada uno:

    .titulo-sexto.color-acento-contenido.mb-3.mt-4(data-aos="fade-right")
      h5 Tabla 2.
      span Información de la etiqueta para el uso seguro de plaguicidas

    .tabla-a.tabla--cf15.tabla--4col(data-aos="fade-down")
      table
        thead
          tr
            th Aspecto
            th Información que se verifica
            th Momento de revisión
            th Decisión que orienta
        tbody
          tr
            td
              b Identificación del producto.
            td Nombre comercial, ingrediente activo, concentración y formulación.
            td Antes de seleccionar o medir el producto.
            td Confirmar que el envase corresponde al producto previsto.
          tr
            td
              b Uso autorizado.
            td Cultivo y organismo o problema que se busca controlar.
            td Durante la planeación de la labor.
            td Verificar si el producto puede utilizarse para el caso identificado en el lote.
          tr
            td
              b Dosis y modo de empleo.
            td Dosis, unidades de medida y condiciones de aplicación.
            td Antes de calcular la cantidad y preparar el equipo.
            td Determinar cuánto producto se requiere y cómo debe aplicarse.
          tr
            td
              b Peligros y precauciones.
            td Categoría toxicológica, pictogramas, advertencias y medidas de protección ambiental.
            td Antes de abrir o manipular el envase.
            td Organizar las precauciones para las personas y el entorno.
          tr
            td
              b Protección personal.
            td Elementos de protección indicados para el manejo y la aplicación.
            td Antes de medir, mezclar o aplicar.
            td Seleccionar y revisar los elementos requeridos para cada tarea.
          tr
            td
              b Primeros auxilios.
            td Indicaciones de actuación ante una exposición accidental.
            td Antes de comenzar la jornada.
            td Mantener disponible la información para actuar ante una exposición e identificar el producto involucrado.
          tr
            td
              b Compatibilidad y restricciones de mezcla.
            td Indicaciones sobre las combinaciones de productos y sus restricciones.
            td Antes de incorporar varios productos al tanque.
            td Verificar si la mezcla prevista está respaldada y en qué condiciones puede prepararse.
          tr
            td
              b Período de reingreso.
            td Intervalo indicado para volver a ingresar al área tratada.
            td Al programar las labores posteriores a la aplicación.
            td Organizar el acceso de los trabajadores y demás personas al lote.
          tr
            td
              b Período de carencia.
            td Intervalo indicado entre la última aplicación y la cosecha, cuando corresponda.
            td Antes de programar la aplicación y la cosecha.
            td Verificar si la fecha prevista de cosecha es compatible con el uso del producto.

    Separador

    #t_1_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 1.4. Vías de exposición, técnicas de manejo y protección personal

    .bloque-texto-g.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t1/foto-3.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 La exposición puede ocurrir al medir el producto, preparar la mezcla, operar el equipo o limpiar sus componentes. Una salpicadura puede alcanzar la piel o los ojos. El polvo, las gotas suspendidas o los vapores pueden entrar por inhalación. También puede haber ingestión accidental si se manipulan alimentos con las manos contaminadas. Reconocer cómo puede ocurrir el contacto permite elegir medidas acordes con la tarea.

    p.mt-4(data-aos="fade-down") Las medidas de manejo se organizan en los siguientes tres momentos de la labor. Esta secuencia ayuda a identificar cuándo se necesita cada protección y qué contactos pueden ocurrir incluso después de terminar la aplicación:

    .tarjeta--container.tarjeta--container--3.row.mt-4(data-aos="fade-down")
      .col-md.tarjeta.bg-2.p-4
        .row.justify-content-center.mb-3
          .col-7
            figure
              img(src="@/assets/curso/temas/t1/icono-7.svg" style="width: 150px").m-auto
        h4.text-center Antes de la labor
        p.mb-0 Se revisan las indicaciones del producto, se delimita el área de trabajo y se comprueba que los elementos de protección personal estén disponibles y en buen estado. La selección de guantes, gafas, ropa de protección y, cuando corresponda, protección respiratoria se realiza según el producto y la tarea.
      .col-md.tarjeta.bg-5.p-4
        .row.justify-content-center.mb-3
          .col-7
            figure
              img(src="@/assets/curso/temas/t1/icono-8.svg" style="width: 150px").m-auto
        h4.text-center Durante la labor
        p.mb-0 Se utilizan los utensilios destinados a la medición y se mantienen ordenados los envases y recipientes. Las superficies de trabajo, las manijas y los utensilios pueden transferir residuos a otras manos u objetos. Por eso se evita tocar la cara, el teléfono o los alimentos con guantes usados durante la preparación.
      .col-md.tarjeta.bg-1.p-4
        .row.justify-content-center.mb-3
          .col-7
            figure
              img(src="@/assets/curso/temas/t1/icono-9.svg" style="width: 150px").m-auto
        h4.text-center Después de la labor
        p.mb-0 Se retiran los elementos de protección de manera que se reduzca el contacto con sus superficies externas. Los elementos reutilizables se limpian conforme a sus instrucciones. El lavado de manos y la limpieza del equipo forman parte del cierre, incluso cuando se han utilizado guantes durante toda la operación.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .row.mx-0.fila-ejemplo
          .col-lg-5.px-0
            img(src="@/assets/curso/temas/t1/ilustracion-1.png").w-100
          .col-lg-7.bg-3.p-4
            .etiqueta-oscura.mb-3
              p.mb-0
                b Ejemplo aplicado sobre programación de labores y cosecha
            p En un lote de tomate se programa una aplicación y, para los días siguientes, una inspección del cultivo y la cosecha. La persona encargada consulta dos datos de la etiqueta porque debe tomar dos decisiones distintas:
            ul.lista-ul.lista-ul--compacta.mb-0
              li
                img(src="@/assets/curso/temas/t1/vineta.svg").vineta-img
                span
                  b Para programar la inspección
                  |, revisa el período de reingreso y determina cuándo puede ingresar el personal al área tratada.
              li
                img(src="@/assets/curso/temas/t1/vineta.svg").vineta-img
                span
                  b Para programar la cosecha
                  |, revisa el período de carencia. Si la fecha prevista queda dentro del intervalo indicado, se revisa el cronograma antes de decidir si se realiza la aplicación.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        p La siguiente ilustración muestra una comprobación previa a la manipulación del producto. La trabajadora ajusta el guante con el envase aún cerrado y lleva puesta la protección ocular:
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 1.
          span Ajuste de los elementos de protección antes de manipular un agroinsumo
        figure
          img(src="@/assets/curso/temas/t1/figura-1-movil.png" alt="Figura 1. Ajuste de los elementos de protección antes de manipular un agroinsumo, que muestra a una trabajadora agrícola ajustándose un guante junto a un envase cerrado en un área de trabajo cubierta y abierta por los costados. Dos rótulos señalan las gafas de protección y los guantes.").w-100.d-block.d-md-none
          .bg-3.marco-figura.d-none.d-md-block
            img(src="@/assets/curso/temas/t1/figura-1.png" alt="Figura 1. Ajuste de los elementos de protección antes de manipular un agroinsumo, que muestra a una trabajadora agrícola ajustándose un guante junto a un envase cerrado en un área de trabajo cubierta y abierta por los costados. Dos rótulos señalan las gafas de protección y los guantes.").w-100

    Separador

    #t_1_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 1.5. Vías de exposición, técnicas de manejo y protección personal

    p.mt-4(data-aos="fade-down") El almacenamiento debe conservar la identificación y el estado de los productos durante el tiempo que permanecen en la bodega. Para ello se mantienen en sus envases originales, bien cerrados y con la etiqueta legible. El área se organiza con ventilación, acceso controlado y separación respecto de alimentos, bebidas, alimento para animales y fuentes de agua.

    .row.mt-4(data-aos="fade-down")
      .col-lg-7.mb-4.mb-lg-0
        .cajon.color-primario.p-4
          p.mb-0 La organización de la bodega también facilita el control del inventario. Los productos se ubican de acuerdo con sus condiciones de almacenamiento y compatibilidad, de manera que se puedan revisar sin mover innecesariamente otros envases. Si se detecta un recipiente con fugas, una etiqueta deteriorada o un producto vencido, se identifica la novedad y se aplica el procedimiento establecido para su manejo. La fecha, el nombre del producto y la condición del envase ayudan a documentar lo encontrado.
        p.mt-4.mb-0 Los envases vacíos de plaguicidas se mantienen separados de los residuos ordinarios y se gestionan mediante el programa de devolución posconsumo que corresponda. El acondicionamiento previo depende del tipo de envase y de las indicaciones aplicables. Hasta la entrega, se conservan en el área destinada para ese fin. Esta separación evita que un envase usado vuelva a circular como recipiente para agua, alimentos u otros materiales de la finca.
      .col-lg-5
        figure
          img(src="@/assets/curso/temas/t1/foto-marco-3.png").w-100

    Separador

    #t_1_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
      h2 1.6. Preparación y orden de mezclado de los agroinsumos

    .bloque-texto-g.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/t1/foto-4.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 La preparación de una mezcla comienza antes de abrir los envases. Primero se verifica el área que se va a tratar, el volumen de aplicación determinado mediante la calibración y la dosis indicada para el producto. Estos datos permiten establecer cuánta mezcla se requiere y medir los insumos con los utensilios destinados a esa labor.

    p.mt-4(data-aos="fade-down") Cuando se prevé incorporar más de un producto, se revisan estos tres aspectos antes de iniciar. Esta revisión permite comprobar si la combinación es adecuada para el uso previsto y definir cómo se incorporarán los productos:

    .bg-7.p-4.p-md-5.mt-4(data-aos="fade-down")
      SlyderB.slyder--cf15(:datos="mezclado")

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-8
        .bg-1.r-18.px-3.py-1.text-center
          p.mb-0 La siguiente ilustración representa la revisión previa a la mezcla:

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-3
          h5 Figura 2.
          span Revisión de la etiqueta y preparación de los materiales antes del mezclado
        figure
          img(src="@/assets/curso/temas/t1/figura-2-movil.png" alt="Figura 2. Revisión de la etiqueta y preparación de los materiales antes del mezclado, que muestra a una trabajadora agrícola leyendo la etiqueta de un envase cerrado. Sobre la mesa se encuentran la ficha técnica y un recipiente medidor. Al fondo se aprecia el equipo de aplicación.").w-100.d-block.d-md-none
          .bg-3.marco-figura.d-none.d-md-block
            img(src="@/assets/curso/temas/t1/figura-2.png" alt="Figura 2. Revisión de la etiqueta y preparación de los materiales antes del mezclado, que muestra a una trabajadora agrícola leyendo la etiqueta de un envase cerrado. Sobre la mesa se encuentran la ficha técnica y un recipiente medidor. Al fondo se aprecia el equipo de aplicación.").w-100

    .row.justify-content-center.mt-5(data-aos="fade-down")
      .col-lg-10
        .bloque-reflexion
          .bloque-reflexion__icono
            figure
              img(src="@/assets/curso/temas/t1/icono-reflexion.svg" style="width: 57px")
          .bloque-reflexion__texto.p-4
            p
              b Para reflexionar
            p.mb-0 En una finca, la preparación del producto suele comenzar con tareas que se repiten cada jornada. Conviene preguntarse cuáles se hacen por costumbre y cuáles se verifican cada vez. Si cambia el producto, la concentración o la fecha de cosecha, ¿qué información de la etiqueta habría que revisar antes de preparar la mezcla?

</template>

<script>
import foto1 from '@/assets/curso/temas/t1/foto-slider-1.png'
import foto2 from '@/assets/curso/temas/t1/foto-slider-2.png'
import foto3 from '@/assets/curso/temas/t1/foto-slider-3.png'

export default {
  name: 'Tema1',
  data: () => ({
    mezclado: [
      {
        titulo: 'Verificar el uso y las restricciones',
        texto:
          'Se revisan las etiquetas para confirmar el uso previsto y las condiciones aplicables. También se comprueba que la combinación esté respaldada y que las indicaciones de preparación sean compatibles entre sí.',
        imagen: foto1,
      },
      {
        titulo: 'Confirmar la compatibilidad',
        texto:
          'Dos productos pueden comportarse de forma diferente al mezclarse. La formación de grumos, sedimentos o capas separadas puede dificultar la aplicación y obstruir filtros o boquillas. Si la información disponible genera dudas sobre la combinación, se consulta al responsable técnico antes de prepararla.',
        imagen: foto2,
      },
      {
        titulo: 'Definir el orden de incorporación',
        texto:
          'La secuencia se establece a partir de las formulaciones y de las indicaciones de las etiquetas. También se comprueba si algún producto requiere dispersión previa o agitación durante la preparación. Identificar estas condiciones permite organizar los envases y los utensilios en el orden en que se utilizarán.',
        imagen: foto3,
      },
    ],
  }),
}
</script>

<style lang="sass"></style>
