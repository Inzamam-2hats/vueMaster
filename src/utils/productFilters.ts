/** Shape of a product returned by DummyJSON. */
export interface Product {
  id: number
  title: string
  category: string
  brand?: string
  price: number
  discountPercentage?: number
  rating: number
  stock: number
  thumbnail?: string
  images?: string[]
}

/** Active filter values from the URL. */
export interface ProductFilters {
  search?: string
  categories?: string[]
  brands?: string[]
  minPrice?: number
  maxPrice: number
  minRating?: number | null
  inStockOnly?: boolean
}

/** Filter group name that can be skipped when computing facet counts. */
export type FilterGroup =
  | 'search'
  | 'category'
  | 'brand'
  | 'price'
  | 'rating'
  | 'stock'

/** Same rule as ProductCard stars: 4.5 → 5, 4.4 → 4 */
export function roundedRating(rating: number | string | null | undefined): number {
  return Math.round(Number(rating) || 0)
}

/**
 * Does a product pass the active filters?
 * OR within category/brand · AND across groups.
 * excludeGroup = skip that filter (used for facet counts).
 */
export function matchesProduct(
  product: Product,
  filters: ProductFilters,
  excludeGroup: FilterGroup | null = null
): boolean {
  const {
    search = '',
    categories = [],
    brands = [],
    minPrice = 0,
    maxPrice,
    minRating = null,
    inStockOnly = false,
  } = filters

  if (excludeGroup !== 'search' && search) {
    const q = search.toLowerCase()
    const hay = `${product.title || ''} ${product.brand || ''}`.toLowerCase()
    if (!hay.includes(q)) return false
  }

  if (
    excludeGroup !== 'category' &&
    categories.length &&
    !categories.includes(product.category)
  ) {
    return false
  }

  if (
    excludeGroup !== 'brand' &&
    brands.length &&
    (!product.brand || !brands.includes(product.brand))
  ) {
    return false
  }

  if (
    excludeGroup !== 'price' &&
    (product.price < minPrice || product.price > maxPrice)
  ) {
    return false
  }

  // Exact star bucket (radio): matches the stars shown on the card
  if (
    excludeGroup !== 'rating' &&
    minRating != null &&
    roundedRating(product.rating) !== minRating
  ) {
    return false
  }

  if (excludeGroup !== 'stock' && inStockOnly && !(product.stock > 0)) {
    return false
  }

  return true
}
