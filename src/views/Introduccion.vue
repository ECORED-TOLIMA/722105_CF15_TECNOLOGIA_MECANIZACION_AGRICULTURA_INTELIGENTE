<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5

    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción

    .row.mt-4(data-aos="fade-down")
      .col-lg-5.mb-4.mb-lg-0
        figure
          img(src="@/assets/curso/temas/intro/1.png").w-100
      .col-lg-7
        p Antes de aplicar un agroinsumo en un cultivo, es necesario identificar qué producto responde a la necesidad del lote, qué equipo permite distribuirlo y en qué condiciones se puede realizar la labor. Una boquilla desgastada o una calibración inadecuada pueden generar diferencias de cobertura y dejar zonas con una aplicación insuficiente o excesiva.
        .cajon.color-primario.p-4.mt-4
          p.mb-0 En este componente formativo se estudiarán la clasificación, las características y la finalidad de los agroinsumos, así como la interpretación del etiquetado y de los parámetros toxicológicos. También se abordarán el manejo seguro, el almacenamiento y el orden de mezclado, junto con los criterios para valorar la calidad del agua y las condiciones climáticas antes de la aplicación.

    p.mt-4(data-aos="fade-down") Para ejecutar la labor, se revisarán la selección, la limpieza y el mantenimiento de los equipos y las boquillas, además de los procedimientos de calibración y regulación. Se estudiarán la dosificación homogénea, que mantiene una dosis fija en el área tratada, y la dosificación a tasa variable, que permite ajustarla según las necesidades de cada zona del lote. Asimismo, se abordarán la configuración y la operación segura de los sistemas de tasa variable.

    .bloque-texto-g.bloque-texto-g--inverso.bloque-texto-g--oscuro.p-3.p-sm-4.p-md-5.mt-4(data-aos="fade-down")
      .bloque-texto-g__img(:style="{'background-image': `url(${require_src('@/assets/curso/temas/intro/2.png')})`}")
      .bloque-texto-g__texto.p-4
        p.mb-0 Finalmente, se evaluarán la uniformidad y la eficiencia de la aplicación mediante criterios como la cobertura, los traslapes y la capacidad de campo. Los resultados se documentarán en registros e informes técnicos para identificar las causas de las desviaciones, formular acciones de mejora y verificar el efecto de los ajustes realizados.

    .row.justify-content-center.mt-4(data-aos="fade-down")
      .col-lg-10
        .bg-1.r-18.px-4.py-1.text-center
          p.mb-0 Para complementar la comprensión de los temas abordados, se recomienda consultar el video que acompaña este componente:

    figure.mt-4(data-aos="fade-down")
      .video
        iframe(width="560" height="315" src="https://www.youtube.com/embed/vdPrCjWJSHo?si=X4NxENRo3LLXAua_" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
