export default {
  global: {
    Name: 'Reconocimiento de clientes',
    Description:
      'El reconocimiento de clientes es necesario para la interacción asertiva. Se identificará la importancia que tiene el cliente para la empresa, como actor en la sostenibilidad. Asimismo, se apropiará de conceptos claves de inclusión y aplicación de protocolos de servicio y de seguridad y salud en el trabajo, como factores claves del desempeño en su rol como agente de atención al cliente.',
    imagenBannerPrincipal: require('@/assets/curso/portada/banner-principal.png'),
    fondoBannerPrincipal: require('@/assets/curso/portada/fondo-banner-principal.png'),
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: require('@/assets/curso/portada/banner-principal-decorativo-1.png'),
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: require('@/assets/curso/portada/banner-principal-decorativo-2.png'),
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: require('@/assets/curso/portada/banner-principal-decorativo-3.png'),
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
        icono: 'fas fa-info',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',

        numero: '1',
        titulo: 'Información',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Tipos de información',
            hash: 't_1_1',
          },
        ],
      },
      {
        nombreRuta: 'tema2',

        numero: '2',
        titulo: 'Cliente',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Clasificación',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Tipología y manejo del cliente',
            hash: 't_2_2',
          },
        ],
      },
      {
        nombreRuta: 'tema3',

        numero: '3',
        titulo: 'Inclusión',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Discapacidad y sus tipos',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Normativa',
            hash: 't_3_2',
          },
        ],
      },
      {
        nombreRuta: 'tema4',

        numero: '4',
        titulo: 'Servicio al cliente',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Prestación del servicio al cliente',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Triángulo del servicio',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Canales de atención en servicio al cliente',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo: 'Momentos de verdad',
            hash: 't_4_4',
          },
        ],
      },
      {
        nombreRuta: 'tema5',

        numero: '5',
        titulo: 'Seguridad y salud en el trabajo (SST)',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Factores de riesgos SST',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Manejo y control SST',
            hash: 't_5_2',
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
        download: 'downloads/135303_CF01_CFA.zip',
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
      termino: 'Actitud',
      significado:
        'Valoraciones favorables o desfavorables, opiniones y tendencias que sistemáticamente presenta una persona respecto de un objeto o idea.',
    },
    {
      termino: 'Cliente',
      significado:
        'Es el centro de la estrategia de la empresa. Representa a la persona o empresa que adquiere los bienes y servicios.',
    },
    {
      termino: 'Empatía',
      significado:
        'Principio básico necesario para la interacción con clientes; consiste en ponerse en el lugar del otro, sin perder la objetividad.',
    },
    {
      termino: 'Interacción',
      significado:
        'Es la comunicación directa entre el cliente con un canal de la empresa.',
    },
    {
      termino: 'Momentos',
      significado: 'Tiempos o espacios en los que ocurre o sucede algo.',
    },
    {
      termino: 'Procedimiento',
      significado: 'Plan o la forma de gestionar o ejecutar una cosa.',
    },
    {
      termino: 'Protocolo',
      significado:
        'Conjunto de reglas que se deben seguir en el cumplimiento de una actividad',
    },
    {
      termino: 'Satisfacción del cliente',
      significado:
        'Grado en el que el desempeño percibido de un producto o servicio coincide con las expectativas del comprador.',
    },
    {
      termino: 'Servicio',
      significado:
        'Es la combinación de varias cualidades (intangibles) como desempeño, esfuerzo, atención y otros tangibles como un trato amable, un obsequio, los muebles de la sala de recibo, entre otros.',
    },
    {
      termino: 'Valor',
      significado:
        'Asignación monetaria que da un cliente a un producto en función de la necesidad que satisface o de la usabilidad que representa.',
    },
  ],
  referencias: [
    {
      referencia:
        'Asamblea Nacional Constituyente. (1991). Constitución Política de Colombia.',
      link: 'https://pdba.georgetown.edu/Constitutions/Colombia/colombia91.pdf',
    },
    {
      referencia: 'Carlzon, J. (1996, 1 de octubre). El momento de la verdad.',
      link: '',
    },
    {
      referencia:
        'Cisternas, M. (2018). Inclusión social, económica y política de las personas mayores. Comisión Económica para América Latina y el Caribe (CEPAL).',
      link:
        'https://www.cepal.org/es/enfoques/inclusion-social-economica-politica-personas-mayores',
    },
    {
      referencia:
        'Clark, H. (2020). Resumen del informe de seguimiento de la educación en el mundo. Inclusión y educación: Todos sin excepción. UNESCO.',
      link:
        'https://gem-report-2020.unesco.org/wp-content/uploads/2020/06/GEMR_2020-Summary-ES-v8.pdf',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (2002, 31 de julio). Ley 762 de 2002, por medio de la cual se aprueba la Convención Interamericana para la Eliminación de todas las Formas de Discriminación contra las Personas con Discapacidad.',
      link:
        'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=8797',
    },
    {
      referencia:
        'Congreso de la República de Colombia. (2006, 8 de noviembre). Ley 1098 de 2006, por la cual se expide el Código de la Infancia y la Adolescencia.',
      link:
        'https://www.oas.org/dil/esp/codigo_de_la_infancia_y_la_adolescencia_colombia.pdf',
    },
    {
      referencia:
        'Da Silva, D. (2020, 4 de agosto). Los 11 tipos de clientes y sus características: Todo lo que necesitas saber para mejorar la relación con tus clientes. Zendesk.',
      link:
        'https://www.zendesk.com.mx/blog/tipos-de-clientes-caracteristicas/',
    },
    {
      referencia:
        'Instituto Colombiano de Normas Técnicas y Certificación. (2013, 11 de diciembre). Norma Técnica Colombiana NTC 6047: Accesibilidad al medio físico. Espacios de servicio al ciudadano en la Administración Pública. Requisitos.',
      link:
        'https://colaboracion.dnp.gov.co/CDT/Programa%20Nacional%20del%20Servicio%20al%20Ciudadano/NTC6047.pdf',
    },
    {
      referencia:
        'López, M. J. (2021, marzo). Inclusión laboral: Los 7 mitos más comunes sobre los trabajadores con discapacidad. Fundación Con Trabajo.',
      link: '',
    },
    {
      referencia:
        'Maldonado, C. (2014, 16 de septiembre). Claves para atender los tipos de clientes que existen. Gestiopolis.',
      link:
        'https://www.gestiopolis.com/claves-para-atender-los-tipos-de-clientes-que-existen/',
    },
    {
      referencia:
        'Maslow, A. H. (1943). <em>A theory of human motivation</em>. <em>Psychological Review</em>, 50(4), 370–396.',
      link: 'https://doi.org/10.1037/h0054346',
    },
    {
      referencia:
        'Organización Mundial de la Salud y Banco Mundial. (2011). Informe mundial sobre la discapacidad. Organización Mundial de la Salud.',
      link: 'https://www.who.int/es',
    },
    {
      referencia: 'Quiroa, M. (2021). Concepto de cliente. Economipedia.',
      link: 'https://economipedia.com/definiciones/cliente.html',
    },
    {
      referencia: 'UNESCO. (2020). Liderar el ODS 4: Educación 2030.',
      link: 'https://www.un.org/sustainabledevelopment/es/',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel de Jesús Paredes Maestre',
          cargo: 'Responsable de la línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Rafael Neftalí Lizcano Reyes',
          cargo: 'Asesor metodológico y pedagógico',
          centro:
            'Centro Industrial del Diseño y la Manufactura Regional - Santander',
        },
        {
          nombre: 'Diana Carolina Jaramillo Rojas',
          cargo: 'Experta temática',
          centro: 'Centro de Comercio y Servicios - Regional Cauca',
        },
        {
          nombre: 'Nelly Parra Guarín',
          cargo: 'Experta temática',
          centro:
            'Centro de la Industria, la empresa y los Servicios - Regional Huila',
        },
        {
          nombre: 'Jaime Alberto Pérez Posada',
          cargo: 'Instructor, especialista técnico en inclusión',
          centro: 'Centro de Comercio - Regional Antioquia',
        },
        {
          nombre: 'Gloria Amparo López Escudero',
          cargo: 'Diseñadora instruccional',
          centro:
            'Centro de la Industria, la Empresa y Los Servicios - CIES - Regional Norte de Santander',
        },
        {
          nombre: 'Alex Baudelino García Gómez',
          cargo: 'Diseñador instruccional',
          centro:
            'Centro de la Industria, la Empresa y Los Servicios - CIES - Regional Norte de Santander',
        },
        {
          nombre: 'Alix Cecilia Chinchilla Rueda',
          cargo: 'Asesora metodológico',
          centro: 'Centro de Diseño y Metrología - Regional Distrito Capital',
        },
        {
          nombre: 'Sandra Paticia Hoyos Sepúlveda',
          cargo: 'Corrección de estilo',
          centro: 'Centro de Diseño y Metrología - Regional Distrito Capital',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Francisco José Lizcano Reyes',
          cargo: 'Responsable del equipo',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional Santander',
        },
        {
          nombre: 'Leyson Fabian Castaño Perez',
          cargo: 'Soporte organizacional',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional Santander',
        },
        {
          nombre: 'Carmen Alicia Martínez Torres',
          cargo: 'Diseñadora web',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Yuly Rey',
          cargo: 'Diseñadora web',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional Santander',
        },
        {
          nombre: 'Fabio Fonseca Arguelles',
          cargo: 'Desarrollador <em>full stack</em>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Carlos Andrés Díaz Pinto',
          cargo: 'Desarrollo <em>Front-end</em>',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional Santander',
        },
        {
          nombre: 'Nelson Iván Vera Briceño',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Zuleidy María Ruíz Torres',
          cargo: 'Producción audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Tolima',
        },
        {
          nombre: 'Wilson Andrés Arenales Cáceres',
          cargo: 'Producción audiovisual',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional Santander',
        },
        {
          nombre: 'Gilberto Junior Rodríguez Rodríguez',
          cargo: 'Producción audiovisual',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional  Santander',
        },
        {
          nombre: 'Camilo Andrés Bolaño Rey',
          cargo: 'Locución',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional Santander',
        },
        {
          nombre: 'Laura Gisselle Murcia Pardo',
          cargo: 'Producción audiovisual',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional Santander',
        },
        {
          nombre: 'Laura Ximena Hurtado Villalba',
          cargo: 'Producción audiovisual',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional Santander',
        },
        {
          nombre: 'Erika Viviana Sandoval Rojas',
          cargo: 'Validación Ilustración',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional Santander',
        },
        {
          nombre: 'Yuli Marcela Gómez Tarazona',
          cargo: 'Validación de diseño y contenido',
          centro:
            'Centro Industrial del Diseño y la Manufactura - Regional Santander',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luis Gabriel Urueta Álvarez',
          cargo: 'Validador y vinculador de recursos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Validadora y vinculadora de recursos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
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
