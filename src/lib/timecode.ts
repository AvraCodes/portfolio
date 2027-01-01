const two = (n: number) => String(Math.floor(n)).padStart(2, "0");

/** Seconds as film time, 60 frames to the second. */
export const timecode = (seconds: number) => `00:00:${two(seconds)}:${two((seconds % 1) * 60)}`;
