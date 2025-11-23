import { ref, computed, type Ref } from 'vue';

export const useHandleSliding = (max: number, leftHandle: Ref<HTMLInputElement | null>, rightHandle: Ref<HTMLInputElement | null>) => {
  const leftPosition = ref(0);
  const rightPosition = ref(max);
  const leftTimeStamp = computed(() => leftPosition.value);
  const rightTimeStamp = computed(() => rightPosition.value);

  const clamp_left = () => {
    if (leftHandle.value) {
      const leftMax = rightPosition.value - 0.1;
      if (leftPosition.value > leftMax) {
        leftHandle.value.value = leftMax.toString();
        leftPosition.value = leftMax;
      }
    }
  };

  const clamp_right = () => {
    if (rightHandle.value) {
      const rightMin = leftPosition.value + 0.1;
      if (rightPosition.value < rightMin) {
        rightHandle.value.value = rightMin.toString();
        rightPosition.value = rightMin;
      }
    }
  };

  return {
    leftPosition,
    rightPosition,
    leftTimeStamp,
    rightTimeStamp,
    clamp_left,
    clamp_right,
  };
};