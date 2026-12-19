import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

const KEY = 'theme';
const systemDark = matchMedia('(prefers-color-scheme: dark)');

/**
 * Switches between light and dark. The page follows the system setting until the
 * visitor picks the other mode; switching back returns to following the system.
 * index.html applies the saved choice before the page is drawn.
 */
export default {
  name: 'ThemeToggle',
  setup() {
    const chosen = ref(document.documentElement.dataset.theme ?? null);
    const system = ref(systemDark.matches);
    const isDark = computed(() => (chosen.value ? chosen.value === 'dark' : system.value));

    function toggle() {
      const next = !isDark.value;
      chosen.value = next === system.value ? null : next ? 'dark' : 'light';
      if (chosen.value) document.documentElement.dataset.theme = chosen.value;
      else delete document.documentElement.dataset.theme;
      try {
        if (chosen.value) localStorage.setItem(KEY, chosen.value);
        else localStorage.removeItem(KEY);
      } catch {
        // Storage is blocked: the choice lasts until the page is closed.
      }
    }

    const onSystemChange = (event) => { system.value = event.matches; };
    onMounted(() => systemDark.addEventListener('change', onSystemChange));
    onBeforeUnmount(() => systemDark.removeEventListener('change', onSystemChange));

    return { isDark, toggle };
  },
  template: `
    <button type="button" class="theme-toggle" @click="toggle"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
            :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'">
      <svg v-if="isDark" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4" />
      </svg>
      <svg v-else viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  `,
};
