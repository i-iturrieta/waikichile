/**
 * Producto · Alün — antes "Mini Nahuen" (renombrada el 07-12-2026).
 *
 * La clienta: *"la Mini Nahuen ahora es Alün"*. Es el mismo equipo con
 * ficha nueva ("FICHA TÉCNICA: ESTUFA A PELLETS ALÜN"), que reemplaza los
 * datos de la ficha antigua: 93 × 26 × 43 cm (antes 90 × 26 × 40), 40–80 m²
 * (antes 20–50), tolva 9 kg (antes 9,5), autonomía 5–12 h (antes 8–12),
 * solo pellets (antes "pellets o briquetas"); se elimina la potencia dudosa
 * "6,5 kl calorías" y se suma el color negro con blanco. Ignacio confirmó:
 * las fotos de la Mini Nahuen sirven (pasan a `producto-alun-1/-2.jpg`) y
 * **el precio queda igual** ($790.000 con kit de caños y controlador manual).
 * La foto de la ficha antigua (`producto-mini-nahuen-3.jpg`) se borró: tenía
 * el nombre y las medidas viejas. `/productos/mini-nahuen/` redirige aquí
 * (`public/_redirects`).
 *
 * ⚠️ 40–80 m² es el mismo rango publicado para Nahuen grande. Viene así en la
 * ficha; queda pendiente que la clienta lo confirme.
 *
 * Historia de la ficha anterior (Mini Nahuen), conservada:
 *
 * Producto · Mini Nahuen (ronda de revisión 01-09-2026).
 *
 * Producto nuevo, no existía en el catálogo hasta ahora. Fuente única:
 * la clienta envió una ficha técnica fotografiada (imagen "FICHA TÉCNICA:
 * MINI NAHUEN") más 2 fotos reales del equipo instalado
 * (`producto-mini-nahuen-1.jpg`, `-2.jpg`, copiadas de las fotos 5 y 7 de
 * la ronda de cambios del 01-09-2026).
 *
 * Ronda de revisión 01-09-2026 (segunda pasada): la propia ficha técnica se
 * suma como `producto-mini-nahuen-3.jpg` — la clienta la reenvió renombrada
 * (`foto-6-usar-incluye-ficha-tecnica-nahuen.jpeg`) para que no se volviera a
 * omitir del banco de fotos. Hasta ahora solo se había usado como fuente de
 * datos (ver transcripción abajo), no como imagen de la galería.
 *
 * Transcripción literal de la ficha:
 *   - Potencia: "6.5 kl calorías" — así lo dice la ficha; probablemente un
 *     error de tipeo (¿"6,5 kW"? ¿"6,5 kg/h"?) pero ARCHITECTURE.md §1.6
 *     prohíbe inventar/corregir datos de la clienta sin confirmar. Se deja
 *     literal en `especificaciones` — pendiente de que Ignacio confirme el
 *     valor correcto con la clienta.
 *   - Valor: "$790.000 con kit de cañaños y controlador MANUAL, para casa
 *     de $875.000 si desean el controlador automático" (la ficha tiene un
 *     salto de línea raro ahí, se interpreta como dos configuraciones de
 *     precio, no dos productos). A diferencia de Waiki/Chakay/Nahuen, acá
 *     el kit de caños SÍ viene incluido en el valor base — por eso
 *     `noIncluye` queda vacío.
 *   - No hay peso documentado (igual que Nahuen grande) → `medidas: null`,
 *     ancho/alto/fondo como especificaciones sueltas.
 *
 * PRECIO: $790.000 IVA INCLUIDO. Se publicó, se revirtió el mismo día y se
 * volvió a publicar — todo el 08-09-2026. Vale la historia completa, porque
 * es el dato más discutido de esta codebase y recién ahora está cerrado:
 *
 *   1. Se publicó tras el mensaje de la clienta ("la mini Nahuen también
 *      está con precio"), tomando la configuración con controlador MANUAL.
 *   2. Se revirtió a `consultar` horas después, por un motivo serio:
 *      **$790.000 es exactamente el monto que una fuente fechada le da a la
 *      Nahuen GRANDE.** En `contenido-rescatado/DATOS-ESTRUCTURADOS.md`
 *      ("Producto · Nahuen", página del 07-02-2025) viene en la misma tabla
 *      que las medidas 50 × 93 × 32 cm y los 40 a 70 m², que son
 *      inequívocamente los del equipo grande. Dos productos con el mismo
 *      monto es la forma que tiene un dato arrastrado de una ficha a otra, y
 *      no había cómo saber cuál de los dos estaba mal.
 *   3. Se volvió a publicar con el detalle que aportó Ignacio el 08-09-2026:
 *      *"la mini-nahuen vale 790.000, pero sí incluye el kit de caño y el
 *      regulador manual. La nahuen normal no."*
 *   4. Y el cierre, poco después, sobre el otro equipo: *"la nahuen normal
 *      vale 790.000 a secas, pero no incluye nada"*.
 *
 * **La colisión nunca existió: los dos equipos valen lo mismo.** Lo que los
 * diferencia es qué trae cada uno por ese precio. La premisa que sostuvo dos
 * rondas de análisis —"no pueden valer lo mismo, uno de los dos datos está
 * arrastrado"— era falsa, y por eso conviene dejarla escrita: era razonable y
 * era incorrecta. Ninguna de las dos fuentes estaba equivocada.
 *
 * Lo que sí resultó decisivo fue el detalle, no el monto:
 *
 *   - La ficha nunca dijo "$790.000" a secas: decía "con kit de cañaños y
 *     controlador MANUAL", mientras que la Nahuen a $790.000 **no incluía kit
 *     ni instalación**. Ese contraste —anotado en su momento como "indicio
 *     para no descartar la ficha"— era en realidad la explicación entera.
 *   - El **controlador manual existe**, y como accesorio aparte
 *     (`content/accesorios/controlador-de-presion-manual.ts`, 08-09-2026).
 *     Hasta ese día se creía que había un solo controlador, lo que dejaba la
 *     mención de la ficha en el aire; ahora encaja.
 *   - Y por lo mismo encajan los **$875.000 "si desean el controlador
 *     automático"** que se leen en la foto de la ficha, publicada en la
 *     galería a pedido de la clienta: describen una configuración de un
 *     producto que sí existe
 *     (`content/accesorios/controlador-de-presion-automatico.ts`). Dejan de
 *     ser un dato huérfano visible para cualquiera que amplíe la imagen.
 *
 * **Los dos equipos valen $790.000 y se diferencian por lo que traen**, que
 * es lo que este archivo dice desde el principio y lo que Ignacio confirmó
 * dos veces: *"la mini sí que trae el controlador manual y el kit de tubos"*
 * (09-09-2026). Este trae kit de caños y controlador manual; la Nahuen grande
 * no trae nada.
 *
 * ⚠️ El precio de `nahuen.ts` se movió cuatro veces en 24 horas —incluido un
 * retiro el 09-09 por una corrección que Ignacio después retiró él mismo
 * (*"fue un error inexistente"*)— y terminó donde estaba. La secuencia
 * completa, con lo que hay que aprender de ella, está en la cabecera de
 * `content/productos/nahuen.ts`. **Este monto no se toca sin una fuente
 * nueva.**
 *
 * ✅ `incluyeIva: true` reconfirmado el 09-09-2026: *"todos los precios con
 * IVA"*.
 *
 * `incluyeIva: true` **ya no es inferencia**: el 08-09-2026 el dueño escribió
 * *"faltaría el precio $790.000 IVA incluído. Este equipo se debe solicitar
 * al fono WhatsApp de la empresa con una reserva del 30% y el saldo
 * coordinarlo con el área de Venta"*. Ese mensaje decía "aca" sin nombrar el
 * equipo, y por eso no alcanzaba por sí solo; con el equipo ya identificado,
 * aporta las tres cosas: monto, IVA y condiciones de compra (que son las
 * estándar, `usaCondicionesEstandar: true`).
 *
 * `incluye` nombra el controlador **manual** desde el 08-09-2026, no
 * "Controlador de presión" a secas: desde que son dos accesorios distintos,
 * decirlo a secas sería ambiguo, y la ficha de la clienta especifica cuál.
 *
 * Colores: se infieren de las 2 fotos reales (una unidad negra entera, una
 * mixta negro y rojo) — no vienen listados en la ficha técnica.
 *
 * `plazoEntrega: null` — no documentado, no se inventa.
 */

import type { Producto } from '../../lib/contenido/esquemas.ts';

const alun: Producto = {
  slug: 'alun',
  nombre: 'Alün',
  tagline: 'Calefacción ecológica de tiro natural a pellets: 100% libre de electricidad, fabricación chilena.',
  descripcion:
    'La estufa Alün, de fabricación chilena, es un sistema de calefacción a biomasa (pellets) diseñado para brindar calor continuo y eficiente sin depender de la red eléctrica. Gracias a su diseño vertical compacto, su bajo consumo y su potenciador convectivo integrado, distribuye el calor de manera homogénea en el ambiente.\n\n' +
    'Fabricada en acero de alta resistencia con pintura de alta temperatura (hasta 650 °C), incorpora un regulador de tiraje frontal de fácil acceso y un limpiador de ceniza en la parte posterior.\n\n' +
    'Producto nacional, pensado para las exigencias del clima local. Con un consumo promedio de 1 kg de pellets por hora y cero gasto eléctrico, sigue calefaccionando incluso durante cortes de luz, y su frente de solo 26 cm permite instalarla en espacios reducidos sin perder potencia calórica.\n\n' +
    'El valor incluye el kit de caños y el controlador de presión manual, que en los demás equipos se cotizan aparte.',
  // $790.000 IVA incluido, con kit de caños y controlador manual — el precio
  // de la Mini Nahuen se mantiene tras el cambio de nombre (Ignacio,
  // 07-12-2026). Ver la historia en la cabecera.
  precio: { tipo: 'fijo', monto: 790000, incluyeIva: true },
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
  incluye: ['Kit de caños', 'Controlador de presión manual'],
  noIncluye: [],
  imagenes: [
    { archivo: 'producto-alun-3.jpg', alt: 'Estufa Alün negra con aplicaciones en blanco, encendida en un living luminoso' },
    { archivo: 'producto-alun-4.jpg', alt: 'Estufa Alün negra, encendida en un living con muro de madera' },
    { archivo: 'producto-alun-1.jpg', alt: 'Estufa Alün negra con aplicaciones en rojo, instalada y encendida junto a un sillón' },
    { archivo: 'producto-alun-2.jpg', alt: 'Estufa Alün negra, instalada y encendida, con un gato sentado junto al equipo' },
  ],
  // Ronda 07-12-2026: 2 imágenes nuevas de la clienta (`-3`, `-4`) y un
  // video del equipo (WhatsApp 28-11-2026, recomprimido).
  videos: [
    { tipo: 'video', archivo: '/medios/alun-recorrido.mp4', titulo: 'La Alün por dentro: puerta, regulador y limpiador de ceniza', poster: '/medios/portada-alun-recorrido.jpg', duracion: '1:21' },
  ],
  requiereControlador: false,
  usaCondicionesEstandar: true,
  destacado: true,
  orden: 4,
  borrador: false,
};

export default alun;
