/** The abstract and the list of professional interests. */
export default {
  name: 'ProfileSummary',
  props: { profile: { type: Object, required: true } },
  template: `
    <section class="about" aria-label="About">
      <p>{{ profile.about }}</p>
    </section>
    <section class="interests" aria-labelledby="interests-title">
      <h2 id="interests-title">Interests</h2>
      <dl>
        <div v-for="interest in profile.interests" :key="interest.title">
          <dt>{{ interest.title }}</dt>
          <dd>{{ interest.text }}</dd>
        </div>
      </dl>
    </section>
  `,
};
