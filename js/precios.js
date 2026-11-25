/* ============================================================
   OBYRA — Precios publicados
   ------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE HAY QUE TOCAR PARA CAMBIAR PRECIOS.
   Se usa en la pagina /precios/. La principal (OBYRA Pedidos) trae sus
   precios escritos en su propio HTML.
   ============================================================ */

window.OBYRA_PRECIOS = {

  /* Fecha que se muestra al pie de la sección de precios. */
  actualizado: '19/11/2026',

  /* Leyenda impositiva. Brenda es Responsable Monotributo, así que
     NO corresponde "IVA incluido". */
  leyendaFiscal: 'Precios expresados en pesos argentinos. Operación no alcanzada por IVA — Responsable Monotributo.',

  planes: [

    {
      id: 'pedidos',
      etiqueta: 'OBYRA Pedidos',
      nombre: 'Tienda online y panel de pedidos',
      modalidad: 'Precio fijo por mes, sin comisión por venta',
      /* 19/11/2026, Brenda: plan fijo para los comercios NUEVOS. Los que ya
         estan en comision siguen cobrando como siempre (eso lo decide la
         base, no esta pagina). Los mismos numeros van en la seccion de
         precios de la portada (index.html). */
      monto: '$100.000',
      periodo: 'por mes',
      detalle: 'Los primeros 30 días sin cuota mensual vienen incluidos con la puesta en marcha, desde que se publica tu tienda. Todo incluido, sin comisión por venta.',
      destacado: true,
      filas: [
        ['Puesta en marcha', '$150.000 por única vez'],
        ['La puesta en marcha incluye', 'Te la dejamos armada con tu logo, productos, zonas y Mercado Pago'],
        ['Mensual', '$100.000; los primeros 30 días sin cuota, incluidos con la puesta'],
        ['Ajustes', 'Se acuerdan por escrito con cada comercio'],
        ['Usuarios incluidos', 'Sin límite dentro del local'],
        ['Actualizaciones', 'Incluidas'],
        ['Soporte', 'Por WhatsApp de lunes a viernes, de 9 a 18 hs']
      ],
      cta: { texto: 'Creá tu tienda', href: 'https://pedidos.obyra.com.ar/crear-tienda' }
    },

  ],

  /* Para comparar (Brenda, 19/11/2026). Se dibuja debajo de las tarjetas. */
  comparacion: [
    ['Página a medida', 'desde $1.000.000'],
    ['Sistema a medida', 'desde $3.000.000'],
    ['Apps de delivery', 'entre 20% y 30% de cada venta']
  ]
};

/* ------------------------------------------------------------
   Dibuja las tarjetas dentro de cualquier elemento con
   id="precios-grilla". Si no existe, no hace nada.
   ------------------------------------------------------------ */
(function () {
  'use strict';

  function texto(valor) {
    var span = document.createElement('span');
    span.textContent = valor;
    return span.innerHTML;
  }

  function dibujar() {
    var grilla = document.getElementById('precios-grilla');
    if (!grilla || !window.OBYRA_PRECIOS) return;

    grilla.innerHTML = window.OBYRA_PRECIOS.planes.map(function (plan) {
      var filas = plan.filas.map(function (f) {
        return '<li><dt>' + texto(f[0]) + ':</dt> <dd>' + texto(f[1]) + '</dd></li>';
      }).join('');

      return '' +
        '<article class="plan' + (plan.destacado ? ' plan--destacado' : '') + '" id="plan-' + texto(plan.id) + '">' +
          '<p class="plan__etiqueta">' + texto(plan.etiqueta) + '</p>' +
          '<h3>' + texto(plan.nombre) + '</h3>' +
          '<p class="plan__modalidad">' + texto(plan.modalidad) + '</p>' +
          '<p class="plan__monto"><span class="plan__numero">' + texto(plan.monto) + '</span>' +
            '<span class="plan__periodo">' + texto(plan.periodo) + '</span></p>' +
          '<p class="plan__detalle">' + texto(plan.detalle) + '</p>' +
          '<dl class="plan__lista">' + filas + '</dl>' +
          '<a class="btn btn--primario btn--chico" href="' + texto(plan.cta.href) + '">' + texto(plan.cta.texto) + '</a>' +
        '</article>';
    }).join('');

    var comp = window.OBYRA_PRECIOS.comparacion;
    if (comp && comp.length) {
      grilla.insertAdjacentHTML('afterend',
        '<section class="plan comparar" aria-labelledby="comparar-titulo">' +
          '<h3 id="comparar-titulo">Para comparar</h3>' +
          '<dl class="plan__lista">' + comp.map(function (f) {
            return '<li><dt>' + texto(f[0]) + ':</dt> <dd>' + texto(f[1]) + '</dd></li>';
          }).join('') + '</dl>' +
        '</section>');
    }

    var nota = document.getElementById('precios-nota');
    if (nota) {
      nota.textContent = window.OBYRA_PRECIOS.leyendaFiscal +
        ' Precios vigentes al ' + window.OBYRA_PRECIOS.actualizado + '.';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', dibujar);
  } else {
    dibujar();
  }
})();
