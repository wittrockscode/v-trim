<template lang="pug">
.video-upload
  h2 Video Upload Component
  input(type="file" accept="video/*" @change="handleFileUpload")
</template>

<script setup lang="ts">
import { useVideo } from '@/composables/useVideo';

const { createVideo } = useVideo();

const handleFileUpload = async (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    const file = target.files[0];
    await createVideo(file);
  }
};
</script>

<style scoped>
</style>