import { ref } from 'vue';
import VideoPlayer from './VideoPlayer.js';
import ChapterList from './ChapterList.js';

/** One video: the player, its description, and the linked bullet points. */
export default {
  name: 'VideoEntry',
  components: { VideoPlayer, ChapterList },
  props: { video: { type: Object, required: true } },
  setup() {
    const player = ref(null);
    const time = ref(null); // null until the video has been played
    return { player, time };
  },
  template: `
    <article class="video" :aria-labelledby="'title-' + video.id">
      <div class="video__main">
        <VideoPlayer ref="player" :id="video.id" :title="video.title" @time="time = $event" />
        <h2 :id="'title-' + video.id">{{ video.title }}</h2>
        <p>{{ video.summary }}</p>
      </div>
      <ChapterList :video-id="video.id" :chapters="video.chapters" :time="time" @select="player.playFrom($event)" />
    </article>
  `,
};
