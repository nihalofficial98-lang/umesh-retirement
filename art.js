// Draws the portrait arch, the mortar and the gold corner leaves. Shared by the page and the card.
const Art = (() => {
  const r = n => n.toFixed(1);
  // One serrated, sickle-shaped neem leaflet growing along +x from 0,0
  function leaf(len, wid, bend, c) {
    const N = 44, teeth = 9, mid = t => bend * len * t * t, top = [], bot = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N, body = Math.pow(Math.sin(Math.PI * Math.pow(t, .72)), .85) * (1 - .22 * t);
      const saw = i % N && t > .1 && t < .95 ? .13 * (((t * teeth) % 1) - .4) : 0;
      top.push([t * len, mid(t) - wid * (body + saw * body)]);
      bot.push([t * len, mid(t) + wid * .86 * (body + saw * body)]);
    }
    const rib = Array.from({ length: 13 }, (_, i) => [i / 12 * len, mid(i / 12)]);
    const d = p => p.map(q => r(q[0]) + ' ' + r(q[1])).join('L');
    let veins = '';
    for (let i = 1; i < 8; i++) {
      const t = i / 9 + .02, u = Math.min(N, Math.round((t + .11) * N)), x = t * len, y = mid(t);
      for (const e of [top[u], bot[u]]) veins += `M${r(x)} ${r(y)}Q${r(x + (e[0] - x) * .5)} ${r(y + (e[1] - y) * .35)} ${r(x + (e[0] - x) * .86)} ${r(y + (e[1] - y) * .82)}`;
    }
    return `<path d="M${d(top)}L${d([...rib].reverse())}Z" fill="${c.lit}"/><path d="M${d(bot)}L${d([...rib].reverse())}Z" fill="${c.dark}"/>` +
      `<path d="${veins}" fill="none" stroke="${c.vein}" stroke-width=".9" opacity=".7"/><path d="M-7 0L${d(rib)}" fill="none" stroke="${c.vein}" stroke-width="1.7" stroke-linecap="round"/>`;
  }
  const foil = { lit: 'url(#foil)', dark: 'url(#foil)', vein: 'var(--cloth)' };
  // Round-topped double arch in gold, standing on a plinth
  const archPath = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`;
  const arch = gold => `<path d="${archPath(108, 28, 384, 516)}" fill="none" stroke="${gold}" stroke-width="2"/>
    <path d="${archPath(122, 42, 356, 502)}" fill="none" stroke="${gold}" stroke-width="6"/>
    <path d="M88 551H512" stroke="${gold}" stroke-width="6" stroke-linecap="round"/><path d="M104 562H496" stroke="${gold}" stroke-width="2"/>`;

  // Gold-stamped mortar with a neem sprig rising from it
  function mortar() {
    const L = [[200, 150, -90, 104], [197, 178, -140, 92], [203, 178, -42, 88], [194, 208, -158, 80], [205, 210, -22, 70]];
    return `<defs><linearGradient id="foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6dfa0"/><stop offset=".38" stop-color="#d9a441"/><stop offset=".62" stop-color="#f3d68c"/><stop offset="1" stop-color="#b87f24"/></linearGradient></defs>
    <path d="M200 250Q204 200 200 146" fill="none" stroke="url(#foil)" stroke-width="4"/>
    ${L.map((l, i) => `<g transform="translate(${l[0]} ${l[1]}) rotate(${l[2]})">${leaf(l[3], 17, i % 2 ? .16 : -.1, foil)}</g>`).join('')}
    <path d="M247 246L318 128Q326 110 341 119Q356 129 345 145L276 252Z" fill="url(#foil)"/><path d="M262 240L330 130" stroke="var(--cloth)" stroke-width="2" opacity=".7"/>
    <path d="M92 246H308Q318 246 318 256T308 268H92Q82 268 82 257T92 246Z" fill="url(#foil)"/>
    <path d="M98 274H302Q300 352 236 382L240 398H262Q276 398 276 412V420H124V412Q124 398 138 398H160L164 382Q100 352 98 274Z" fill="url(#foil)"/>
    <g fill="none" stroke="var(--cloth)" stroke-width="2"><path d="M110 286H290M166 390H234M136 409H264"/><path d="M118 300Q126 342 166 368" opacity=".8"/></g>
    <g fill="none" stroke="var(--cloth)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M186 362V304H202Q219 304 219 319T202 334H187M200 334L232 370M231 341L205 370"/></g>`;
  }
  const corner = () => `<g transform="translate(8 8)">${[[4, 4, 45, 58], [22, 3, 6, 46], [3, 22, 84, 46]].map((l, i) => `<g transform="translate(${l[0]} ${l[1]}) rotate(${l[2]})">${leaf(l[3], 8.5, i == 1 ? .12 : i ? -.12 : 0, foil)}</g>`).join('')}</g>`;
  return { arch, mortar, corner };
})();
