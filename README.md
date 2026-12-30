# VÉRTICE — Landing E-Commerce Editorial

Tienda urbana **mobile-first** de carga instantánea enfocada en prendas esenciales de patronaje contemporáneo (*Slim Fit*, *Tapered Slim* y *Overshirt*), con flujo de pedido directo por WhatsApp y capa de datos mockeados desacoplada.

---

## Qué problema resuelve

Las marcas independientes de ropa urbana suelen depender de tiendas sobrecargadas, lentas en móvil y con procesos de checkout largos que reducen la conversión. **VÉRTICE** propone una vitrina editorial ligera y sin fricción:

- Permite explorar siluetas, elegir talla y revisar composición técnica en un solo paso.
- Convierte la bolsa de compras en un mensaje estructurado listo para confirmar por WhatsApp, facilitando asesoría de tallas y cierre de ventas sin pasarelas complejas.

## Stack

- **HTML5 semántico** con estructura accesible (`aria-*`, foco visible y soporte de teclado con `Escape`).
- **CSS3 moderno** (variables CSS, Grid/Flexbox, tipografía 3D cinética con `perspective`/`transform`, `tabular-nums` y `prefers-reduced-motion`).
- **JavaScript Vanilla (ES Modules)** para filtros, vista rápida, carrito persistente en `localStorage` e integración de enlace `wa.me`.
- **Vite** para entorno de desarrollo y compilación limpia (`dist/`). Sin frameworks pesados ni librerías de UI externas en la vista de tienda.

## Decisiones de UX

- **Estética editorial clara**: lienzo `#F7F7F5` con acentos en negro mate (`#141413`) y fotografía de estudio unificada para que la textura del tejido sea protagonista.
- **Jerarquía sin ruido**: cabecera fija de 3 zonas (`VÉRTICE`, navegación, `Bolsa`), sin badges ni popups intrusivos.
- **Acción inmediata en tarjeta**: selector de talla inline (`S`, `M`, `L`, `XL`), botón de añadir con confirmación visual y modal de **Vista rápida** con gramaje, composición y origen.
- **Carrito deslizable con incentivo real**: barra de progreso para envío gratuito (`120 €`), steppers de cantidad, cálculo automático de subtotal/total y botón directo a WhatsApp.
- **Resiliencia visual**: fallback tipográfico automático si alguna imagen falla al cargar (`onerror`).

## Modo de datos mockeados

Los datos de prueba y la configuración comercial están completamente separados en [`src/data/mockData.js`](src/data/mockData.js):

```
├── index.html                  # UI, estilos CSS y lógica de interacción
└── src/
    ├── data/
    │   └── mockData.js         # STORE_CONFIG, MOCK_CATEGORIES, MOCK_PRODUCTS y loadCatalogData()
    └── assets/images/          # Fotografías de estudio de las 6 prendas
```

- **Editar el catálogo**: modifica `MOCK_PRODUCTS` (precios, tallas, descripciones, SKU o imágenes) en `src/data/mockData.js`.
- **Configurar tienda / WhatsApp**: ajusta `whatsappNumber`, `freeShippingThreshold` y `shippingFee` dentro de `STORE_CONFIG`.
- **Conectar una API real**: cambia `useMockData: false` y apunta `apiEndpoint` a tu endpoint JSON. Si la llamada falla, `loadCatalogData()` usa los datos mockeados como respaldo seguro.

## Capturas y Demo

- **Demo en vivo**: [Vista previa de desarrollo](https://ais-dev-jzzxm6xgnjfpfmbfouwynt-153746979166.us-east1.run.app) · [Enlace compartido](https://ais-pre-jzzxm6xgnjfpfmbfouwynt-153746979166.us-east1.run.app)

| Overshirt Gabardina Estructurada | Camiseta Estructura Slim Fit | Pantalón Técnico Tapered Slim |
| :---: | :---: | :---: |
| ![Overshirt Gabardina](src/assets/images/vertice_overshirt_negro_1798668649309.jpg) | ![Camiseta Estructura](src/assets/images/vertice_camiseta_negro_1798668646877.jpg) | ![Pantalón Técnico](src/assets/images/vertice_pantalon_carbon_1798668647511.jpg) |

> *Nota: VÉRTICE es una marca ficticia y el número de WhatsApp (`+34 600 123 456`) es un dato de demostración.*
