import { del } from '@vercel/blob';

import { parseStorefrontFiltersFromSearchParams } from '@/lib/validation';
import { FieldOutputTypes } from '@/prisma/contract';
import { db } from '@/prisma/db';
import { Category } from '@/prisma/enums';
import { Product, type ProductSort } from '@/types/product';

type DbProduct = FieldOutputTypes['__unbound__']['Product'];

export function toAppProduct(product: DbProduct): Product {
  return {
    id: String(product.id),
    name: product.name,
    description: product.description,
    priceCents: product.priceCents,
    currency: product.currency,
    category: product.category,
    stock: product.stock,
    imageUrls: [...product.imageUrls],
    isActive: product.isActive,
    priceId: product.priceId,
    productId: product.productId,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
}

export type GetStorefrontProductsFilters = {
  category?: Category | 'all';
  sort?: ProductSort;
};

export async function getStorefrontProducts(
  _filters: GetStorefrontProductsFilters = {},
): Promise<Product[]> {
  const products = await db.orm.products.all();
  return products.map(toAppProduct);
}

export async function getAllProducts(): Promise<Product[]> {
  const products = await db.orm.products.all();
  return products.map(toAppProduct);
}

export async function getProductById(id: string): Promise<Product | null> {
  const product = await db.orm.products.where({ id }).first();
  return product ? toAppProduct(product) : null;
}

export async function deleteProduct(id: string): Promise<boolean> {
  const product = await getProductById(id);
  if (!product) {
    return false;
  }

  if (product.imageUrls.length > 0) {
    await del(product.imageUrls);
  }

  await db.orm.products.where({ id }).delete();
  return true;
}

export function parseStorefrontFilters(
  searchParams: Record<string, string | string[] | undefined>,
): { categoryValue: Category | 'all'; sortValue: ProductSort } {
  const { category, sort } =
    parseStorefrontFiltersFromSearchParams(searchParams);

  return { categoryValue: category, sortValue: sort };
}

export async function addProduct(
  product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>,
): Promise<Product | null> {
  const now = new Date();

  const createdProduct = await db.orm.products.create({
    name: product.name,
    description: product.description,
    priceCents: product.priceCents,
    currency: product.currency,
    category: product.category,
    stock: product.stock,
    imageUrls: product.imageUrls,
    isActive: product.isActive,
    priceId: product.priceId,
    productId: product.productId,
    createdAt: now,
    updatedAt: now,
  });

  return toAppProduct(createdProduct);
}
