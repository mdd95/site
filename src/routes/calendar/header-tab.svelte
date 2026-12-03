<script lang="ts">
    import { page } from '$app/state';

    import { setParameter } from './context.js';

    function join(arr: number[], sep: string) {
        return arr.map((val) => String(val).padStart(2, '0')).join(sep);
    }

    async function setView(view: string) {
        const now = new Date();

        let y = now.getFullYear();
        let m = now.getMonth();
        let d = now.getDate();

        if (page.url.searchParams.has('y')) {
            const param = Number(page.url.searchParams.get('y'));
            y = Number.isInteger(param) && param > 0 ? param : y;
        }
        //
        else if (page.url.searchParams.has('m')) {
            const param = page.url.searchParams.get('m');
            const match = /^(\d{4}).(\d{2})$/.exec(param ?? '');

            if (match) {
                y = Number(match[1]);
                m = Number(match[2]);
            }
        }

        const url = new URL(page.url.href);
        url.searchParams.delete('y');
        url.searchParams.delete('m');
        url.searchParams.delete('d');

        switch (view) {
            case 'YEAR':
                setParameter('y', y, url);
                break;
            case 'MONTH':
                setParameter('m', join([y, m], '.'), url);
                break;
            case 'DAY':
                setParameter('d', join([y, m, d], '.'), url);
                break;
        }
    }
</script>

<div role="group" aria-label="Calendar view">
    {#each ['YEAR', 'MONTH', 'DAY'] as view}
        {const active = $derived(page.url.searchParams.has(view.toLowerCase().slice(0, 1)))}
        <button
            type="button"
            class={['btn', active && 'active']}
            aria-pressed={active}
            onclick={() => setView(view)}
        >
            {view}
        </button>
    {/each}
</div>

<style>
    div {
        display: inline-flex;
        align-items: center;
        border: 1px solid var(--color-border);
        border-radius: var(--radius);
    }

    button {
        transition:
            background-color 150ms ease,
            color 150ms ease,
            box-shadow 150ms ease;

        @media (prefers-reduced-motion: reduce) {
            transition: none;
        }
    }

    .btn:hover:not(.active) {
        background: rgb(0 0 0 / 5%);
    }

    .btn.active {
        background: var(--color-primary);
        color: var(--color-primary-text);
        box-shadow: 0 1px 3px rgb(0 0 0 / 12%);
    }

    .btn:focus-visible {
        outline: 2px solid var(--color-outline);
        outline-offset: 2px;
    }
</style>
