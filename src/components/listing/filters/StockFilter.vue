<script setup lang="ts">
  withDefaults(
    defineProps<{
      modelValue?: boolean
    }>(),
    { modelValue: false }
  )

  const emit = defineEmits<{
    (e: 'update:modelValue', value: boolean): void
  }>()
</script>

<template>
  <section class="filter-section">
    <h3>Availability</h3>
    <ul class="filter-list">
      <li>
        <label>
          <input
            type="checkbox"
            :checked="modelValue"
            @change="emit('update:modelValue', !modelValue)"
          />
          In stock
        </label>
      </li>
    </ul>
  </section>
</template>
