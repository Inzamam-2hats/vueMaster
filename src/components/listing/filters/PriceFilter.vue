<!--
  Price range: one dual slider + Min / Max number boxes.
  Emits { min, max } when the user finishes a change.
-->
<script setup lang="ts">
  import { ref, computed, watch } from 'vue'
  import {
    DEFAULT_MIN_PRICE,
    DEFAULT_MAX_PRICE,
  } from '@/data/listing'

  const props = defineProps<{
    min: number
    max: number
  }>()

  const emit = defineEmits<{
    (e: 'change', range: { min: number; max: number }): void
  }>()

  // Local values while dragging / typing (URL updates on commit)
  const draftMin = ref(props.min)
  const draftMax = ref(props.max)

  watch(
    () => [props.min, props.max],
    ([min, max]) => {
      draftMin.value = min
      draftMax.value = max
    }
  )

  // Blue bar between the two thumbs
  const trackStyle = computed(() => {
    const total = DEFAULT_MAX_PRICE - DEFAULT_MIN_PRICE
    const start = ((draftMin.value - DEFAULT_MIN_PRICE) / total) * 100
    const end = ((draftMax.value - DEFAULT_MIN_PRICE) / total) * 100
    return {
      background: `linear-gradient(
        to right,
        #e5e7eb ${start}%,
        #3b82f6 ${start}%,
        #3b82f6 ${end}%,
        #e5e7eb ${end}%
      )`,
    }
  })

  function commit() {
    let min = Number(draftMin.value)
    let max = Number(draftMax.value)

    if (!Number.isFinite(min)) min = DEFAULT_MIN_PRICE
    if (!Number.isFinite(max)) max = DEFAULT_MAX_PRICE

    // Keep values inside 0 … 2000
    if (min < DEFAULT_MIN_PRICE) min = DEFAULT_MIN_PRICE
    if (max > DEFAULT_MAX_PRICE) max = DEFAULT_MAX_PRICE

    // Min cannot be above max
    if (min > max) {
      const temp = min
      min = max
      max = temp
    }

    draftMin.value = min
    draftMax.value = max
    emit('change', { min, max })
  }
</script>

<template>
  <section class="filter-section">
    <h3>Price Range</h3>

    <!-- Dual thumb slider (two range inputs on one track) -->
    <div class="slider" :style="trackStyle">
      <input
        type="range"
        class="thumb"
        :min="DEFAULT_MIN_PRICE"
        :max="DEFAULT_MAX_PRICE"
        step="10"
        v-model.number="draftMin"
        aria-label="Minimum price"
        @change="commit"
      />
      <input
        type="range"
        class="thumb"
        :min="DEFAULT_MIN_PRICE"
        :max="DEFAULT_MAX_PRICE"
        step="10"
        v-model.number="draftMax"
        aria-label="Maximum price"
        @change="commit"
      />
    </div>

    <!-- Min / Max number boxes -->
    <div class="price-inputs">
      <label class="price-box">
        <span>Min</span>
        <div class="price-box-inner">
          <span class="currency">$</span>
          <input
            type="number"
            :min="DEFAULT_MIN_PRICE"
            :max="DEFAULT_MAX_PRICE"
            step="10"
            v-model.number="draftMin"
            @change="commit"
          />
        </div>
      </label>

      <span class="price-dash">–</span>

      <label class="price-box">
        <span>Max</span>
        <div class="price-box-inner">
          <span class="currency">$</span>
          <input
            type="number"
            :min="DEFAULT_MIN_PRICE"
            :max="DEFAULT_MAX_PRICE"
            step="10"
            v-model.number="draftMax"
            @change="commit"
          />
        </div>
      </label>
    </div>
  </section>
</template>

<style scoped>
  .slider {
    position: relative;
    height: 6px;
    margin: 18px 0 20px;
    border-radius: 999px;
  }

  /* Both thumbs sit on the same track */
  .thumb {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    margin: 0;
    transform: translateY(-100%);
    appearance: none;
    background: none;
    pointer-events: none;
  }

  .thumb::-webkit-slider-thumb {
    appearance: none;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    border: 2px solid #3b82f6;
    background: #fff;
    cursor: pointer;
    pointer-events: auto;
    position: relative;
    z-index: 2;
  }

  .thumb::-moz-range-thumb {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    border: 2px solid #3b82f6;
    background: #fff;
    cursor: pointer;
    pointer-events: auto;
  }

  .thumb::-webkit-slider-runnable-track {
    height: 6px;
    background: transparent;
  }

  .thumb::-moz-range-track {
    height: 6px;
    background: transparent;
  }

  .price-inputs {
    display: flex;
    align-items: end;
    gap: 8px;
  }

  .price-box {
    flex: 1;
    min-width: 0;
  }

  .price-box > span {
    display: block;
    margin-bottom: 4px;
    font-size: 12px;
    color: #9ca3af;
  }

  .price-box-inner {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 8px 10px;
    border: 1px solid #e5e7eb;
    border-radius: 8px;
    background: #fff;
  }

  .currency {
    color: #6b7280;
    font-size: 13px;
  }

  .price-box-inner input {
    width: 100%;
    min-width: 0;
    border: none;
    outline: none;
    font-size: 13px;
    font-family: inherit;
    color: #1f2937;
    background: transparent;
  }

  /* Hide number input arrows */
  .price-box-inner input::-webkit-outer-spin-button,
  .price-box-inner input::-webkit-inner-spin-button {
    appearance: none;
    margin: 0;
  }

  .price-box-inner input[type='number'] {
    appearance: textfield;
  }

  .price-dash {
    padding-bottom: 10px;
    color: #9ca3af;
    font-size: 14px;
  }
</style>
