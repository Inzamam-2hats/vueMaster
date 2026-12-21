/** Same rule as ProductCard stars: 4.5 → 5, 4.4 → 4 */
export function roundedRating(rating) {
  return Math.round(Number(rating) || 0)
}

/**
 * Does a product pass the active filters?
 * OR within category/brand · AND across groups.
 * excludeGroup = skip that filter (used for facet counts).
 */
export function matchesProduct(product, filters, excludeGroup = null) {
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
    !brands.includes(product.brand)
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
