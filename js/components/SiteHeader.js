export default {
  name: 'SiteHeader',
  props: { profile: { type: Object, required: true } },
  template: `
    <header class="site-header">
      <h1>{{ profile.name }}</h1>
      <p>{{ profile.headline }}</p>
      <nav aria-label="Profiles">
        <a v-for="link in profile.links" :key="link.url" :href="link.url">{{ link.label }}</a>
      </nav>
    </header>
  `,
};
