/**
 * Producto · Alün (ronda 06-12-2026).
 *
 * Producto nuevo. Fuente única: ficha técnica en texto enviada por la
 * clienta ("FICHA TÉCNICA: ESTUFA A PELLETS ALÜN"). Los datos van tal cual;
 * no se inventa nada que la ficha no diga:
 *   - Sin precio en la ficha → `consultar`.
 *   - Sin peso → `medidas: null`, alto/frente/fondo como especificaciones.
 *   - No dice qué incluye (kit de caños, controlador) → listas vacías.
 *   - Sin plazo de entrega → `null`.
 *
 * `borrador: true` hasta que lleguen las fotos (`producto-alun-1.jpg`…).
 * Al recibirlas: copiarlas a `content/images/`, ajustar `imagenes` y pasar a
 * `borrador: false`.
 */

import type { Producto } from '../../lib/contenido/esquemas.ts';

const alun: Producto = {
  slug: 'alun',
  nombre: 'Alün',
  tagline: 'Calefacción ecológica de tiro natural a pellets: 100% libre de electricidad, fabricación chilena.',
  descripcion:
    'La estufa Alün, de fabricación chilena, es un sistema de calefacción a biomasa (pellets) diseñado para brindar calor continuo y eficiente sin depender de la red eléctrica. Gracias a su diseño vertical compacto, su bajo consumo y su potenciador convectivo integrado, distribuye el calor de manera homogénea en el ambiente.\n\n' +
    'Fabricada en acero de alta resistencia con pintura de alta temperatura (hasta 650 °C), incorpora un regulador de tiraje frontal de fácil acceso y un limpiador de ceniza en la parte posterior.\n\n' +
    'Producto nacional, pensado para las exigencias del clima local. Con un consumo promedio de 1 kg de pellets por hora y cero gasto eléctrico, sigue calefaccionando incluso durante cortes de luz, y su frente de solo 26 cm permite instalarla en espacios reducidos sin perder potencia calórica.',
  precio: { tipo: 'consultar' },
  superficieRecomendada: { min: 40, max: 80 },
  medidas: null,
  especificaciones: [
    { etiqueta: 'Origen', valor: 'Fabricación chilena' },
    { etiqueta: 'Combustible', valor: 'Biomasa (pellets de madera)' },
    { etiqueta: 'Funcionamiento', valor: '100% mecánico, sin electricidad (tiro natural)' },
    { etiqueta: 'Rango de calefacción', valor: '40 a 80 m² (según aislación térmica de la vivienda)' },
    { etiqueta: 'Consumo promedio', valor: '1 kg/hora' },
    { etiqueta: 'Capacidad de tolva', valor: '9 kg' },
    { etiqueta: 'Autonomía', valor: 'Entre 5 y 12 horas continuas por carga (según regulación de tiraje)' },
    { etiqueta: 'Salida de humos (cañón)', valor: '3"' },
    { etiqueta: 'Alto', valor: '93 cm' },
    { etiqueta: 'Frente (ancho)', valor: '26 cm' },
    { etiqueta: 'Fondo', valor: '43 cm' },
    { etiqueta: 'Material', valor: 'Acero de alta resistencia' },
    { etiqueta: 'Acabado', valor: 'Pintura de alta temperatura (resistente hasta 650 °C)' },
    { etiqueta: 'Distribución del calor', valor: 'Potenciador convectivo superior y lateral' },
    { etiqueta: 'Control y mantenimiento', valor: 'Regulador de tiraje frontal y limpiador de ceniza posterior' },
  ],
  colores: ['Negro completo', 'Base negra con aplicaciones en rojo', 'Base negra con aplicaciones en blanco'],
  plazoEntrega: null,
  incluye: [],
  noIncluye: [],
  imagenes: [{ archivo: 'producto-alun-1.jpg', alt: 'Estufa a pellets Alün' }],
  requiereControlador: false,
  usaCondicionesEstandar: true,
  destacado: false,
  orden: 5,
  borrador: true,
};

export default alun;
