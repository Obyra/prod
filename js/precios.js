/* ============================================================
   OBYRA — Precios publicados
   ------------------------------------------------------------
   ESTE ES EL ÚNICO ARCHIVO QUE HAY QUE TOCAR PARA CAMBIAR PRECIOS.
   Se usa en la pagina /precios/. La principal (OBYRA Pedidos) trae sus
   precios escritos en su propio HTML.
   ============================================================ */

window.OBYRA_PRECIOS = {

  /* Fecha que se muestra al pie de la sección de precios. */
  actualizado: '22/10/2026',

  /* Leyenda impositiva. Brenda es Responsable Monotributo, así que
     NO corresponde "IVA incluido". */
  leyendaFiscal: 'Precios expresados en pesos argentinos. Operación no alcanzada por IVA — Responsable Monotributo.',

  planes: [

    {
      id: 'pedidos',
      etiqueta: 'OBYRA Pedidos',
      nombre: 'Tienda online y panel de pedidos',
      modalidad: 'Comisión sobre ventas',
      /* Escalones del modelo vigente (revisados y cerrados el 22/10/2026).
         El porcentaje del tramo se aplica a TODO lo vendido, no por tramos
         acumulados: asi la factura coincide con la tabla y se explica en una
         frase.

         Tienen que decir lo MISMO que la tabla `escalones_comision` de la
         base, que es la que cobra: esta pagina es lo que el comercio lee
         antes de firmar, y el contrato ({{tabla_comision}}) se escribe solo
         desde esa tabla. */
      monto: '3,90%',
      periodo: 'de lo que vendas por mes',
      detalle: 'Baja a 3,50%, 3%, 2,80% y 1% a medida que vendés más. Sin abono mensual fijo.',
      destacado: true,
      filas: [
        ['Hasta $2.000.000 por mes', '3,90%'],
        ['De $2 a $5 millones', '3,50%'],
        ['De $5 a $10 millones', '3,00%'],
        ['De $10 a $100 millones', '2,80%'],
        ['Más de $100 millones', '1%'],
        ['Puesta en marcha', '$50.000 por única vez'],
        ['Si te la armamos nosotros', 'Se cotiza aparte según tu carta'],
        ['Usuarios incluidos', 'Sin límite dentro del local'],
        ['Actualizaciones', 'Incluidas'],
        ['Soporte', 'Incluido por WhatsApp']
      ],
      cta: { texto: 'Creá tu tienda', href: 'https://pedidos.obyra.com.ar/crear-tienda' }
    },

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
