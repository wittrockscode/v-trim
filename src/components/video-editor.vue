<template lang="pug">
.video-editor
  h2 Video Editor Component
  p Video file name: {{ video?.name }}
  canvas(ref="canvas" :width="video.width || 640" :height="video?.height || 360")
  template(v-if="video?.duration > 0")
    RangeSlider(
      :duration="video.duration || 0"
      @update:startTime="displayFrameAtTime"
      @update:endTime="displayFrameAtTime"
      @update:startTimeValue="update_video_start"
      @update:endTimeValue="update_video_end"
    )
    button.export(@click="export_video") Export Video
</template>

<script setup lang="ts">
import { onMounted, ref, type Ref } from 'vue';
import { useVideo } from '@/composables/useVideo';
import { useThumbnailScrubbing } from '@/composables/useThumbnailScrubbing';
import { useFfmpeg } from '@/composables/useFfmpeg';
import type { Video } from '@/composables/useVideo';
import RangeSlider from './video-editor/range-slider.vue';

const { video } = useVideo();
const { load, displayFrameAtTime } = useThumbnailScrubbing(video as Ref<Video>);
const { readFile, writeFile, trimVideo, downloadVideo } = useFfmpeg();

const canvas = ref<HTMLCanvasElement | null>(null);
const outputname = ref("output.mp4");

const export_video = async () => {
  console.log("Exporting video...");
  console.log("Video:", video.value);
  if (!video.value) return;

  await trimVideo(video.value.name, outputname.value, video.value.start_time || 0, video.value.end_time || video.value.duration);
  console.log("Video trimmed.");
  const a = await readFile(outputname.value);
  console.log("Read trimmed video file.");

  downloadVideo(a, outputname.value);
};

const update_video_start = (time: number) => {
  if (video.value) {
    video.value.start_time = time;
    console.log(`Updated video start time to ${time}`);
  }
};

const update_video_end = (time: number) => {
  if (video.value) {
    video.value.end_time = time;
    console.log(`Updated video end time to ${time}`);
  }
};

onMounted(async () => {
  if (video.value) {
    await load(canvas.value as HTMLCanvasElement);
    await writeFile(video.value.name, video.value.file);
    displayFrameAtTime(0);
    const splitName = video.value.name.split('.');
    outputname.value = splitName.slice(0, -1).join('.') + '_trimmed.' + splitName.slice(-1);
  }
});
</script>

<style scoped>
</style>