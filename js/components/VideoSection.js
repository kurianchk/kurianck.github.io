import { ref } from 'vue';
import VideoEntry from './VideoEntry.js';

/** Collapsible list of videos. Closing it removes the players, which stops playback. */
export default {
  name: 'VideoSection',
  components: { VideoEntry },
  props: { videos: { type: Array, required: true } },
  setup: () => ({ open: ref(false) }),
  template: `
    <details class="card videos" data-tone="purple" @toggle="open = $event.target.open">
      <summary><h2>Videos</h2> <span>{{ videos.length }} animations</span></summary>
      <template v-if="open">
        <VideoEntry v-for="video in videos" :key="video.id" :video="video" />
      </template>
    </details>
  `,
};
