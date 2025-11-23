import { ref } from 'vue';
import type { Track } from 'mp4box';

export type Video = {
  name: string;
  id: string;
  duration: number;
  start_time: number;
  end_time: number;
  file: File;
  url: string;
  width?: number;
  height?: number;
  videoTrack?: Track;
  audioTrack?: Track;
};

const video = ref<Video | null>(null);
const MAX_HEIGHT = window.innerHeight * 0.7;
const MAX_WIDTH = window.innerWidth * 0.7;

const getMetadata = async (file: File): Promise<{ duration: number; width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const tempVideo = document.createElement('video');
    tempVideo.preload = 'metadata';
    tempVideo.src = url;
    tempVideo.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      resolve({
        duration: tempVideo.duration,
        width: tempVideo.videoWidth,
        height: tempVideo.videoHeight,
      });
    };
    tempVideo.onerror = () => {
      reject('Error loading video metadata');
    };
  });
};

const clampDimensions = (width: number, height: number) => {
  let newWidth = width;
  let newHeight = height;
  if (height > MAX_HEIGHT) {
    const scale = MAX_HEIGHT / height;
    newHeight = MAX_HEIGHT;
    newWidth = width * scale;
  }
  if (width > MAX_WIDTH) {
    const scale = MAX_WIDTH / width;
    newWidth = MAX_WIDTH;
    newHeight = height * scale;
  }
  return { width: newWidth, height: newHeight };
};

export const useVideo = () => {

  const createVideo = async (file: File) => {
    if (!file || file.type.split('/')[0] !== 'video') return;

    const metadata = await getMetadata(file);
    const clampedDimensions = clampDimensions(metadata.width, metadata.height);

    const id = crypto.randomUUID();
    const url = URL.createObjectURL(file);
    const newVideo: Video = {
      name: file.name,
      id,
      duration: metadata.duration,
      start_time: 0,
      end_time: 0,
      file,
      url,
      width: clampedDimensions.width,
      height: clampedDimensions.height,
    };
    video.value = newVideo;
  };

  return {
    video,
    createVideo,
  };
};