<template lang="pug">
.range-slider-wrapper
  .sliders-control
    .from-slider
      input(
        id="left-handle"
        type="range"
        min="0"
        :max="duration"
        step="0.1"
        v-model.number="leftPosition"
        ref="leftHandle"
        @input="(e) => { clamp_left(e); $emit('update:startTime', leftPosition); }"
        @change="$emit('update:startTimeValue', leftPosition);"
      )
      span.left-time {{ leftTimeStamp }}
    .to-slider
      input(
        id="right-handle"
        type="range"
        :min="0"
        :max="duration"
        step="0.1"
        v-model.number="rightPosition"
        ref="rightHandle"
        @input="(e) => { clamp_right(e); $emit('update:endTime', rightPosition); }"
        @change="$emit('update:endTimeValue', rightPosition);"
      )
      span.right-time {{ rightTimeStamp }}
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useHandleSliding } from '@/composables/useHandleSliding';
defineEmits<{
  (e: 'update:startTime', value: number): void;
  (e: 'update:endTime', value: number): void;
  (e: 'update:startTimeValue', value: number): void;
  (e: 'update:endTimeValue', value: number): void;
}>();
const props = defineProps<{
  duration: number;
}>();
const leftHandle = ref<HTMLInputElement | null>(null);
const rightHandle = ref<HTMLInputElement | null>(null);

const {
  leftPosition,
  rightPosition,
  leftTimeStamp,
  rightTimeStamp,
  clamp_left,
  clamp_right,
} = useHandleSliding(props.duration, leftHandle, rightHandle);

</script>

<style scoped>
.range-slider-wrapper {
  position: relative;
  width: 80vw;
  height: 50px;
}
.sliders-control {
  position: relative;
  width: 100%;
  height: 100%;
}
input[type=range]::-webkit-slider-thumb {
  -webkit-appearance: none;
  pointer-events: all;
  width: 24px;
  height: 24px;
  background-color: var(--primary);
  border-radius: 50%;
  box-shadow: 0 0 0 1px var(--background);
  cursor: pointer;
}

input[type=range]::-moz-range-thumb {
  -webkit-appearance: none;
  pointer-events: all;
  width: 24px;
  height: 24px;
  background-color: var(--primary);
  border-radius: 50%;
  box-shadow: 0 0 0 1px var(--background);
  cursor: pointer;  
}

input[type=range]::-webkit-slider-thumb:hover {
  background: var(--primary-highlight);
}

input[type=range]::-webkit-slider-thumb:active {
  box-shadow: inset 0 0 3px var(--overlay-primary), 0 0 9px var(--overlay-primary);
  -webkit-box-shadow: inset 0 0 3px var(--overlay-primary), 0 0 9px var(--overlay-primary);
}

input[type="range"] {
  -webkit-appearance: none; 
  appearance: none;
  height: 3px;
  width: 100%;
  position: absolute;
  background-color: var(--overlay-primary);
  pointer-events: none;
}

#left-handle {
  height: 0;
  z-index: 1;
  position: absolute;
  top: 2px;
}

#right-handle {
  height: 3px;
  z-index: 2;
}

.left-time {
  position: absolute;
  top: 30px;
  left: 0;
  font-size: 14px;
  color: var(--text-alt);
}

.right-time {
  position: absolute;
  top: 30px;
  right: 0;
  font-size: 14px;
  color: var(--text-alt);
}
</style>