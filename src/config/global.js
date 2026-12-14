export default {
  global: {
    Name: 'Aplicación segura y precisa de agroinsumos',
    Description:
      'Este componente aborda la preparación y aplicación segura de agroinsumos. Incluye la selección de equipos y boquillas, la calidad del agua, las condiciones climáticas, la calibración y la dosificación homogénea y a tasa variable. También desarrolla la evaluación de la uniformidad y la eficiencia operativa, las acciones de mejora y la elaboración de registros e informes técnicos.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Agroinsumos y manejo seguro',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Concepto y finalidad de los agroinsumos',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo:
              'Parámetros de clasificación y características de los agroinsumos',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Etiquetado y parámetros toxicológicos',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo:
              'Vías de exposición, técnicas de manejo y protección personal',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo:
              'Vías de exposición, técnicas de manejo y protección personal',
            hash: 't_1_5',
          },
          {
            numero: '1.6',
            titulo: 'Preparación y orden de mezclado de los agroinsumos',
            hash: 't_1_6',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Equipos y boquillas para la aplicación homogénea',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo:
              'Tipos, características, componentes y accesorios de los equipos',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Inspección de equipos y técnicas de aplicación',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Tipos, usos y criterios de selección de boquillas',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Presión de trabajo y tamaño de gota',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Limpieza y mantenimiento de equipos y boquillas',
            hash: 't_2_5',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Calidad del agua y condiciones climáticas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo:
              'Criterios de uso y propiedades físicas y químicas del agua',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Viento en la aplicación',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Temperatura y humedad relativa',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo: 'Probabilidad de lluvia y humedad del follaje',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Deriva e inversión térmica',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo: 'Monitoreo y registro de las condiciones climáticas',
            hash: 't_3_6',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Calibración, regulación y operación de equipos',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Fundamentos de la calibración',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Calibración de boquillas en equipos de barras',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Calibración de boquillas en equipos de espalda',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Regulación de los parámetros de operación',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo:
              'Cálculo de la dosis por tanque y verificación del volumen aplicado',
            hash: 't_4_5',
          },
          {
            numero: '4.6',
            titulo: 'Calibración de equipos para fertilizantes sólidos',
            hash: 't_4_6',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Dosificación homogénea y a tasa variable',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Tipos de dosificación, ventajas y limitaciones',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo:
              'Dosificación según la variabilidad espacial mediante mapas y sensores',
            hash: 't_5_2',
          },
          {
            numero: '5.3',
            titulo:
              'Concepto, tipos y componentes de los sistemas de dosificación a tasa variable',
            hash: 't_5_3',
          },
          {
            numero: '5.4',
            titulo:
              'Técnicas y procedimientos de configuración, firmware y software',
            hash: 't_5_4',
          },
          {
            numero: '5.5',
            titulo:
              'Criterios y técnicas de operación, verificación y seguridad',
            hash: 't_5_5',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Uniformidad y eficiencia de la aplicación',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo: 'Concepto, características y objetivo de la uniformidad',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Evaluación de la uniformidad con papel hidrosensible',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Tamaño de gota, traslapes y altura de aplicación',
            hash: 't_6_3',
          },
          {
            numero: '6.4',
            titulo: 'Otros métodos de evaluación de la uniformidad',
            hash: 't_6_4',
          },
          {
            numero: '6.5',
            titulo:
              'Concepto, características y finalidad de la eficiencia operativa',
            hash: 't_6_5',
          },
          {
            numero: '6.6',
            titulo:
              'Criterios técnicos para evaluar la eficiencia, la eficacia y la efectividad',
            hash: 't_6_6',
          },
          {
            numero: '6.7',
            titulo:
              'Indicadores de eficiencia operativa, capacidad de campo y costo por hectárea',
            hash: 't_6_7',
          },
        ],
      },
      {
        nombreRuta: 'tema7',
        numero: '7',
        titulo: 'Acciones de mejora e informe técnico',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '7.1',
            titulo: 'Concepto, características y ciclos de mejora',
            hash: 't_7_1',
          },
          {
            numero: '7.2',
            titulo: 'Técnicas de análisis de causas',
            hash: 't_7_2',
          },
          {
            numero: '7.3',
            titulo: 'Formulación y seguimiento de acciones de mejora',
            hash: 't_7_3',
          },
          {
            numero: '7.4',
            titulo:
              'Concepto, características e importancia del informe técnico',
            hash: 't_7_4',
          },
          {
            numero: '7.5',
            titulo: 'Tipos, estructura y usos del informe técnico',
            hash: 't_7_5',
          },
          {
            numero: '7.6',
            titulo: 'Registros de aplicación y trazabilidad',
            hash: 't_7_6',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/722105_CF15_CFA_DU.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Agroinsumo',
      significado:
        'producto utilizado en la producción agrícola para atender necesidades del cultivo o del suelo, como aportar nutrientes, acondicionar el suelo, proteger las plantas o regular su crecimiento.',
    },
    {
      termino: 'Boquilla',
      significado:
        'componente del equipo de aspersión que forma las gotas e influye en su tamaño, el caudal y el patrón de distribución del líquido.',
    },
    {
      termino: 'Calibración',
      significado:
        'procedimiento para medir cuánto aplica un equipo con una configuración determinada y comparar el resultado con la cantidad prevista por unidad de superficie.',
    },
    {
      termino: 'Caudal',
      significado:
        'volumen de líquido que sale por una boquilla en un tiempo, generalmente en litros por minuto.',
    },
    {
      termino: 'Cobertura',
      significado:
        'proporción de la superficie objetivo que queda cubierta por las gotas.',
    },
    {
      termino: 'Deriva',
      significado:
        'desplazamiento por el aire de gotas, partículas o vapores del producto fuera del área objetivo.',
    },
    {
      termino: 'Dosis',
      significado:
        'cantidad de producto que se aplica por unidad de área, según la etiqueta y la recomendación técnica.',
    },
    {
      termino: 'Formulación',
      significado:
        'forma en que se presenta el producto comercial, como líquido emulsionable, suspensión o polvo.',
    },
    {
      termino: 'Papel hidrosensible',
      significado:
        'tarjeta amarilla que se tiñe de azul al contacto con las gotas y permite evaluar la aplicación.',
    },
    {
      termino: 'Periodo de carencia',
      significado:
        'tiempo que debe transcurrir entre la última aplicación y la cosecha.',
    },
    {
      termino: 'Periodo de reingreso',
      significado:
        'intervalo indicado en la etiqueta que debe transcurrir después de la aplicación antes de ingresar al área tratada sin elementos de protección personal.',
    },
    {
      termino: 'Tasa variable',
      significado:
        'aplicación de dosis diferentes en cada zona del lote según su necesidad.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'capacidad de reconstruir qué se aplicó, dónde, cuándo y en qué condiciones mediante los registros asociados a la labor.',
    },
    {
      termino: 'Uniformidad de la aplicación',
      significado:
        'grado de regularidad con que se distribuye el agroinsumo entre los puntos que deben recibir un tratamiento equivalente.',
    },
    {
      termino: 'Volumen de aplicación',
      significado:
        'cantidad de mezcla aplicada por hectárea, en litros por hectárea.',
    },
  ],
  referencias: [
    {
      referencia:
        'Cid, R. &amp; Masiá, G. (2011). Manual para agroaplicadores. Uso responsable y eficiente de fitosanitarios. Ediciones INTA.',
      link: '',
    },
    {
      referencia:
        'Comunidad Andina. (2019). Resolución 2075. Manual técnico andino para el registro y control de plaguicidas químicos de uso agrícola.',
      link: '',
    },
    {
      referencia:
        'Departamento Administrativo de la Función Pública. (2017). Guía metodológica para la racionalización de trámites.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2019). Resolución 11768 de 2019, por medio de la cual se establece la metodología para determinar el período de reentrada (reingreso) posaplicación de plaguicidas químicos de uso agrícola.',
      link: '',
    },
    {
      referencia:
        'McKim, K., Mathews, L., Zhu, H. &amp; Fulcher, A. (2026). Using water sensitive paper to assess and refine pesticide applications: A guide for producers, extension professionals and researchers (W1358). University of Tennessee Institute of Agriculture.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Ambiente y Desarrollo Sostenible. (2024). Guía ambiental para la gestión de los plaguicidas químicos de uso agrícola (PQUA) en Colombia.',
      link: '',
    },
    {
      referencia:
        'Organización de las Naciones Unidas para la Agricultura y la Alimentación. (2002). Guías sobre buenas prácticas para la aplicación terrestre de plaguicidas.',
      link: '',
    },
    {
      referencia:
        'Rosentrater, K. A. (2026). Estimating the field capacity of farm machines (PM 696). Iowa State University Extension and Outreach.',
      link: '',
    },
    {
      referencia:
        'Servicio Fitosanitario del Estado. (s. f.). Equipos y técnicas de aplicación terrestre (Guías BPA, n.º 3). Ministerio de Agricultura y Ganadería de Costa Rica.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Diana Rocío Possos Beltrán',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Cindy Carolina Gómez Ávila',
          cargo: 'Instructora técnica',
          centro: 'Centro Agropecuario La Granja - Regional Tolima',
        },
        {
          nombre: 'Andrés Felipe Velandia Espitia',
          cargo: 'Evaluador instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'DISEÑADOR Y DESARROLLADOR DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'José Jaime Luis Tang Pinzón',
          cargo: 'Diseñador de contenidos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Manuel Felipe Echavarria Orozco',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Ernesto Navarro Jaimes',
          cargo: 'Animador y productor multimedia',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Jorge Eduardo Rueda Peña',
          cargo: 'Evaluador de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Jorge Bustos Gómez',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
