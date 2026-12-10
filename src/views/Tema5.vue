<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Seguridad y salud en el trabajo (SST) 
    
    p.mb-3 La Seguridad y Salud en el Trabajo (SST) comprende las acciones orientadas a promover ambientes laborales seguros y saludables, mediante la prevención de accidentes y enfermedades laborales, la identificación de peligros y el control de los riesgos presentes en los entornos de trabajo.
    p.mb-5 A través del siguiente recurso audiovisual, conocerá los aspectos generales de la Seguridad y Salud en el Trabajo, su importancia en las organizaciones y las principales acciones que contribuyen a proteger la salud y la integridad de los trabajadores. Asimismo, podrá reconocer la importancia de la prevención, el autocuidado y la implementación de medidas que favorezcan condiciones de trabajo seguras y saludables.

    figure.mb-5
      .video.mb-2
        iframe(width="560" height="315" src="https://www.youtube.com/embed/87fQFljT7OQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
      figcaption #[strong Video:] Seguridad y salud en el trabajo (SST)
 
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-10.col-md-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src='@/assets/curso/tema5/1.png', alt='')      
      .col-lg-7
        p De acuerdo con la Ley 1562 de 2012, artículo 1.º, la Seguridad y Salud en el Trabajo (SST) se define como la disciplina encargada de prevenir las lesiones y enfermedades causadas por las condiciones de trabajo, así como de proteger y promover la salud de los trabajadores.
        p.mb-0 Su objetivo es mejorar las condiciones y el medio ambiente de trabajo, además de promover y mantener el bienestar físico, mental y social de los trabajadores en todas las ocupaciones.

    .fullwidth-bg.fullwidth-bg--1
    .row.justify-content-center.align-items-center
      .col-xl-10
        .p-4.bgr.z-2
          .row.justify-content-center.align-items-center.bgr
            .col-10.col-md-8.col-lg-4(data-aos="fade-right")
              figure
                img.mb-4.mb-lg-5(src='@/assets/curso/tema5/t5-1.svg', alt='')
            .col-12.col-lg-7(data-aos="fade-left")
              h3 Sistema de Gestión de la Seguridad y Salud en el Trabajo (SG-SST) 
              p.mb-0 El Sistema de Gestión de la Seguridad y Salud en el Trabajo (SG-SST) consiste en el desarrollo de un proceso lógico y por etapas, basado en la mejora continua. Incluye la política, la organización, la planificación, la aplicación, la evaluación, la auditoría y las acciones de mejora, con el propósito de anticipar, reconocer, evaluar y controlar los riesgos que puedan afectar la seguridad y salud en el trabajo.
        .row.mb-5.z-2  
          .col-12.col-lg-12
            div.bgr_caption.my-2.d-flex
              p.my-3.px-3  <b>Nota.</b> Adaptado de la Ley 1562 de 2012, artículo 1.º. Congreso de Colombia..
        .p-3.p-lg-5.bg-color-terciario-t1(data-aos="fade-up").z-2
          .row.justify-content-center.align-items-center
            .col-5.col-sm-2.col-lg-2
              img.mb-4.mg-lg-5(src="@/assets/curso/tema5/t5-38.svg")
            .col
              .row.justify-content-center.align-items-center
                .col-lg-8.mb-3.mb-lg-0
                  p.mb-0 Para ampliar la información sobre los #[strong decretos que reglamentan y definen los alcances de los Sistemas de Gestión de Seguridad y Salud en el Trabajo], puede visitar el siguiente enlace. Allí se plantean de forma sencilla los objetivos y ventajas de este sistema.
                .col-sm-auto.p-lg-4
                  a.boton.bgr_3.me-3.text-white(href="https://www.mintrabajo.gov.co/relaciones-laborales/riesgos-laborales/sistema-de-gestion-de-seguridad-y-salud-en-el-trabajo" target="_blank")
                    span Enlace
                    i.fas.fa-link
        
    separador

    .row.justify-content-center
      .col
        #t_5_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
          h2 5.1 Factores de riesgos SST
    
    .row.justify-content-center.align-items-center.mb-5
      .col-10.col-md-6.col-lg-2
        figure
          img.mb-4.mb-lg-0(src='@/assets/curso/tema5/2.png', alt='')
      .col-lg-8
        p.mb-0 Los componentes de los factores de riesgo de trabajo son condiciones, propiedades o exposiciones que generen cualquier mal o afectación a la salud del trabajador. Se necesita detectar qué tipo de peligro (físicos, químicos, biológicos, ergonómicos, psicosociales o ambientales) se registra en las compañías, para que se evite la ocurrencia de accidentes, incidentes y enfermedades laborales. La Resolución 2646 de 2008 busca mantener y conservar la salud física de los colaboradores, prevenir accidentes y situaciones que puedan poner en riesgo al trabajador.

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-10
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 8.
          span Factores de riesgo
        img.mb-2.d-sm-none(data-aos="fade-up", src="@/assets/curso/tema5/t5-2-mob.svg", alt="Los factores de riesgo son: mecánicos, químicos, eléctricos, físico-químicos, biológicos, públicos, psicosociales, ambientales, ergonómicos.")
        img.mb-2.d-none.d-sm-block(data-aos="fade-up", src="@/assets/curso/tema5/t5-2.svg", alt="Los factores de riesgo son: mecánicos, químicos, eléctricos, físico-químicos, biológicos, públicos, psicosociales, ambientales, ergonómicos.")
    
    .row.justify-center
      .col-12.col-xl-10(data-aos="zoom-in-down")
        AcordionA.mb-5(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")
          .row(titulo="Riesgos mecánicos/locativos")
            .col-md-12.px-5
              p Condiciones inseguras de instalaciones, falta de señalización, superficies de trabajo defectuosas o manejo de maquinaria sin protección.
          .row(titulo="Riesgos químicos")
            .col-md-12.px-5
              p Se producen por procesos químicos y por el medio ambiente. Ejemplos claros son los polvos (orgánicos e inorgánicos), las fibras, los líquidos (nieblas o aerosoles), los gases o vapores, los humos metálicos o no metálicos y las partículas. Enfermedades como las alergias, la asfixia o los virus se producen por inhalación, absorción o ingestión. Debemos protegernos con mascarillas, guantes y delimitar la zona de trabajo.
          .row(titulo="Riesgos eléctricos")
            .col-md-12.px-5
              p Los factores de riesgo eléctrico en salud ocupacional incluyen el contacto directo/indirecto con partes energizadas, equipos defectuosos, falta de mantenimiento, arcos eléctricos y sobrecargas.
          .row(titulo="Riesgos físicos")
            .col-md-12.px-5
              p Es una sensación auditiva generalmente desagradable. Cuando oímos un ruido, primero lo escuchamos a través del oído externo; luego la onda es recibida por el oído medio, que es donde se encuentra el tímpano. Posteriormente, la señal pasa por una cadena de huesecillos y es recibida por el cerebro a través de las células ciliadas. Cuando el ruido es muy fuerte, las células ciliadas se activan y se corre el riesgo de perder la audición. Debemos protegernos con todas las medidas de seguridad posibles; los tipos de ruido pueden ser de impacto, intermitentes y continuos. Las vibraciones pueden ser segmentarias o de todo el cuerpo, dependiendo de la herramienta utilizada, pueden afectar a la columna vertebral, al sistema digestivo e incluso provocar dolores de cabeza. Los reflejos, las sombras, la fatiga y el deslumbramiento son factores producidos por la iluminación, que pueden ser visibles y causar lesiones por deficiencia o exceso. Estos elementos pueden provocar un accidente, por lo que es necesario controlar el tipo de lámparas y respetar los niveles de luz adecuados.
              p.mb-0 La temperatura y la humedad del ambiente, si son excesivamente altas o bajas, pueden producir efectos adversos en las personas. Los valores ideales en el trabajo son 21 °C y 50 % de humedad. Las radiaciones ionizantes son ondas electromagnéticas que alteran el estado físico sin ser percibidas en el ambiente; se conocen como rayos X, gamma, beta y alfa. Los efectos son graves a largo plazo, por eso es necesario limitar las ondas y tener un control médico. Y las radiaciones no ionizantes, como el láser, los rayos UV, los infrarrojos, la radioterapia o las microondas, también requieren un control. La presión atmosférica, que puede ser ajustada o normal.
          .row(titulo="Riesgos biológicos")
            .col-md-12.px-5
              p Las enfermedades causadas por virus, bacterias, hongos, parásitos, picaduras, mordeduras, raquitismo y diversos fluidos corporales se deben al contacto con todo tipo de seres vivos o plantas, a través de la sangre, la orina, las heces, el pelo y la leche. Para evitarlos, se recomienda llevar un control de las vacunas y, sobre todo, protegerse con el equipo adecuado.
          .row(titulo="Riesgos públicos")
            .col-md-12.px-5
              p Son situaciones del entorno, violencia o delincuencia que amenazan la integridad física y la vida de los trabajadores en el espacio público. Incluyen robos, atracos, secuestros, atentados, asonadas, manifestaciones y accidentes de tránsito.
          .row(titulo="Riesgos psicosociales")
            .col-md-12.px-5
              p Este riesgo depende de la gestión organizativa, de las características del trabajo y de las características del grupo social; es realmente importante identificar, evaluar e intervenir en todos los aspectos sociodemográficos del empleado: recursos humanos: estilo de dirección, pagos, contratación; aspectos extralaborales: amigos, tiempo libre, familia; individuales: personalidad, absentismo, edad, antecedentes, etc. Algunas manifestaciones pueden ser: estrés, fatiga, monotonía; para prevenirlas es recomendable un compromiso por parte de la dirección para la priorización de los hallazgos. La estabilidad y un buen ambiente nos ayudaran a disminuir estos riesgos.
          .row(titulo="Riesgos ambientales")
            .col-md-12.px-5
              p Son los únicos factores que no podemos controlar. Se manifiestan en la naturaleza lluvias, tormentas, inundaciones, desprendimientos, precipitaciones. Debemos ser previsores y prudentes.
          .row(titulo="Riesgos ergonómicos")
            .col-md-12.px-5
              p La ergonomía es la ciencia que busca la adaptación integral al puesto de trabajo y al hombre. Los principales factores de riesgo ergonómico son las posturas inadecuadas, que pueden ser prolongadas, mantenidas, forzadas o antigravitatorias; el levantamiento de pesos, los movimientos repetitivos. Pueden provocar daños físicos y molestias.
              p.mb-0 Este tipo de riesgo ofrece cifras relativamente altas, ocupando el 60 % de las enfermedades en los puestos de trabajo y el 25 % se debe a la manipulación de golpes. Al levantar pesos, la espalda debe estar completamente recta y las rodillas dobladas. Si se trata de un trabajo físico, hay que estirar los músculos y las articulaciones antes de empezar para evitar futuras lesiones. Hay que utilizar métodos seguros en todo momento.
    

    .fullwidth-bg.fullwidth-bg--3
    separador

    .row.justify-content-center
      .col
        #t_5_2.titulo-segundo.color-acento-contenido.z-2
          h2 5.2 Manejo y control SST
    
    .row.justify-content-center.mb-5.z-2
      .col-12.col-lg-8.col-xl-7.order-1.order-lg
        p Con el objetivo de conceptualizar y entablar los controles en seguridad y salud en el trabajo, se debe tener en cuenta que la instalación o lugar de trabajo debe estar con el Equipo de Protección Personal (EPP) como primera barrera de estabilidad entre el trabajador y el peligro (lo cual es menos efectivo); es indispensable jerarquizarlos para minimizar de forma más positiva la posibilidad de accidentes y patologías de trabajo (riesgos de trabajo). 
        p El objetivo general en el manejo y control de la identificación de los riesgos y la valoración de los peligros en Estabilidad y Salud en el Trabajo (SST) consiste en comprender los riesgos que tienen la posibilidad de producir en el desarrollo de las ocupaciones, con el objeto de que la organización logre establecer los controles necesarios, al punto de asegurar que cualquier peligro sea aceptable.
        p.mb-4.mb-lg-0 El trabajo preliminar imprescindible para la evaluación de peligros es decidir los procesos y la lista de ocupaciones o situaciones de la operación para juntar la información elemental, incluyendo tareas rutinarias y no rutinarias, ejemplificando de mantenimiento.
      .col-10.col-sm-6.col-lg-4.col-xl-3.mb-3.mb-lg-0.order.order-lg-1(data-aos="fade-right")
        figure.justify-center
          img(src='@/assets/curso/tema5/t5-3.png', alt='', data-aos="fade-left")
 
    .bgr.overflow-hidden.mb-5
      .row.align-items-center.bgr_15
        .col-lg-5
          img.d-none.d-xxl-block(src="@/assets/curso/tema5/3.png", alt="", data-aos="fade-left")
        .col-lg-6
          .p-4
            p La valoración de los peligros es la base para la administración proactiva de seguridad y salud en el trabajo, dirigida por la alta dirección como parte de la administración integral del peligro, con la colaboración y compromiso de todos los niveles de la organización.
            p.mb-0 Independientemente de la dificultad de la valoración de los peligros, esta debe ser un proceso sistemático que garantice el cumplimiento de su propósito.

    .row.justify-content-center.align-items-center.mb-5
      .col-lg-9.col-xl-8
        p Todos los trabajadores tienen que detectar y comunicar a su empleador los riesgos asociados a su actividad gremial. Los empleadores poseen el deber legal de evaluar los peligros derivados de estas ocupaciones laborales.
        p.mb-4.mb-lg-0 La matriz de identificación de riesgos y evaluación de peligros la establece el empresario de acuerdo con las ocupaciones hechas y sus características.
      .col-10.col-lg-3.col-xl-2
        figure
        img(src='@/assets/curso/tema5/4.png', alt='', data-aos="fade-left")

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col
        .titulo-sexto.color-acento-contenido.mb-4
          h5 Figura 9.
          span Tabla tipo matriz de riesgo
        img.mb-2(data-aos="fade-up", src="@/assets/curso/tema5/t5-4.svg", alt="El ejemplo de matriz de identificación de peligros se relaciona: Clasificación, efectos posibles, controles existentes, evaluación del riesgo, medidas de control y riesgo residual.")


    .row.justify-content-center.align-items-center.mb-5
      .col-lg-auto
        img.d-none.d-lg-flex(src="@/assets/curso/tema5/waves.svg", style="max-width: 90px").mx-auto
      .col-lg-9
        p.mb-0 El tamaño en que la identificación de riesgos y evaluación de peligros contenga información válida y priorizada posibilita consumar correctamente destinados a prevenir los accidentes de trabajo y enfermedad general, convirtiéndose en una herramienta natural para conceptualizar la Administración de estabilidad y salud y, por consiguiente, el proyecto y cronograma de ocupaciones del SG-SST.


    .p-3.p-lg-4.bg-color-terciario-t1(data-aos="fade-down").z-2
      .row.align-items-center
        .col-5.col-sm-2
          img.mb-4.mb-lg-0.img120.ms-auto(src="@/assets/curso/tema5/t4-38.svg")
        .col
          .row.justify-content-between.align-items-center
            .col-lg-8.mb-3.mb-sm-0
              h4 Descargue el ejemplo de Matriz de identificación de peligros.
            .col-sm-auto.p-lg-4
              a.boton.bgr_3.me-3.text-white(:href="obtenerLink('downloads/TABLA_TIPO_MATRIZ_DE_RIESGO.xlsx')" target="_blank")
                  span Descargar
                  i.fas.fa-link



</template>

<script>
export default {
  name: 'Tema5',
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
