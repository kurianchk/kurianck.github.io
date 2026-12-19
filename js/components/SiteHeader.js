import ThemeToggle from './ThemeToggle.js';

/** The bar that stays at the top of the page. */
export default {
  name: 'SiteHeader',
  components: { ThemeToggle },
  props: { profile: { type: Object, required: true } },
  template: `
    <header class="bar">
      <div class="bar__inner">
        <a class="bar__name" href="#top">{{ profile.name }}</a>
        <nav aria-label="Profiles">
          <a v-for="link in profile.links" :key="link.url" :href="link.url">{{ link.label }}</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  `,
};
