<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    p(data-aos="fade-down") El componente formativo parte de la identificación de las necesidades del cultivo para seleccionar el agroinsumo y definir su manejo seguro a partir de la etiqueta, las precauciones de uso y las condiciones de almacenamiento y mezclado. La selección e inspección de los equipos y las boquillas, junto con la revisión de la calidad del agua y de las condiciones climáticas, permiten preparar la aplicación y reducir el riesgo de deriva. Mediante la calibración y la regulación de las aspersoras y abonadoras se comprueba la cantidad aplicada por hectárea y, en las aplicaciones líquidas, se calcula la cantidad de producto por tanque. La dosificación homogénea mantiene una dosis fija, mientras que la dosificación a tasa variable permite ajustarla según las necesidades de cada zona del lote, con apoyo de mapas de prescripción o sensores. La cobertura y la distribución del producto se evalúan junto con el resultado agronómico, el tiempo de trabajo y el costo por hectárea. Los registros de campo y el informe técnico respaldan el análisis de las desviaciones y permiten comprobar si las acciones de mejora producen el resultado esperado.

    figure.mt-4(data-aos="fade-down")
      img(src="@/assets/curso/sintesis.svg" alt="Mapa conceptual que organiza la aplicación de agroinsumos en siete temas. Sus temáticas son «Agroinsumos y manejo seguro», «Equipos y boquillas para la aplicación homogénea», «Calidad del agua y condiciones climáticas», «Calibración, regulación y operación de equipos», «Dosificación homogénea y a tasa variable», «Uniformidad y eficiencia de la aplicación» y «Acciones de mejora e informe técnico». Los temas siguen el recorrido de la labor, desde la selección y el manejo del producto hasta la verificación de los resultados.").w-100

    .row.justify-content-center.mt-5
      .col-auto
        a.anexo(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
