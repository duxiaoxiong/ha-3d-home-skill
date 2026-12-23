import {html} from 'lit'

// Inline control glyphs share the same stroke and coordinate grid in HA and previews.
const paths={
 right:'M9 5.5 15.5 12 9 18.5',
 left:'M15 5.5 8.5 12 15 18.5',
 up:'M5.5 15 12 8.5 18.5 15',
 down:'M5.5 9 12 15.5 18.5 9',
 close:'M5.5 5.5 18.5 18.5M5.5 18.5 18.5 5.5',
 expand:'M4 10V4h6m4 16h6v-6M4 4l6 6m4 4 6 6',
 'arrow-up':'M12 20V4m-7 7 7-7 7 7',
 'arrow-down':'M12 4v16m-7-7 7 7 7-7',
 reset:'M4 4v6h6M4.4 9A8 8 0 1 1 5 16',
 tags:'M19.5 10c0 5-7.5 11.5-7.5 11.5S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 cube:'M12 2 21 7v10l-9 5-9-5V7ZM3 7l9 5 9-5m-9 5v10',
 plan:'M3 3.5h18v17H3zM11 3.5V11H3m8 5v4.5m5-9.5h5',
 more:'M5 12h.01M12 12h.01M19 12h.01',
 palette:'M12 3a9 9 0 1 0 0 18c2.5 0 3-1.3 2-3s-.4-3 2-3h1.5C20 15 21 13.5 21 11c0-4.4-4-8-9-8ZM7 12h.5M10 8h.5M15 8h.5M17 11h.5',
 fullscreen:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',
 restore:'M3 9h6V3M21 9h-6V3M3 15h6v6m12-6h-6v6',
 panel:'M3 4h18v16H3zM14 4v16',
 sun:'M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5',
 moon:'M20.8 14.2A9 9 0 0 1 9.8 3.1a9.1 9.1 0 1 0 11 11.1Z',
 cool:'M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M3.5 10.5l4-1-1-4M17.5 18.5l-1-4 4-1M3.5 13.5l4 1-1 4M17.5 5.5l-1 4 4 1',
 dry:'M12 2S5 10 5 14a7 7 0 1 0 14 0c0-4-7-12-7-12ZM9 14a3 3 0 0 0 3 3',
 fan:'M14 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0ZM12 10c-5-6 0-9 4-7 3 2 0 5-2.6 7.5M14 12c6-1.5 9 2.5 6 6-2 3-5 0-7-4M10.5 13c-2 7-7 6-8 2-1-4 4-5 8-4',
 auto:'M3 11a9 9 0 0 1 15-5l2 2m0-5v5h-5M21 13a9 9 0 0 1-15 5l-2-2m0 5v-5h5',
 wind:'M3 8h10a3 3 0 1 0-3-3M2 12h17a2.5 2.5 0 1 0-2.5-2.5M4 16h10a3 3 0 1 1-3 3',
 light:'M9 17h6v-1c0-2.5 3.5-3.3 3.5-7.2a6.5 6.5 0 0 0-13 0C5.5 12.7 9 13.5 9 16ZM10 21h4',
 shower:'M3 21V6a3 3 0 0 1 6 0m-4 5a7 5 0 0 1 14 0H5Zm3 3v1m4-1v1m4-1v1m-8 3v1m4-1v1m4-1v1',
 curtains:'M2 4h20M4 4v16h5c0-3-1-6-3-7 3-1 4-5 4-9m10 0v16h-5c0-3 1-6 3-7-3-1-4-5-4-9',
 'curtains-closed':'M2 4h20M4 4v16h16V4M8 7v13m4-16v16m4-13v13',
 'home-import-outline':'M2 11l10-8 10 8M5 9v11h14V9M12 10v6m-3-3 3 3 3-3',
 'map-marker-radius':'M18 8.5C18 13 12 18 12 18S6 13 6 8.5a6 6 0 1 1 12 0ZM14 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM6 16c-6 2-3 5 6 5s12-3 6-5',
 pause:'M8 5v14m8-14v14',
 play:'M6 3.5 20 12 6 20.5Z',
 'skip-previous':'M19 5 8 12l11 7ZM5 5v14',
 'skip-next':'M5 5l11 7-11 7ZM19 5v14',
 'volume-minus':'M3 9h4l6-5v16l-6-5H3ZM16 12h6',
 'volume-plus':'M3 9h4l6-5v16l-6-5H3ZM16 12h6m-3-3v6',
 'volume-off':'M3 9h4l6-5v16l-6-5H3ZM17 9l5 6m-5 0 5-6'
}
export type GlyphName=keyof typeof paths
export const glyph=(name:GlyphName)=>html`<svg class="glyph" viewBox="0 0 24 24" aria-hidden="true"><path d=${paths[name]}/></svg>`
