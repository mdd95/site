<script lang="ts">
    import '@fontsource-variable/inter/wght.css';
    import '../app.css';
    import '../theme-color.css';
    import 'temporal-polyfill/global';
    import favicon from '#lib/assets/favicon.svg';
    import { initTheme, preloadScript } from '#lib/client/theme-preload.js';

    import type { LayoutProps } from './$types';

    let { children }: LayoutProps = $props();
    initTheme();
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
    {@html preloadScript}
</svelte:head>

{@render children()}
