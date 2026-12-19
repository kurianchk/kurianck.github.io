export default {
  name: 'SiteHeader',
  props: { profile: { type: Object, required: true } },
  template: `
    <header class="site-header">
      <div class="site-header__inner">
        <h1>{{ profile.name }}</h1>
        <p>Short 3D animations of how semiconductor devices work and how they are made.</p>
        <nav aria-label="Profiles">
          <a :href="profile.youtube">YouTube channel</a>
          <a :href="profile.linkedin">LinkedIn</a>
        </nav>
      </div>
      <!-- Cross-section of an NPN transistor, in the colours used in the fabrication video -->
      <svg class="cross-section" viewBox="0 0 1200 130" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <rect x="-2000" y="26" width="5200" height="104" fill="var(--n)" />
        <path d="M330 26H870V56Q870 96 830 96H370Q330 96 330 56Z" fill="var(--p)" />
        <path d="M420 26H600V40Q600 66 574 66H446Q420 66 420 40Z" fill="var(--n-plus)" />
        <path d="M-2000 14H470V26H-2000ZM550 14H700V26H550ZM780 14H3200V26H780Z" fill="var(--oxide)" />
        <path d="M456 4H564V14H550V26H470V14H456ZM686 4H794V14H780V26H700V14H686Z" fill="var(--metal)" />
      </svg>
    </header>
  `,
};
