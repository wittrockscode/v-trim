import { ref } from 'vue';
import { FFmpeg, type FileData } from '@ffmpeg/ffmpeg';

let instance: FFmpeg | null = null;

export const useFfmpeg = () => {
  const getInstance = async () => {
    if (!instance) {
      const ffmpeg = new FFmpeg();
      await ffmpeg.load();
      instance = ffmpeg;
    }
    return instance;
  };

  const readFile = async (path: string) => {
    const ffmpeg = await getInstance();
    return ffmpeg.readFile(path);
  };

  const writeFile = async (path: string, file: File) => {
    const ffmpeg = await getInstance();
    const arrayBuffer = await file.arrayBuffer();
    ffmpeg.writeFile(path, new Uint8Array(arrayBuffer));
  };

  const run = async (args: string[]) => {
    const ffmpeg = await getInstance();

    console.log('Running FFmpeg with args:', args);

    await ffmpeg.exec(args);
  };

  const trimVideo = async (
    inputName: string,
    outputName: string,
    start: number,
    end: number
  ) => {
    console.log(`Trimming video from ${start} to ${end}`);
    console.log(`Input: ${inputName}, Output: ${outputName}`);
    await run([
      "-ss", `${start}`,
      "-to", `${end}`,
      "-i", inputName,
      "-c", "copy",
      outputName
    ]);
  };

  const downloadVideo = (data: FileData, filename: string) => {
    if (typeof data === 'string') {
      console.log(data);
      return;
    }
    const buffer = new Uint8Array(data);
    const blob = new Blob([buffer], { type: 'video/mp4' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return {
    getInstance,
    readFile,
    writeFile,
    run,
    trimVideo,
    downloadVideo,
  };
};