import { computed } from 'vue';
import { formatTime, watchUrl } from '../youtube.js';

/**
 * Bullet points that link to moments in a video. A plain click plays that moment
 * on this page; opening the link in a new tab goes to YouTube at the same time.
 */
export default {
  name: 'ChapterList',
  props: {
    videoId: { type: String, required: true },
    chapters: { type: Array, required: true },
    time: { type: Number, default: null },
  },
  emits: ['select'],
  setup(props) {
    const current = computed(() =>
      props.time === null ? -1 : props.chapters.findLastIndex((c) => c.at <= props.time));
    return { current, formatTime, watchUrl };
  },
  template: `
    <ul class="chapters">
      <li v-for="(chapter, i) in chapters" :key="chapter.at" :class="{ 'is-current': i === current }">
        <a :href="watchUrl(videoId, chapter.at)" :aria-current="i === current ? 'true' : null"
           @click.exact.prevent="$emit('select', chapter.at)">
          <span class="chapters__time">{{ formatTime(chapter.at) }}</span>
          <span class="chapters__title">{{ chapter.title }}</span>
        </a>
        <p>{{ chapter.text }}</p>
      </li>
    </ul>
  `,
};
