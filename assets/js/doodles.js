/* Hand-drawn science doodles scattered in the page margins (random on every visit).
   Only drawn where there is a free margin beside the page, so text is never covered. */
(function () {
	var S = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
	var icons = [
		/* benzene ring */ '<path ' + S + ' d="M32 6 54 19v26L32 58 10 45V19z"/><circle ' + S + ' cx="32" cy="32" r="11"/>',
		/* DNA helix */ '<path ' + S + ' d="M18 4c0 14 28 14 28 28S18 46 18 60M46 4c0 14-28 14-28 28s28 14 28 28"/><path ' + S + ' d="M22 12h20M24 22h16M22 42h20M24 52h16"/>',
		/* atom */ '<circle cx="32" cy="32" r="4" fill="currentColor"/><ellipse ' + S + ' cx="32" cy="32" rx="26" ry="10"/><ellipse ' + S + ' cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse ' + S + ' cx="32" cy="32" rx="26" ry="10" transform="rotate(-60 32 32)"/>',
		/* Erlenmeyer flask */ '<path ' + S + ' d="M25 6h14M27 6v18L12 54c-1 3 1 5 4 5h32c3 0 5-2 4-5L37 24V6"/><path ' + S + ' d="M17 44h30"/><circle ' + S + ' cx="28" cy="50" r="2"/><circle ' + S + ' cx="37" cy="47" r="1.5"/>',
		/* test tube */ '<path ' + S + ' d="M24 4h16M27 4v46a5 5 0 0 0 10 0V4"/><path ' + S + ' d="M27 34h10"/>',
		/* eye: vision and opsins */ '<path ' + S + ' d="M4 32s10-16 28-16 28 16 28 16-10 16-28 16S4 32 4 32z"/><circle ' + S + ' cx="32" cy="32" r="8"/><circle cx="32" cy="32" r="3" fill="currentColor"/>',
		/* light wave + lambda: spectral tuning */ '<path ' + S + ' d="M4 34c5-14 9-14 14 0s9 14 14 0 9-14 14 0 9 14 14 0"/><path ' + S + ' d="M40 8l10 20M45 18l-6 10"/>',
		/* neural network */ '<g ' + S + '><circle cx="10" cy="16" r="4"/><circle cx="10" cy="48" r="4"/><circle cx="32" cy="10" r="4"/><circle cx="32" cy="32" r="4"/><circle cx="32" cy="54" r="4"/><circle cx="54" cy="32" r="4"/><path d="M14 16l14-6M14 16l14 16M14 16l14 38M14 48l14-38M14 48l14-16M14 48l14 6M36 10l14 20M36 32h14M36 54l14-20"/></g>',
		/* terminal */ '<rect ' + S + ' x="6" y="12" width="52" height="40" rx="4"/><path ' + S + ' d="M14 26l8 6-8 6M26 40h12"/>',
		/* energy landscape */ '<path ' + S + ' d="M6 8v50h52"/><path ' + S + ' d="M10 20c6 30 12 30 18 10s10-16 14 4 8 22 14 0"/><circle cx="22" cy="42" r="3" fill="currentColor"/>',
		/* capsule */ '<g transform="rotate(-35 32 32)"><rect ' + S + ' x="10" y="22" width="44" height="20" rx="10"/><path ' + S + ' d="M32 22v20"/></g>',
		/* protein helix coil */ '<path ' + S + ' d="M6 40c4-18 10-18 12 0s8 18 12 0 8-18 12 0 8 18 12 0"/><path ' + S + ' d="M10 24c4-6 8-6 10 0M34 24c4-6 8-6 10 0" opacity=".55"/>',
		/* server */ '<rect fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" x="12" y="6" width="40" height="14" rx="2"/><rect fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" x="12" y="25" width="40" height="14" rx="2"/><rect fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" x="12" y="44" width="40" height="14" rx="2"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M18 13h2M18 32h2M18 51h2M38 13h8M38 32h8M38 51h8"/>',
		/* gear */ '<circle fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" cx="32" cy="32" r="9"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.7 5.7M44.7 44.7l5.7 5.7M13.6 50.4l5.7-5.7M44.7 19.3l5.7-5.7"/><circle fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" cx="32" cy="32" r="18"/>',
		/* virus */ '<circle fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" cx="32" cy="32" r="13"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M32 19v-9M32 45v9M19 32h-9M45 32h9M22.8 22.8l-6.4-6.4M41.2 41.2l6.4 6.4M22.8 41.2l-6.4 6.4M41.2 22.8l6.4-6.4"/><circle cx="32" cy="9" r="2.5" fill="currentColor"/><circle cx="32" cy="55" r="2.5" fill="currentColor"/><circle cx="9" cy="32" r="2.5" fill="currentColor"/><circle cx="55" cy="32" r="2.5" fill="currentColor"/>',
		/* ballstick */ '<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M16 46l14-12M30 34l18 4M30 34l4-18"/><circle fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" cx="16" cy="46" r="7"/><circle fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" cx="30" cy="34" r="6"/><circle fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" cx="48" cy="38" r="5"/><circle fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" cx="34" cy="14" r="5"/>',
		/* bars */ '<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M8 56h50M14 56V38M26 56V24M38 56V32M50 56V12"/>',
		/* magnifier */ '<circle fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" cx="26" cy="26" r="16"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M38 38l18 18"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M18 26h16M26 18v16" opacity=".6"/>',
		/* chalkboard */ '<rect fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" x="6" y="8" width="52" height="34" rx="2"/><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M20 56l8-14M44 56l-8-14M14 22c6-6 10 6 16 0s10 6 16 0"/>',
		/* book */ '<path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M32 14c-8-6-18-6-26-2v40c8-4 18-4 26 2 8-6 18-6 26-2V12c-8-4-18-4-26 2zM32 14v40"/>'
	];
	var layer = document.createElement('div');
	layer.className = 'doodles';
	layer.setAttribute('aria-hidden', 'true');
	document.body.appendChild(layer);
	function rnd(a, b) { return a + Math.random() * (b - a); }
	function draw() {
		layer.innerHTML = '';
		var page = document.querySelector('.page');
		if (!page) return;
		var r = page.getBoundingClientRect(), W = document.documentElement.clientWidth;
		var gutters = [[8, r.left - 12], [r.right + 12, W - 8]].filter(function (g) { return g[1] - g[0] >= 80; });
		if (!gutters.length) return;                       /* no free margin (e.g. phones): skip */
		var H = document.documentElement.scrollHeight, step = 200, order = icons.slice().sort(function () { return Math.random() - 0.5; });
		for (var y = 140, i = 0; y < H - 120; y += step + rnd(-60, 80), i++) {
			var g = gutters[i % gutters.length], size = rnd(42, 68);
			if (g[1] - g[0] < size) continue;
			var d = document.createElement('div');
			d.className = 'doodle';
			d.style.cssText = 'left:' + rnd(g[0], g[1] - size).toFixed(0) + 'px;top:' + y.toFixed(0) + 'px;width:' + size.toFixed(0) +
				'px;height:' + size.toFixed(0) + 'px;transform:rotate(' + rnd(-22, 22).toFixed(1) + 'deg)';
			d.innerHTML = '<svg viewBox="0 0 64 64" width="100%" height="100%">' + order[i % order.length] + '</svg>';
			layer.appendChild(d);
		}
	}
	var t;
	window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(draw, 250); });
	window.addEventListener('load', draw);
	draw();
})();
