<template lang="pug">
.app
  h1 Y2Edit
  VideoUpload(v-if="!video")
  VideoEditor(v-else)
</template>

<script setup lang="ts">
import VideoUpload from '@/components/video-upload.vue';
import VideoEditor from '@/components/video-editor.vue';
import { useVideo } from './composables/useVideo';

const { video } = useVideo();
</script>

<style scoped>
</style>
