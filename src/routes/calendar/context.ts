import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import { page } from '$app/state';

export async function setParameter(name: string, value: unknown, baseUrl?: URL) {
    const url = baseUrl || new URL(page.url.href);
    url.searchParams.set(name, String(value));

    await goto(resolve(`calendar?${url.search.slice(1)}`));
}
