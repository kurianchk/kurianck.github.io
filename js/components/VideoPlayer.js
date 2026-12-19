import { onBeforeUnmount, ref } from 'vue';
import { loadYouTubeApi, thumbnailUrl, watchUrl } from '../youtube.js';

/** Shows a thumbnail, and swaps in the YouTube player when the video is first played. */
export default {
  name: 'VideoPlayer',
  props: {
    id: { type: String, required: true },
    title: { type: String, required: true },
  },
  emits: ['time'],
  setup(props, { emit, expose }) {
    const frame = ref(null);
    const mount = ref(null);
    const started = ref(false);
    const failed = ref(false);
    let player = null;
    let ready = false;
    let startAt = 0;
    let timer = 0;

    const reportTime = () => emit('time', player.getCurrentTime());

    async function playFrom(seconds) {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      frame.value.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
      startAt = seconds;
      if (ready) {
        player.seekTo(seconds, true);
        player.playVideo();
        emit('time', seconds);
        return;
      }
      if (started.value) return; // still loading: onReady uses the latest startAt

      started.value = true;
      failed.value = false;
      try {
        const YT = await loadYouTubeApi();
        // The API replaces the element it is given, so hand it one Vue doesn't manage.
        const target = document.createElement('div');
        mount.value.append(target);
        player = new YT.Player(target, {
          host: 'https://www.youtube-nocookie.com',
          videoId: props.id,
          playerVars: { playsinline: 1, rel: 0 },
          events: {
            onReady() {
              ready = true;
              player.getIframe().title = props.title;
              player.seekTo(startAt, true);
              player.playVideo();
              emit('time', startAt);
            },
            onStateChange({ data }) {
              clearInterval(timer);
              if (data === YT.PlayerState.PLAYING) timer = setInterval(reportTime, 250);
            },
          },
        });
      } catch {
        started.value = false;
        failed.value = true;
      }
    }

    onBeforeUnmount(() => {
      clearInterval(timer);
      player?.destroy?.();
    });

    expose({ playFrom });
    return { frame, mount, started, failed, playFrom, thumbnailUrl, watchUrl };
  },
  template: `
    <div class="player" ref="frame">
      <div ref="mount" class="player__mount"></div>
      <button v-if="!started" type="button" class="player__poster" :aria-label="'Play ' + title" @click="playFrom(0)">
        <img :src="thumbnailUrl(id)" alt="" width="1280" height="720">
        <span class="player__play" aria-hidden="true">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>
        </span>
      </button>
      <p v-if="failed" class="player__error" role="alert">
        The player didn't load. <a :href="watchUrl(id)">Watch on YouTube</a>
      </p>
    </div>
  `,
};
