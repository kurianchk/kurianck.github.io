import InfoCard from './InfoCard.js';

/** The headline and abstract, followed by cards for interests and projects. */
export default {
  name: 'ProfileSummary',
  components: { InfoCard },
  props: { profile: { type: Object, required: true } },
  template: `
    <h1>{{ profile.headline }}</h1>
    <p class="about">{{ profile.about }}</p>
    <section aria-labelledby="interests-title">
      <h2 id="interests-title" class="section-title">Interests</h2>
      <InfoCard v-for="interest in profile.interests" :key="interest.title" :item="interest" />
    </section>
    <section aria-labelledby="projects-title">
      <h2 id="projects-title" class="section-title">Projects</h2>
      <InfoCard v-for="project in profile.projects" :key="project.title" :item="project" />
    </section>
  `,
};
