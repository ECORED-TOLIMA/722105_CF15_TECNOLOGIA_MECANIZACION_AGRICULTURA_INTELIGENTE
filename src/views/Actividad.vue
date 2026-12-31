<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5
    #Actividad
    ActividadController(:cuestionario="cuestionario")

</template>

<script>
//- GENERADO por `scripts/gen_actividad.py` desde `722105_CF15_AD.docx`.
//- No editar a mano: volver a correr el script si cambia el docx.
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Aplicación segura y precisa de agroinsumos',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> analizar situaciones de campo para tomar decisiones sobre la preparación, la operación y la verificación de la aplicación de agroinsumos, teniendo en cuenta las condiciones del lote, los parámetros técnicos del equipo y los criterios de seguridad y manejo ambiental, con el fin de interpretar los resultados y definir acciones de mejora.',
      // el kit sólo muestra 10 de las 20: barajar es OBLIGATORIO
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      // `mensaje_final_*`, NO `mensaje_*`: es el nombre que lee
      // `actividadCuestionario/Actividad.vue` del kit (1.0.9). Con el nombre corto los dos
      // mensajes finales del docx no se pintan nunca y no salta ningún error.
      mensaje_final_aprobado:
        'Ha superado la actividad y demuestra sólidos conocimientos sobre el componente formativo.',
      mensaje_final_reprobado:
        'No ha superado la actividad. Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
      preguntas: [
        {
          id: 1,
          texto:
            'En un lote con crecimiento desigual, el análisis de suelo confirma una deficiencia de nitrógeno en un sector. ¿Qué criterio orienta la selección del agroinsumo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Elegir el producto que se haya aplicado con mayor frecuencia en el lote.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Seleccionar un acondicionador según el tipo de equipo disponible.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Elegir un fertilizante que aporte el nutriente requerido según el diagnóstico.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Aplicar un regulador de crecimiento para igualar el desarrollo de las plantas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 2,
          texto:
            'Después de una aplicación se necesita programar una inspección del cultivo y, más adelante, la cosecha. ¿Qué dato de la etiqueta orienta cada decisión?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El período de reingreso para la inspección y el período de carencia para la cosecha.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'El período de carencia para la inspección y el período de reingreso para la cosecha.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El período de reingreso para ambas labores, porque las dos requieren entrar al lote.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El período de carencia para ambas labores, porque se realizan después de la aplicación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 3,
          texto:
            'Se planea incorporar dos agroinsumos al mismo tanque. Las etiquetas indican el uso de cada producto, pero la información disponible no permite confirmar la compatibilidad de la combinación. ¿Qué decisión corresponde?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Usar el orden de incorporación empleado en la jornada anterior.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Seleccionar el orden según la consistencia de cada producto.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Preparar la mezcla si los dos productos tienen la misma presentación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Consultar al responsable técnico antes de preparar la mezcla.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 4,
          texto:
            'Se requiere aplicar un agroinsumo líquido en franjas continuas sobre un lote amplio, con espacio suficiente para el desplazamiento del tractor. ¿Qué equipo se ajusta mejor a esa tarea?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Una aspersora de espalda con lanza manual.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Una aspersora de barras.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Un equipo de aspersión asistida por aire para dirigir gotas hacia las copas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Una abonadora centrífuga para fertilizantes granulados.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 5,
          texto:
            'Durante una prueba con agua, una boquilla produce un abanico más estrecho que las demás. ¿Cuál es la primera acción adecuada?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Detener y despresurizar el equipo para revisar el filtro y la boquilla de esa posición.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Aumentar la presión general hasta que el abanico alcance el ancho esperado.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Elevar la barra completa para ampliar el patrón de esa boquilla.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Reducir la velocidad de avance para compensar la diferencia de forma.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 6,
          texto:
            'La etiqueta permite utilizar gotas más gruesas y se busca disminuir la proporción de gotas finas susceptibles a la deriva. ¿Qué opción conviene evaluar?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una boquilla de cono hueco elegida por la densidad de impactos que produce.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Una boquilla de abanico plano seleccionada solo por el ancho de su patrón.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Una boquilla convencional ajustada a mayor presión para modificar su descarga.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Una boquilla de inducción de aire compatible con la cobertura requerida.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 7,
          texto:
            'El agua que se utilizará en la mezcla es transparente, pero el producto es sensible al calcio y al magnesio disueltos. ¿Qué propiedad debe verificarse?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El pH de la fuente, para conocer su grado de acidez o alcalinidad.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La turbidez, para estimar la presencia de partículas suspendidas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'La dureza del agua.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'La conductividad eléctrica, como medida directa del calcio y el magnesio.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 8,
          texto:
            'Antes de iniciar una aspersión, la velocidad del viento está dentro de las condiciones indicadas para el producto, pero el aire se dirige hacia un cultivo vecino sensible. ¿Qué decisión es adecuada?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Iniciar en el centro del lote mientras la velocidad permanezca dentro del intervalo indicado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Aplazar la labor y volver a evaluar la velocidad, la dirección y el riesgo para el cultivo vecino.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Elevar la barra para cubrir una franja más amplia en cada pasada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Mantener el horario y acortar los recorridos cerca del lindero.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 9,
          texto:
            'A lo largo de la jornada aumenta la temperatura y disminuye la humedad relativa. ¿Cómo puede afectar esta combinación a las gotas antes de que lleguen al cultivo?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Aumenta la cantidad de líquido que descarga la boquilla por minuto.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Hace que las gotas conserven su tamaño durante más tiempo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Modifica el ancho de la franja sin afectar el tamaño de las gotas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Acelera la evaporación y puede reducir su tamaño.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 10,
          texto:
            'Una aspersora de barras debe aplicar 200 L/ha. El equipo avanza a 6 km/h y las boquillas están separadas 0,50 m. Si el caudal se calcula multiplicando esos tres datos y dividiendo entre 600, ¿cuál es el caudal objetivo por boquilla?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '1,00 L/min.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: '0,50 L/min.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '1,20 L/min.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '2,00 L/min.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 11,
          texto:
            'Un equipo calibrado a 200 L/ha se utilizará para tratar las 0,5 ha que quedan pendientes. La dosis hipotética es de 0,8 L de producto por hectárea. ¿Qué se debe preparar?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '100 L de mezcla con 0,8 L de producto.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '200 L de mezcla con 0,4 L de producto.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '100 L de mezcla final que incluyan 0,4 L de producto.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: '200 L de mezcla con 0,8 L de producto.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 12,
          texto:
            'En una prueba, una abonadora descarga 7,5 kg de fertilizante sobre una superficie de 500 m². ¿Cuál es la cantidad aplicada por hectárea?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '75 kg/ha.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '150 kg/ha.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '375 kg/ha.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '750 kg/ha.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 13,
          texto:
            'El análisis de suelo permitió identificar dos zonas del lote con necesidades distintas de fertilización. ¿Qué recurso asigna la dosis a cada zona para que la terminal pueda utilizarla durante el recorrido?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El mapa de diagnóstico, que representa los valores del análisis de suelo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El mapa de aplicación, que conserva datos de una labor ejecutada.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El registro de calibración, que documenta la descarga del equipo durante una prueba.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El mapa de prescripción.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 14,
          texto:
            'En una aplicación a tasa variable, el equipo identifica correctamente el ingreso a una zona, pero el dosificador tarda en alcanzar la nueva descarga. ¿Qué explica que la diferencia sea más importante en una zona corta?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La dosis anterior se modifica en el mapa cuando el equipo cruza el límite de la zona.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El equipo puede recorrer gran parte de la zona antes de alcanzar la dosis asignada.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'La superficie de la zona disminuye el ancho efectivo de la abonadora.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El consumo total del lote determina cuánto material se entrega en cada transición.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 15,
          texto:
            'Las tarjetas hidrosensibles ubicadas en el exterior del follaje presentan más superficie manchada que las instaladas en el interior. ¿Qué permite concluir esta comparación?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El ingrediente activo alcanzó la concentración requerida en ambas posiciones.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La aplicación logró el nivel de control previsto en todo el cultivo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La cobertura fue mayor en las tarjetas externas que en las internas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'El tamaño original de las gotas fue igual al diámetro de las manchas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 16,
          texto:
            'Un equipo tiene una capacidad teórica de 6 ha/h y trata 12 ha en 3 horas de campo, incluidas las maniobras y las recargas. ¿Cuáles son su capacidad efectiva y su eficiencia de campo?',
          imagen: '@/assets/actividad/imagen6.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '4 ha/h y 66,7 %.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: '4 ha/h y 100 %.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '6 ha/h y 66,7 %.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '6 ha/h y 100 %.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 17,
          texto:
            'Una aplicación tenía como objetivo alcanzar un nivel de control de malezas dentro de un plazo definido. ¿Qué comprobación permite valorar su eficacia?',
          imagen: '@/assets/actividad/imagen7.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Comparar las hectáreas tratadas por hora con la capacidad teórica del equipo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Dividir el costo total de la operación entre el área tratada.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Revisar si el volumen por hectárea coincidió con el valor de calibración.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Comparar el nivel de control obtenido en el plazo previsto con el objetivo definido.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 18,
          texto:
            'Se ajustó la separación entre pasadas para corregir franjas con baja cobertura. ¿Qué acción corresponde a la fase «Verificar» del ciclo PHVA?',
          imagen: '@/assets/actividad/imagen8.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Repetir la medición en condiciones comparables y contrastarla con el resultado inicial.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Incorporar el ajuste al procedimiento habitual de trabajo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Asignar a una persona responsable de modificar la separación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Definir qué nivel de cobertura se espera alcanzar con el cambio.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 19,
          texto:
            'Se necesita documentar si un ajuste realizado en la jornada anterior corrigió las diferencias de cobertura y decidir si conviene mantenerlo. ¿Qué tipo de informe responde a esa necesidad?',
          imagen: '@/assets/actividad/imagen9.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Informe de ejecución.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Informe de seguimiento.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Informe de evaluación inicial.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Registro de calibración del equipo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
        {
          id: 20,
          texto:
            'Semanas después de una aplicación se necesita reconstruir qué ocurrió en una franja con baja cobertura. ¿Cómo se deben vincular los registros para facilitar la trazabilidad?',
          imagen: '@/assets/actividad/imagen10.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Agrupar primero todos los registros por nombre del agroinsumo y luego por volumen utilizado.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Conservar únicamente el informe final, porque contiene la decisión adoptada.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Usar una referencia común de la labor para relacionar el lote, la fecha, el equipo y los registros de calibración, aplicación y evaluación.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Ordenar por separado las fichas de campo y los informes según su fecha de elaboración.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Excelente trabajo! La respuesta demuestra comprensión de los criterios técnicos para tomar decisiones en campo, aplicar agroinsumos de forma segura y precisa, verificar la calidad de la labor y orientar acciones de mejora.',
          mensaje_incorrecto:
            'Revise nuevamente el contenido del componente formativo.',
        },
      ],
    },
  }),
}
</script>

<style lang="sass"></style>
