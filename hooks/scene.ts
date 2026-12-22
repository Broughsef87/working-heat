// The Forge Agency drafting grid: 30-point gold hairlines that fade out down the page,
// under the orange-to-gold rule. Dark is the default, and light mode swaps to cream.
export const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
<style>
.base{fill:#05070c}.line{stroke:#e8a320;stroke-opacity:.11}.gold{fill:#e8a320}.fade{stop-color:#05070c}
@media (prefers-color-scheme: light){.base{fill:#f5f1ea}.line{stroke:#8a5a00;stroke-opacity:.12}.gold{fill:#c98a12}.fade{stop-color:#f5f1ea}}
</style>
<defs>
<pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path class="line" d="M0 .5H30M.5 0V30" fill="none" stroke-width="1"/></pattern>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop class="fade" offset="0" stop-opacity="0"/><stop class="fade" offset=".75" stop-opacity=".8"/><stop class="fade" offset="1" stop-opacity=".8"/></linearGradient>
</defs>
<rect class="base" width="100%" height="100%"/>
<rect width="100%" height="100%" fill="url(#grid)"/>
<rect width="100%" height="100%" fill="url(#fade)"/>
<rect class="gold" width="100%" height="3"/>
<rect width="30%" height="3" fill="#e8572a"/>
</svg>`
