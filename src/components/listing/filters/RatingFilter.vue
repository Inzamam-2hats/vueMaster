<script setup lang="ts">
  interface RatingOption {
    stars: number
    count: number
  }

  withDefaults(
    defineProps<{
      options?: RatingOption[]
      modelValue?: number | null
    }>(),
    {
      options: () => [],
      modelValue: null,
    }
  )

  const emit = defineEmits<{
    (e: 'update:modelValue', stars: number): void
  }>()
</script>

<template>
  <section class="filter-section">
    <h3>Ratings</h3>
    <ul class="filter-list">
      <li v-for="item in options" :key="item.stars">
        <label>
          <input
            type="radio"
            name="listing-min-rating"
            :value="item.stars"
            :checked="modelValue === item.stars"
            @change="emit('update:modelValue', item.stars)"
          />
          <span class="stars-row" :aria-label="`${item.stars} stars`">
            <span
              v-for="n in 5"
              :key="n"
              :class="{ empty: n > item.stars }"
            >★</span>
          </span>
        </label>
        <span class="count">{{ item.count }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
  .stars-row {
    display: flex;
    align-items: center;
    gap: 2px;
    color: #fbbf24;
  }

  .stars-row .empty {
    color: #d1d5db;
  }
</style>
