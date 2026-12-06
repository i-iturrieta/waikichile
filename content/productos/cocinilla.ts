/**
 * Producto · Cocinilla portátil (ronda 06-12-2026).
 *
 * Producto nuevo. Fuente única: texto de la clienta ("Cocinilla Portátil
 * Waiki – Camping e Interior (Acero)"). Sin precio → `consultar`. No es un
 * equipo de calefacción: `superficieRecomendada: null` y
 * `usaCondicionesEstandar: false` (no se reserva con un 30%).
 * Medidas sin peso → `medidas: null`.
 *
 * `borrador: true` hasta que lleguen las fotos (`producto-cocinilla-1.jpg`…).
 */

import type { Producto } from '../../lib/contenido/esquemas.ts';

const cocinilla: Producto = {
  slug: 'cocinilla',
  nombre: 'Cocinilla portátil',
  tagline: 'Cocinilla de acero a alcohol para camping e interior: compacta, segura y sin electricidad ni cartuchos de gas.',
  descripcion:
    'Disfruta de una fuente de calor práctica, segura y lista para acompañarte en cualquier aventura o reunión en casa. La cocinilla Waiki combina un diseño compacto y artesanal con la máxima resistencia del acero, permitiéndote calentar agua, preparar café, mate o cocinar de forma rápida, limpia y sin depender de electricidad ni cartuchos de gas.\n\n' +
    'Uso dual (interior y exterior): ideal para camping, trekking, días de campo, o para usar en mesa (fondue, mantener teteras o comidas calientes) en espacios ventilados.\n\n' +
    'Combustión limpia y económica: funciona con alcohol de quemar, alcohol etílico o alcohol desnaturalizado, sin generar humo denso ni hollín excesivo.\n\n' +
    'Diseño estable y seguro: sus cuatro patas de acero soldado elevan el quemador para proteger la superficie de apoyo y brindan un soporte firme para ollas, cafeteras o teteras.\n\n' +
    'Ultra compacta y duradera: fabricada íntegramente en acero resistente a altas temperaturas, diseñada para durar años y caber fácilmente en cualquier mochila.\n\n' +
    'Recomendaciones de seguridad: apoyar siempre sobre una superficie plana, estable y resistente al calor. Mantener ventilación adecuada si se utiliza en espacios interiores. Nunca recargar alcohol con la llama encendida o mientras la estructura esté caliente: dejar enfriar completamente antes de volver a llenar el depósito.',
  precio: { tipo: 'consultar' },
  superficieRecomendada: null,
  medidas: null,
  especificaciones: [
    { etiqueta: 'Marca', valor: 'Waiki Chile' },
    { etiqueta: 'Material', valor: 'Acero de alta resistencia térmica' },
    { etiqueta: 'Dimensiones', valor: '10 cm (ancho) × 10 cm (largo) × 15 cm (alto)' },
    { etiqueta: 'Combustibles compatibles', valor: 'Alcohol de quemar, alcohol etílico y alcohol desnaturalizado' },
    { etiqueta: 'Uso recomendado', valor: 'Camping, outdoor e interiores ventilados' },
  ],
  colores: [],
  plazoEntrega: null,
  incluye: [],
  noIncluye: [],
  imagenes: [{ archivo: 'producto-cocinilla-1.jpg', alt: 'Cocinilla portátil Waiki de acero' }],
  requiereControlador: false,
  usaCondicionesEstandar: false,
  destacado: false,
  orden: 6,
  borrador: true,
};

export default cocinilla;
