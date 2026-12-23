# ShopVue

A Vue 3 e-commerce storefront built with Vite, TypeScript, and Vue Router. Includes a home page with a hero slider and a product listing page with URL-synced search, filtering, sorting, and pagination.

## Features

- Home page (`/`) with a Swiper hero slider
- Product listing page (`/listing`) powered by the [DummyJSON Products API](https://dummyjson.com/docs/products)
- URL-synced search, sorting, pagination, and filters (category, brand, price range, rating, and stock status)
- Active filter chips for removing individual filters or clearing all
- Loading skeleton placeholders while fetching products
- Header cart counter updated via add-to-cart actions

## Stack

- [Vue 3](https://vuejs.org/) (Composition API with `<script setup>`)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Vue Router 4](https://router.vuejs.org/)
- [Swiper](https://swiperjs.com/)

## Project setup

```sh
npm install
```

### Development (hot reload)

```sh
npm run dev
```

### Typecheck

```sh
npm run typecheck
```

### Production build

```sh
npm run build
```

### Preview production build

```sh
npm run preview
```

## Project structure

```
src/
  App.vue
  main.ts
  env.d.ts
  router/
    index.ts
  views/
    HomePage.vue
    ProductListingPage.vue
  components/
    layout/
      AppHeader.vue
      AppFooter.vue
    home/
      HomeSlider.vue
    product/
      ProductCard.vue
    listing/
      ActiveFilterChips.vue
      FilterSidebar.vue
      ProductList.vue
      ProductPagination.vue
      ProductSkeleton.vue
      SortDropdown.vue
      filters/
        FilterCheckboxGroup.vue
        PriceFilter.vue
        RatingFilter.vue
        StockFilter.vue
  composables/
    useFilterFacets.ts
    useListingQuery.ts
    useProductList.ts
  services/
    productService.ts
  utils/
    productFilters.ts
  data/
    listing.ts
  assets/
    main.css
    css/
      filters-sidebar.css
      home-slider.css
      product-card.css
      product-list.css
    images/
      socks_blue.jpeg
      socks_green.jpeg
      slider/
        free-shipping.jpg
        new-arrivals.jpg
        summer-sale.jpg
```

## Notes

- Product data is fetched from `https://dummyjson.com` through `src/services/productService.ts`.
- Listing state (search, filters, sort, and page) is synced with URL query parameters via `src/composables/useListingQuery.ts`.
- Multi-category and facet filtering are applied client-side in `src/composables/useProductList.ts` and `src/utils/productFilters.ts`.
