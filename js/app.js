import { createApp } from 'vue';
import SiteHeader from './components/SiteHeader.js';
import ProfileSummary from './components/ProfileSummary.js';
import VideoSection from './components/VideoSection.js';
import { profile } from './data/profile.js';
import { videos } from './data/videos.js';

createApp({
  components: { SiteHeader, ProfileSummary, VideoSection },
  setup: () => ({ profile, videos }),
  template: `
    <SiteHeader :profile="profile" />
    <main>
      <ProfileSummary :profile="profile" />
      <VideoSection :videos="videos" />
    </main>
  `,
}).mount('#app');
