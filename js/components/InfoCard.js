/** A card with a title, a short text, an optional link, and tags. */
export default {
  name: 'InfoCard',
  props: { item: { type: Object, required: true } },
  template: `
    <article class="card info" :data-tone="item.tone">
      <div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.text }}</p>
        <p v-if="item.link"><a :href="item.link.url">{{ item.link.label }}</a></p>
      </div>
      <ul class="tags">
        <li v-for="tag in item.tags" :key="tag">{{ tag }}</li>
      </ul>
    </article>
  `,
};
