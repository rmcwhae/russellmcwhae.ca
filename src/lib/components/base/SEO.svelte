<script>
    /**
     * @typedef {Object} Props
     * @property {string} [description]
     * @property {string} [title]
     */

    /** @type {Props} */
    let {
        description = 'Russell McWhae’s Portfolio and Creative Outlet',
        title = '',
    } = $props()

    const base = 'Russell’s Portfolio'
    const img = 'https://2021.russellmcwhae.ca/opengraph.png'

    let pageTitle = $derived(title ? base + ' » ' + title : base)
</script>

<svelte:head>
    <title>{pageTitle}</title>
    <meta name="description" content={description} />
    <meta property="og:image" content={img} />
    <meta property="og:title" content={pageTitle} />
    <meta property="og:description" content={description} />
    <meta
        name="robots"
        content="noindex, nofollow"
    />
</svelte:head>
