/** Shared listing defaults (URL + UI). */
export const PAGE_SIZE = 12
export const DEFAULT_MIN_PRICE = 0
export const DEFAULT_MAX_PRICE = 2000

/** What Vue Router can give us for one query key. */
type QueryValue = string | null | (string | null)[] | undefined

/** Normalize Vue Router query value → string[]. */
export function toQueryArray(value: QueryValue): string[] {
  if (value == null || value === '') return []
  return Array.isArray(value) ? value.map(String) : [String(value)]
}

/** home-decoration → Home Decoration */
export function formatCategoryLabel(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
}
