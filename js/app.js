import { createApp } from 'vue';
import SiteHeader from './components/SiteHeader.js';
import VideoEntry from './components/VideoEntry.js';
import { profile, videos } from './data/videos.js';

createApp({
  components: { SiteHeader, VideoEntry },
  setup: () => ({ profile, videos }),
  template: `
    <SiteHeader :profile="profile" />
    <main>
      <VideoEntry v-for="video in videos" :key="video.id" :video="video" />
    </main>
    <footer class="site-footer">
      <a :href="profile.youtube">All videos on YouTube</a>
      <a :href="profile.linkedin">LinkedIn</a>
    </footer>
  `,
}).mount('#app');
