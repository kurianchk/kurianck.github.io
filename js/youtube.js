// Small helpers around YouTube links and the YouTube IFrame Player API.

let apiPromise;

/** Loads the player API once, the first time someone plays a video. */
export function loadYouTubeApi() {
  apiPromise ??= new Promise((resolve, reject) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = () => {
      apiPromise = undefined; // allow another try
      script.remove();
      reject(new Error('The YouTube player could not be loaded.'));
    };
    document.head.append(script);
  });
  return apiPromise;
}

export const watchUrl = (id, seconds = 0) =>
  `https://www.youtube.com/watch?v=${id}` + (seconds ? `&t=${seconds}s` : '');

export const thumbnailUrl = (id) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

export const formatTime = (seconds) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
