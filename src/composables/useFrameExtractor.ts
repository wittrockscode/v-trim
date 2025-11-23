export const useFrameExtractor = (url: string) => {
  const canvas = document.createElement("canvas");
  const video = document.createElement('video');
  video.src = url;
  video.crossOrigin = 'anonymous';
  video.preload = 'auto';
  video.muted = true;

  const extractFrameAt = async (time: number) => {
    await video.play().catch(() => { });
    video.pause();

    video.currentTime = time;
    await new Promise((resolve) => {
      video.onseeked = () => {
        resolve(true);
      };
    });

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(video, 0, 0);

    return await createImageBitmap(canvas);
  };

  return {
    extractFrameAt
  };
};