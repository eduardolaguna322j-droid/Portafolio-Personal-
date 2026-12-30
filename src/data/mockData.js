/**
 * VÉRTICE — Capa de datos mockeados y configuración de tienda.
 *
 * Mantener estos datos separados de la interfaz permite:
 *  1. Editar precios, tallas, categorías o número de WhatsApp sin tocar index.html.
 *  2. Cambiar `useMockData` a `false` y definir `apiEndpoint` cuando exista un backend real.
 */

export const STORE_CONFIG = {
  brandName: 'VÉRTICE',
  currencySymbol: '€',
  currencyCode: 'EUR',
  whatsappNumber: '34600123456', // Número de ejemplo (código país + número sin + ni espacios)
  freeShippingThreshold: 120,
  shippingFee: 6,
  storageKey: 'vertice_cart_v1',

  // Interruptor del modo de datos mockeados
  useMockData: true,
  apiEndpoint: '/api/catalog',
};

export const MOCK_CATEGORIES = [
  { id: 'todos', label: 'Todos' },
  { id: 'camisetas', label: 'Camisetas' },
  { id: 'pantalones', label: 'Pantalones' },
  { id: 'chaquetas', label: 'Chaquetas' },
];

export const MOCK_PRODUCTS = [
  {
    id: 'camiseta-negro',
    sku: 'VRT-CM-001',
    name: 'Camiseta Estructura',
    category: 'camisetas',
    categoryLabel: 'Camiseta',
    fit: 'Slim Fit',
    color: 'Negro mate',
    price: 48,
    weight: '240 gsm',
    composition: '100 % algodón orgánico peinado',
    origin: 'Confeccionada en Portugal',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/vertice_camiseta_negro_1798668646877.jpg',
    alt: 'Camiseta Estructura Slim Fit en color negro mate',
    description:
      'Punto grueso de caída limpia con cuello acanalado doble que conserva su forma lavado tras lavado. Hombro ligeramente ajustado para usar sola o bajo sobrecamisa.',
  },
  {
    id: 'camiseta-hueso',
    sku: 'VRT-CM-002',
    name: 'Camiseta Esencial Ribete',
    category: 'camisetas',
    categoryLabel: 'Camiseta',
    fit: 'Slim Fit',
    color: 'Hueso',
    price: 46,
    weight: '240 gsm',
    composition: '100 % algodón orgánico peinado',
    origin: 'Confeccionada en Portugal',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/vertice_camiseta_hueso_1798668647077.jpg',
    alt: 'Camiseta Esencial Ribete Slim Fit en color hueso',
    description:
      'Versión luminosa en tono hueso sin blanquear. Tejido opaco de alta densidad que define la línea del torso sin adherirse en exceso.',
  },
  {
    id: 'pantalon-carbon',
    sku: 'VRT-PT-003',
    name: 'Pantalón Técnico Pliegue',
    category: 'pantalones',
    categoryLabel: 'Pantalón',
    fit: 'Tapered Slim',
    color: 'Gris carbón',
    price: 98,
    weight: '285 gsm',
    composition: '68 % poliéster reciclado · 28 % viscosa · 4 % elastano',
    origin: 'Confeccionado en España',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/vertice_pantalon_carbon_1798668647511.jpg',
    alt: 'Pantalón Técnico Pliegue Tapered Slim en gris carbón',
    description:
      'Silueta sastre pensada para el ritmo urbano. Raya frontal marcada, resistencia a las arrugas y elasticidad sutil para máxima comodidad todo el día.',
  },
  {
    id: 'pantalon-piedra',
    sku: 'VRT-PT-004',
    name: 'Pantalón Sarga Pinza',
    category: 'pantalones',
    categoryLabel: 'Pantalón',
    fit: 'Tapered Slim',
    color: 'Oliva piedra',
    price: 104,
    weight: '310 gsm',
    composition: '98 % algodón sarga · 2 % elastano',
    origin: 'Confeccionado en España',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/vertice_pantalon_piedra_1798668649059.jpg',
    alt: 'Pantalón Sarga Pinza Tapered Slim en color oliva piedra',
    description:
      'Sarga compacta con pinzas delanteras que aportan espacio natural en la cadera y estrechan de forma limpia hacia el tobillo.',
  },
  {
    id: 'overshirt-negro',
    sku: 'VRT-CH-005',
    name: 'Overshirt Gabardina Estructurada',
    category: 'chaquetas',
    categoryLabel: 'Chaqueta',
    fit: 'Overshirt',
    color: 'Negro mate',
    price: 148,
    weight: '340 gsm',
    composition: '100 % gabardina de algodón cepillado',
    origin: 'Confeccionada en Portugal',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/vertice_overshirt_negro_1798668649309.jpg',
    alt: 'Overshirt Gabardina Estructurada en negro mate',
    description:
      'Nuestra prenda insignia de entretiempo. Dos bolsillos de fuelle frontales, botones de corozo mate al tono y costuras interiores reforzadas.',
  },
  {
    id: 'chaqueta-pizarra',
    sku: 'VRT-CH-006',
    name: 'Overshirt Modular Cepillada',
    category: 'chaquetas',
    categoryLabel: 'Chaqueta',
    fit: 'Overshirt',
    color: 'Gris pizarra',
    price: 156,
    weight: '320 gsm',
    composition: '60 % algodón · 40 % lana merino ligera',
    origin: 'Confeccionada en Portugal',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/vertice_chaqueta_pizarra_1798668647558.jpg',
    alt: 'Overshirt Modular Cepillada en gris pizarra',
    description:
      'Tapeta frontal oculta para un aspecto arquitectónico impecable. Tacto cálido cepillado y bolsillos laterales discretos en costura.',
  },
];

/**
 * Adaptador de carga del catálogo.
 * Devuelve los datos mockeados por defecto o consulta la API real si `useMockData` es `false`.
 * Si la petición remota falla, cae con seguridad en el catálogo mockeado.
 */
export async function loadCatalogData() {
  if (STORE_CONFIG.useMockData) {
    return {
      source: 'mock',
      categories: MOCK_CATEGORIES,
      products: MOCK_PRODUCTS,
    };
  }

  try {
    const response = await fetch(STORE_CONFIG.apiEndpoint);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = await response.json();
    return {
      source: 'api',
      categories: Array.isArray(payload.categories) ? payload.categories : MOCK_CATEGORIES,
      products: Array.isArray(payload.products) ? payload.products : MOCK_PRODUCTS,
    };
  } catch (error) {
    console.warn('No se pudo cargar la API remota; usando catálogo mockeado.', error);
    return {
      source: 'mock',
      categories: MOCK_CATEGORIES,
      products: MOCK_PRODUCTS,
    };
  }
}
