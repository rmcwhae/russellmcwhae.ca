import { anchors } from '@mdsvex/plugin-anchors'
import { external_links } from '@mdsvex/plugin-external-links'
import type { MdsvexOptions } from 'mdsvex'

const config: MdsvexOptions = {
    extensions: ['.svelte.md', '.md', '.svx'],

    templates: {
        page: '#lib/components/layout/Page.svelte',
    },

    // 0.x defaults this site’s copy was written for
    smart_punctuation: true,
    heading_ids: true,
    // 0.x rendered fences as plain code, with no highlighting theme
    highlight: false,

    plugins: [
        anchors({ position: 'wrap' }),
        external_links({ target: '_blank' }),
    ],
}

export default config
