import { site } from './site.ts';

export interface ShopProduct {
  id: string;
  name: string;
  description: string;
  image: { src: string; alt: string; width: number; height: number } | null;
  gallery?: readonly { color: string; image: NonNullable<ShopProduct['image']> }[];
  price: { amount: number; currency: string; maxAmount?: number } | null;
  priceVerified: boolean;
  status: 'coming_soon' | 'available' | 'sold-out';
  category: string;
  displayOrder: number;
  productUrl: string | null;
  productUrlVerified: boolean;
  purchaseVerified: boolean;
}

export const shopProducts: readonly ShopProduct[] = [
  {
    id: '34402078',
    name: 'One Mile Bidwell Park Tee',
    description: "Celebrate Chico's One Mile Recreation Area with this colorful youth tee featuring a Bike Bus ride through Bidwell Park.",
    image: { src: '/shop/one-mile-bidwell-park-tee-34402078.jpg', alt: 'White youth tee with the Bike Bus Chico rider crossing a Bidwell Park bridge design.', width: 2048, height: 2048 },
    gallery: [
      { color: 'White', image: { src: '/shop/one-mile-bidwell-park-tee-34402078.jpg', alt: 'White youth tee with the Bike Bus Chico rider crossing a Bidwell Park bridge design.', width: 2048, height: 2048 } },
      { color: 'Royal', image: { src: '/shop/one-mile-bidwell-park-youth-tee-royal-34402078.jpg', alt: 'Royal blue youth tee with the Bike Bus Chico rider crossing a Bidwell Park bridge design.', width: 2048, height: 2048 } },
    ],
    price: { amount: 9.99, currency: 'USD' },
    priceVerified: true,
    status: 'available',
    category: 'Youth T-shirt',
    displayOrder: 1,
    productUrl: 'https://bike-bus-chico.printify.me/product/34402078',
    productUrlVerified: true,
    purchaseVerified: true,
  },
  {
    id: '34402305',
    name: 'Bike Bus Chico Trucker Hat',
    description: 'Show your Bike Bus Chico pride on the school ride and beyond with our classic trucker hat.',
    image: { src: '/shop/bike-bus-chico-trucker-hat-34402305.png', alt: 'Navy and white mesh trucker hat with a white and orange Bike Bus Chico rider and wordmark.', width: 2000, height: 2000 },
    gallery: [
      { color: 'Navy / White', image: { src: '/shop/bike-bus-chico-trucker-hat-34402305.png', alt: 'Navy and white mesh trucker hat with a white and orange Bike Bus Chico rider and wordmark.', width: 2000, height: 2000 } },
      { color: 'Navy', image: { src: '/shop/bike-bus-chico-trucker-hat-navy-34402305.png', alt: 'Navy trucker hat with navy mesh and a white and orange Bike Bus Chico rider and wordmark.', width: 2000, height: 2000 } },
    ],
    price: { amount: 24.99, currency: 'USD' },
    priceVerified: true,
    status: 'available',
    category: 'Hat',
    displayOrder: 2,
    productUrl: 'https://bike-bus-chico.printify.me/product/34402305',
    productUrlVerified: true,
    purchaseVerified: true,
  },
  {
    id: '34402616',
    name: "Bike Bus Chico Bicycle Kid's Crewneck Sweatshirt",
    description: 'A cozy layer for chilly school mornings, featuring our bicycle-inspired Bike Bus Chico wordmark. Available in Sport Grey, Royal and Navy.',
    image: { src: '/shop/bike-bus-crewneck-youth-sport-grey-34402616.jpg', alt: 'Sport Grey youth crewneck sweatshirt with the blue and orange bicycle-shaped Bike Bus Chico wordmark.', width: 2048, height: 2048 },
    gallery: [
      { color: 'Sport Grey', image: { src: '/shop/bike-bus-crewneck-youth-sport-grey-34402616.jpg', alt: 'Sport Grey youth crewneck sweatshirt with the blue and orange bicycle-shaped Bike Bus Chico wordmark.', width: 2048, height: 2048 } },
      { color: 'Royal', image: { src: '/shop/bike-bus-crewneck-youth-royal-34402616.jpg', alt: 'Royal blue youth crewneck with a white bicycle-shaped Bike Bus Chico wordmark and orange saddle.', width: 2048, height: 2048 } },
      { color: 'Navy', image: { src: '/shop/bike-bus-crewneck-youth-navy-34402616.jpg', alt: 'Navy youth crewneck with a white bicycle-shaped Bike Bus Chico wordmark and orange saddle.', width: 2048, height: 2048 } },
    ],
    price: { amount: 21.99, currency: 'USD' },
    priceVerified: true,
    status: 'available',
    category: 'Youth sweatshirt',
    displayOrder: 3,
    productUrl: 'https://bike-bus-chico.printify.me/product/34402616',
    productUrlVerified: true,
    purchaseVerified: true,
  },
  {
    id: '34413817',
    name: 'Bike Bus Chico Retro Ride Tee',
    description: 'Celebrate riding together with retro racing stripes and our signature cyclist graphic.',
    image: { src: '/shop/bike-bus-chico-retro-ride-tee-navy-34413817.jpg', alt: 'True Navy tee with blue and orange retro racing stripes, a cream cyclist and Bike Bus Chico lettering.', width: 2048, height: 2048 },
    gallery: [
      { color: 'True Navy', image: { src: '/shop/bike-bus-chico-retro-ride-tee-navy-34413817.jpg', alt: 'True Navy tee with blue and orange retro racing stripes, a cream cyclist and Bike Bus Chico lettering.', width: 2048, height: 2048 } },
      { color: 'Ivory', image: { src: '/shop/bike-bus-chico-retro-ride-tee-ivory-34413817.jpg', alt: 'Ivory tee with blue and orange retro racing stripes, a navy cyclist and Bike Bus Chico lettering.', width: 2048, height: 2048 } },
    ],
    price: { amount: 16.99, maxAmount: 19.99, currency: 'USD' },
    priceVerified: true,
    status: 'available',
    category: 'T-shirt',
    displayOrder: 4,
    productUrl: 'https://bike-bus-chico.printify.me/product/34413817',
    productUrlVerified: true,
    purchaseVerified: true,
  },
  {
    id: '34621182',
    name: 'Chico Rides Youth Tee - CCDS',
    description: 'Celebrate Chico Country Day School with school-inspired lettering, a colorful bicycle wheel and the Bike Bus Chico logo.',
    image: { src: '/shop/chico-rides-youth-tee-ccds-34621182.jpg', alt: 'Navy youth tee with white CCDS Rides lettering, an orange bicycle wheel and the Bike Bus Chico logo.', width: 2048, height: 2048 },
    price: { amount: 9.99, currency: 'USD' },
    priceVerified: true,
    status: 'available',
    category: 'Youth T-shirt',
    displayOrder: 5,
    productUrl: 'https://bike-bus-chico.printify.me/product/34621182',
    productUrlVerified: true,
    purchaseVerified: true,
  },
  {
    id: '34621292',
    name: 'Chico Rides Youth Tee - Parkview',
    description: 'Celebrate Parkview Elementary with school-inspired lettering, a colorful bicycle wheel and the Bike Bus Chico logo.',
    image: { src: '/shop/chico-rides-youth-tee-parkview-34621292.jpg', alt: 'Forest Green youth tee with white Parkview Rides lettering, a yellow bicycle wheel and the Bike Bus Chico logo.', width: 2048, height: 2048 },
    price: { amount: 9.99, currency: 'USD' },
    priceVerified: true,
    status: 'available',
    category: 'Youth T-shirt',
    displayOrder: 6,
    productUrl: 'https://bike-bus-chico.printify.me/product/34621292',
    productUrlVerified: true,
    purchaseVerified: true,
  },
  {
    id: '37174309',
    name: 'The School Run Kids T-Shirt',
    description: 'Helmets on, backpacks packed! This light blue youth tee features a vintage-inspired cycling illustration in orange and navy, part of our Spring 2027 collection.',
    image: { src: '/shop/the-school-run-kids-tee-light-blue-37174309.jpg', alt: 'Light blue youth tee with an orange and navy vintage-inspired illustration of kids cycling to school.', width: 2048, height: 2048 },
    price: { amount: 9.99, currency: 'USD' },
    priceVerified: true,
    status: 'available',
    category: 'Youth T-shirt',
    displayOrder: 7,
    productUrl: 'https://bike-bus-chico.printify.me/product/37174309',
    productUrlVerified: true,
    purchaseVerified: true,
  },
  {
    id: '37142202',
    name: 'Bike Bus Varsity Crewneck Sweatshirt',
    description: 'A cozy unisex crewneck in Ash with embroidered varsity-inspired Bike Bus Chico lettering, made for crisp school rides and everyday adventures.',
    image: { src: '/shop/bike-bus-varsity-crewneck-ash-37142202.jpg', alt: 'Ash crewneck sweatshirt with embroidered varsity-inspired Bike Bus Chico lettering.', width: 2000, height: 2000 },
    price: { amount: 29.99, maxAmount: 46.24, currency: 'USD' },
    priceVerified: true,
    status: 'available',
    category: 'Sweatshirt',
    displayOrder: 8,
    productUrl: 'https://bike-bus-chico.printify.me/product/37142202',
    productUrlVerified: true,
    purchaseVerified: true,
  },
  {
    id: '37178384',
    name: 'Under the Sycamores Adult T-Shirt',
    description: 'Inspired by downtown Chico’s tree-lined streets, this heavyweight garment-dyed tee features a vintage-style illustration of Bike Bus riders beneath the sycamores.',
    image: { src: '/shop/under-the-sycamores-blue-spruce-37178384.jpg', alt: 'Blue Spruce adult tee with a vintage-inspired illustration of Bike Bus riders on a tree-lined Chico street.', width: 2048, height: 2048 },
    gallery: [
      { color: 'Blue Spruce', image: { src: '/shop/under-the-sycamores-blue-spruce-37178384.jpg', alt: 'Blue Spruce adult tee with a vintage-inspired illustration of Bike Bus riders on a tree-lined Chico street.', width: 2048, height: 2048 } },
      { color: 'Ivory', image: { src: '/shop/under-the-sycamores-ivory-37178384.jpg', alt: 'Ivory adult tee with a vintage-inspired illustration of Bike Bus riders on a tree-lined Chico street.', width: 2048, height: 2048 } },
    ],
    price: { amount: 16.99, maxAmount: 22.93, currency: 'USD' },
    priceVerified: true,
    status: 'available',
    category: 'T-shirt',
    displayOrder: 9,
    productUrl: 'https://bike-bus-chico.printify.me/product/37178384',
    productUrlVerified: true,
    purchaseVerified: true,
  },
];

export class ShopConfigurationError extends Error {
  constructor(field: string) {
    super(`Shop configuration: invalid or missing ${field}. Supply verified product details before rebuilding.`);
    this.name = 'ShopConfigurationError';
  }
}

function nonempty(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function httpsUrl(value: string, field: string): URL {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new ShopConfigurationError(field);
  }
  if (!/^https:\/\/[^/]/i.test(value) || value !== value.trim() || /[\u0000-\u001f\\]/.test(value)
      || url.protocol !== 'https:' || url.username || url.password) {
    throw new ShopConfigurationError(field);
  }
  return url;
}

export function validateShopProducts(products: readonly ShopProduct[]): void {
  const catalog: readonly ShopProduct[] = products;
  if (!Array.isArray(products) || !products.length) throw new ShopConfigurationError('products');
  const ids = new Set<string>();
  const orders = new Set<number>();
  for (const [index, product] of catalog.entries()) {
    const field = `products[${index}]`;
    if (!product || typeof product !== 'object') throw new ShopConfigurationError(field);
    if (!nonempty(product.id) || ids.has(product.id)) throw new ShopConfigurationError(`${field}.id (must be unique)`);
    ids.add(product.id);
    if (!nonempty(product.name)) throw new ShopConfigurationError(`${field}.name`);
    if (!nonempty(product.description)) throw new ShopConfigurationError(`${field}.description`);
    if (!nonempty(product.category)) throw new ShopConfigurationError(`${field}.category`);
    if (!Number.isInteger(product.displayOrder) || product.displayOrder < 1 || orders.has(product.displayOrder)) {
      throw new ShopConfigurationError(`${field}.displayOrder (must be a unique positive integer)`);
    }
    orders.add(product.displayOrder);
    if (!['coming_soon', 'available', 'sold-out'].includes(product.status)) {
      throw new ShopConfigurationError(`${field}.status`);
    }
    if (typeof product.productUrlVerified !== 'boolean' || typeof product.purchaseVerified !== 'boolean'
        || typeof product.priceVerified !== 'boolean') {
      throw new ShopConfigurationError(`${field}.productUrlVerified/purchaseVerified/priceVerified`);
    }
    if (product.image !== null) {
      const image = product.image;
      if (!image || !nonempty(image.src) || !nonempty(image.alt)
          || !Number.isInteger(image.width) || image.width <= 0
          || !Number.isInteger(image.height) || image.height <= 0) {
        throw new ShopConfigurationError(`${field}.image`);
      }
      if (image.src !== image.src.trim() || /[\u0000-\u001f\\]/.test(image.src)) {
        throw new ShopConfigurationError(`${field}.image.src`);
      }
      if (image.src.startsWith('/') && !image.src.startsWith('//') && !image.src.includes('\\')) {
        if (image.src.split('/').some((segment) => segment === '..' || segment === '.')) {
          throw new ShopConfigurationError(`${field}.image.src`);
        }
      } else {
        httpsUrl(image.src, `${field}.image.src`);
      }
    }
    if (product.gallery !== undefined) {
      if (!Array.isArray(product.gallery) || product.gallery.length < 2 || !product.image
          || product.gallery[0]?.image?.src !== product.image.src) {
        throw new ShopConfigurationError(`${field}.gallery (requires featured image first and at least two colors)`);
      }
      const colors = new Set<string>();
      const sources = new Set<string>();
      for (const entry of product.gallery) {
        if (!entry || !nonempty(entry.color) || colors.has(entry.color) || !entry.image
            || sources.has(entry.image.src)) throw new ShopConfigurationError(`${field}.gallery (unique colors and images required)`);
        colors.add(entry.color);
        sources.add(entry.image.src);
        validateShopProducts([{ ...product, gallery: undefined, image: entry.image }]);
      }
    }
    if (product.price !== null) {
      const price = product.price;
      if (!price || typeof price.amount !== 'number' || !Number.isFinite(price.amount)
          || price.amount < 0 || !Intl.supportedValuesOf('currency').includes(price.currency)
          || (price.maxAmount !== undefined && (!Number.isFinite(price.maxAmount) || price.maxAmount < price.amount))) {
        throw new ShopConfigurationError(`${field}.price`);
      }
    }
    if (product.productUrl !== null) {
      if (!nonempty(product.productUrl)) throw new ShopConfigurationError(`${field}.productUrl`);
      const url = httpsUrl(product.productUrl, `${field}.productUrl`);
      if (url.hostname.replace(/^www\./, '').replace(/\.$/, '') === new URL(site.domain).hostname) {
        throw new ShopConfigurationError(`${field}.productUrl (must be an external shop)`);
      }
    }
    if (product.productUrlVerified && !product.productUrl) {
      throw new ShopConfigurationError(`${field}.productUrl (verification requires a supplied URL)`);
    }
    if (product.purchaseVerified && (!product.productUrlVerified || !product.productUrl)) {
      throw new ShopConfigurationError(`${field}.purchaseVerified (requires a verified product URL)`);
    }
    if (product.priceVerified && !product.price) {
      throw new ShopConfigurationError(`${field}.priceVerified (requires a supplied price)`);
    }
    if (product.status === 'available' && !product.image) {
      throw new ShopConfigurationError(`${field} (available products need image)`);
    }
  }
}

export function canPurchaseProduct(product: ShopProduct): boolean {
  return product.status === 'available' && product.purchaseVerified && product.priceVerified && canViewProductDetails(product);
}

export function canViewProductDetails(product: ShopProduct): boolean {
  return product.productUrlVerified && product.productUrl !== null;
}

export function orderShopProducts(products: readonly ShopProduct[]): ShopProduct[] {
  return [...products].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function formatShopPrice(price: NonNullable<ShopProduct['price']>): string {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: price.currency, currencyDisplay: 'symbol',
  }).format(price.amount);
  return price.maxAmount !== undefined && price.maxAmount > price.amount ? `From ${formatted}` : formatted;
}
