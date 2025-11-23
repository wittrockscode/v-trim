import { ref, type Ref } from 'vue';
import { useDebounceFn } from '@vueuse/core';
import * as MP4Box from 'mp4box';
import type { Video } from './useVideo';
import { DataStream } from 'mp4box';
import { useFrameExtractor } from './useFrameExtractor';

export const useThumbnailScrubbing = (video: Ref<Video>) => {
  const frames = ref<ImageBitmap[]>([]);
  const extracting = ref(false);
  const framesLoaded = ref(false);
  const canvas: Ref<HTMLCanvasElement | null> = ref(null);
  const ctx = ref<CanvasRenderingContext2D | null>(null);
  const loaded = ref(false);

  const { extractFrameAt } = useFrameExtractor(video.value.url);

  const preExtractFrames = async () => {
    if (framesLoaded.value || extracting.value) return;

    extracting.value = true;
    const interval = 0.25;

    for (let t = 0; t < video.value.duration; t += interval) {
      console.log(`Extracting frame at ${t} seconds...`);
      const frame = await extractFrameAt(t);
      frames.value.push(frame);
    }
    extracting.value = false;
    framesLoaded.value = true;
  };

  const frameAtTime = async (time: number) => {
    if (!loaded.value) {
      await preExtractFrames();
    }

    const index = Math.min(Math.floor(time / 0.25), frames.value.length - 1);
    return frames.value[index];
  };

  const load = async (canvasElement: HTMLCanvasElement) => {
    if (!canvasElement) return;
    if (!framesLoaded.value) await preExtractFrames();

    canvas.value = canvasElement;
    ctx.value = canvasElement.getContext('2d');
    loaded.value = true;
  };

  const displayFrameAtTime = useDebounceFn(async (time: number) => {
    if (!ctx.value || !canvas.value) return;

    const frame = await frameAtTime(time);
    if (!frame) return;

    ctx.value.clearRect(0, 0, canvas.value.width, canvas.value.height);
    ctx.value.drawImage(frame, 0, 0, canvas.value.width, canvas.value.height);
  }, 40);

  return {
    frameAtTime,
    load,
    displayFrameAtTime,
  }
};