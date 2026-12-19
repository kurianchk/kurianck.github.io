/** The headline and abstract, followed by one card per professional interest. */
export default {
  name: 'ProfileSummary',
  props: { profile: { type: Object, required: true } },
  template: `
    <h1>{{ profile.headline }}</h1>
    <p class="about">{{ profile.about }}</p>
    <section aria-labelledby="interests-title">
      <h2 id="interests-title" class="section-title">Interests</h2>
      <article v-for="interest in profile.interests" :key="interest.title"
               class="card interest" :data-tone="interest.tone">
        <div>
          <h3>{{ interest.title }}</h3>
          <p>{{ interest.text }}</p>
        </div>
        <ul class="tags">
          <li v-for="tag in interest.tags" :key="tag">{{ tag }}</li>
        </ul>
      </article>
    </section>
  `,
};
