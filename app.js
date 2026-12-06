const STORAGE_KEY = 'aegis_enemy_draft_v1';

const state = {
  activeRole: document.body.dataset.role || 'pos1',
  tempoFilter: 'all',
  searchQuery: '',
  enemyDraft: loadEnemyDraft(),
  selectingSlotIndex: null,
  selectedHeroId: null
};

function loadEnemyDraft() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.length === 5) {
      return saved.map(id => (id ? HEROES.find(h => h.id === id) || null : null));
    }
  } catch (e) {}
  return [null, null, null, null, null];
}

function saveEnemyDraft() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.enemyDraft.map(h => (h ? h.id : null))));
  } catch (e) {}
}

function getHeroImageUrl(id) {
  return `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/heroes/${id}.png`;
}

function getItemImageUrl(itemName) {
  const slug = ITEM_SLUGS[itemName];
  return slug ? `https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/items/${slug}.png` : '';
}

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

function heroAvatarHtml(hero, sizeClasses = 'w-14 h-14') {
  const attrColor = ATTR_META[hero.attr].color;
  return `
    <div class="${sizeClasses} relative shrink-0 overflow-hidden bg-obsidian border border-white/15 chamfer-sm flex items-center justify-center">
      <img src="${getHeroImageUrl(hero.id)}" alt="${hero.name}" class="w-full h-full object-cover"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
      <div style="display:none; background: radial-gradient(circle, ${attrColor}33 0%, #090B10 80%);" class="w-full h-full items-center justify-center font-display font-bold text-sm text-white tracking-wider">
        ${getInitials(hero.name)}
      </div>
    </div>
  `;
}

function renderSpikeIcons(spikeText) {
  const [timePart, itemsPart] = spikeText.split('—').map(s => s.trim());
  if (!itemsPart) return `<span class="text-slate-300 text-[11px]">${spikeText}</span>`;

  const itemNames = itemsPart.split('+').map(s => s.trim());
  const iconsHtml = itemNames.map(item => {
    const url = getItemImageUrl(item);
    const abbr = item.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    return `
      <div title="${item}" class="w-5 h-5 bg-obsidian border border-white/20 overflow-hidden shrink-0 flex items-center justify-center">
        ${url ? `<img src="${url}" alt="${item}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />` : ''}
        <span style="display:${url ? 'none' : 'flex'}" class="text-[8px] font-mono text-aegis font-bold">${abbr}</span>
      </div>
    `;
  }).join('');

  return `
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-1.5">
        <span class="text-aegis font-mono text-[10px] font-bold">SPIKE</span>
        <span class="text-white font-mono text-[11px] font-semibold">${timePart}</span>
      </div>
      <div class="flex items-center gap-1">${iconsHtml}</div>
    </div>
  `;
}

function evaluateHeroMatchup(hero) {
  const enemies = state.enemyDraft.filter(Boolean);
  let delta = 0;
  const counterReasons = [];
  const riskWarnings = [];

  enemies.forEach(enemy => {
    if (hero.counters && hero.counters[enemy.id]) {
      delta += 3.2;
      counterReasons.push({ enemy: enemy.name, text: hero.counters[enemy.id] });
    }
    if (hero.counteredBy && hero.counteredBy.includes(enemy.id)) {
      delta -= 2.8;
      riskWarnings.push(enemy.name);
    }
  });

  return { delta: +delta.toFixed(1), effectiveWr: +(hero.winrate + delta).toFixed(1), counterReasons, riskWarnings };
}

function renderRoleTabs() {
  const container = document.getElementById('roleTabs');
  container.innerHTML = ROLES.map(role => {
    const isActive = state.activeRole === role.id;
    return `
      <a href="${role.page}"
        class="chamfer-btn px-3 py-1.5 text-xs font-display font-semibold tracking-wide whitespace-nowrap transition flex items-center gap-1.5 ${
          isActive
            ? 'bg-aegis text-obsidian shadow-[0_0_18px_rgba(212,175,55,0.35)]'
            : 'bg-slateDark text-slate-300 hover:text-white border border-white/10 hover:border-aegis/40'
        }">
        <span class="font-mono text-[10px] ${isActive ? 'text-obsidian/80' : 'text-aegis'}">${role.short}</span>
        <span>${role.name}</span>
      </a>
    `;
  }).join('');

  const activeRoleObj = ROLES.find(r => r.id === state.activeRole);
  document.getElementById('arenaTitle').textContent = activeRoleObj.full;
  document.getElementById('arenaSubtitle').textContent = activeRoleObj.desc;
}

function renderEnemySlots() {
  const container = document.getElementById('enemySlots');
  container.innerHTML = state.enemyDraft.map((enemy, idx) => {
    if (!enemy) {
      return `
        <button onclick="openEnemyModal(${idx})"
          class="h-16 chamfer-sm bg-obsidian/70 border border-dashed border-white/20 hover:border-dire/70 hover:bg-dire/5 transition flex items-center justify-center gap-2 text-xs text-slate-400 hover:text-white group cursor-pointer">
          <span class="w-5 h-5 rounded-full border border-white/20 group-hover:border-dire flex items-center justify-center text-dire font-mono">+</span>
          <span class="font-mono text-[11px]">ВРАГ #${idx + 1}</span>
        </button>
      `;
    }
    return `
      <div class="h-16 chamfer-sm bg-obsidian border border-dire/50 px-2.5 flex items-center justify-between gap-2 relative group">
        <div class="flex items-center gap-2.5 min-w-0">
          ${heroAvatarHtml(enemy, 'w-11 h-10')}
          <div class="min-w-0">
            <div class="font-display font-bold text-xs text-white truncate">${enemy.name}</div>
            <div class="font-mono text-[10px] text-dire uppercase">${ATTR_META[enemy.attr].label}</div>
          </div>
        </div>
        <button onclick="removeEnemy(${idx})" title="Убрать героя"
          class="w-6 h-6 flex items-center justify-center bg-white/5 hover:bg-dire text-slate-400 hover:text-white transition shrink-0 cursor-pointer">✕</button>
      </div>
    `;
  }).join('');

  const activeEnemies = state.enemyDraft.filter(Boolean);
  const banner = document.getElementById('draftAnalysisBanner');
  if (activeEnemies.length > 0) {
    banner.classList.remove('hidden');
    document.getElementById('draftAdviceText').textContent =
      `Анализ активен против ${activeEnemies.length} ${activeEnemies.length === 1 ? 'героя' : 'героев'} Dire (${activeEnemies.map(e => e.name).join(', ')}). Лучшие контрпики подняты наверх.`;
  } else {
    banner.classList.add('hidden');
  }
}

function renderHeroGrid() {
  const query = state.searchQuery.trim().toLowerCase();
  const hasEnemies = state.enemyDraft.some(Boolean);

  let filtered = HEROES.filter(h => {
    const matchRole = h.roles.includes(state.activeRole);
    const matchTempo = state.tempoFilter === 'all' || h.tempo === state.tempoFilter;
    const matchSearch = !query || h.name.toLowerCase().includes(query) || h.alias.some(a => a.includes(query));
    return matchRole && matchTempo && matchSearch;
  }).map(hero => ({ hero, matchup: evaluateHeroMatchup(hero) }));

  const tierWeight = { 'S+': 3, 'S': 2, 'A': 1 };
  filtered.sort((a, b) => {
    if (hasEnemies) {
      if (b.matchup.delta !== a.matchup.delta) return b.matchup.delta - a.matchup.delta;
      return b.matchup.effectiveWr - a.matchup.effectiveWr;
    }
    if (tierWeight[b.hero.tier] !== tierWeight[a.hero.tier]) return tierWeight[b.hero.tier] - tierWeight[a.hero.tier];
    return b.hero.winrate - a.hero.winrate;
  });

  document.getElementById('heroCount').textContent = filtered.length;
  const grid = document.getElementById('heroGrid');

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full chamfer bg-slateDark/70 border border-white/10 p-10 text-center">
        <div class="font-display text-lg text-white mb-1">Герои не найдены</div>
        <p class="text-xs text-slate-400">Попробуй сбросить фильтр темпа или очистить строку поиска.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(({ hero, matchup }, idx) => {
    const attr = ATTR_META[hero.attr];
    const isCounter = matchup.delta > 0;
    const isRisky = matchup.delta < 0;
    const borderClass = isCounter ? 'is-counter' : (isRisky ? 'is-risky' : '');
    const tierColors = {
      'S+': 'bg-aegis text-obsidian font-bold shadow-[0_0_12px_rgba(212,175,55,0.45)]',
      'S': 'bg-aegis/20 text-aegis border border-aegis/50',
      'A': 'bg-white/10 text-slate-200 border border-white/20'
    };
    const deltaBadge = hasEnemies && matchup.delta !== 0
      ? `<span class="font-mono text-[10px] font-bold px-1.5 py-0.5 border ${isCounter ? 'bg-radiant/20 text-radiant border-radiant/40' : 'bg-dire/20 text-dire border-dire/40'}">${isCounter ? '+' : ''}${matchup.delta}% vs пик</span>`
      : '';

    return `
      <article onclick="openHeroDrawer('${hero.id}')" style="animation-delay: ${idx * 30}ms"
        class="animate-card chamfer chamfer-border ${borderClass} cursor-pointer group">
        <div class="chamfer bg-slatePanel p-4 h-full flex flex-col justify-between gap-3.5 relative">
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-3 min-w-0">
              ${heroAvatarHtml(hero, 'w-16 h-12')}
              <div class="min-w-0">
                <h3 class="font-display font-bold text-base text-white group-hover:text-aegis transition truncate">${hero.name}</h3>
                <div class="flex items-center gap-1.5 mt-1">
                  <span class="text-[10px] font-mono px-1.5 py-0.5 border ${attr.bg}">${attr.label}</span>
                  <span class="text-[10px] font-mono text-slate-400 uppercase">${hero.tempo === 'early' ? 'ТЕМП' : 'ЛЕЙТ'}</span>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              ${deltaBadge}
              <span class="font-mono text-xs px-2 py-0.5 chamfer-sm ${tierColors[hero.tier]}">${hero.tier}</span>
            </div>
          </div>

          ${isCounter ? `
            <div class="bg-radiant/10 border border-radiant/30 px-2.5 py-1.5 text-[11px] text-radiant flex items-center justify-between gap-2">
              <span class="font-semibold truncate">Контрит: ${matchup.counterReasons.map(r => r.enemy).join(', ')}</span>
              <span class="font-mono font-bold shrink-0">+${matchup.delta}% WR</span>
            </div>
          ` : isRisky ? `
            <div class="bg-dire/10 border border-dire/30 px-2.5 py-1.5 text-[11px] text-dire flex items-center justify-between gap-2">
              <span class="font-semibold truncate">Опасен против: ${matchup.riskWarnings.join(', ')}</span>
              <span class="font-mono font-bold shrink-0">${matchup.delta}% WR</span>
            </div>
          ` : `
            <div class="bg-obsidian/70 border border-white/5 px-2.5 py-1.5">${renderSpikeIcons(hero.spike)}</div>
          `}

          <div class="grid grid-cols-3 gap-2 pt-0.5">
            <div>
              <div class="flex justify-between text-[10px] font-mono text-slate-400 mb-1"><span>EARLY</span><span>${hero.stages.early}</span></div>
              <div class="h-1 bg-white/10 overflow-hidden"><div class="h-full bg-sky-400" style="width:${hero.stages.early}%"></div></div>
            </div>
            <div>
              <div class="flex justify-between text-[10px] font-mono text-slate-400 mb-1"><span>MID</span><span>${hero.stages.mid}</span></div>
              <div class="h-1 bg-white/10 overflow-hidden"><div class="h-full bg-aegis" style="width:${hero.stages.mid}%"></div></div>
            </div>
            <div>
              <div class="flex justify-between text-[10px] font-mono text-slate-400 mb-1"><span>LATE</span><span>${hero.stages.late}</span></div>
              <div class="h-1 bg-white/10 overflow-hidden"><div class="h-full bg-radiant" style="width:${hero.stages.late}%"></div></div>
            </div>
          </div>

          <div class="pt-2.5 border-t border-white/10 flex items-center justify-between text-xs">
            <div class="flex items-center gap-3 font-mono">
              <div><span class="text-slate-500 text-[10px] block">WINRATE</span><span class="font-bold ${isCounter ? 'text-radiant' : isRisky ? 'text-dire' : 'text-white'}">${matchup.effectiveWr}%</span></div>
              <div><span class="text-slate-500 text-[10px] block">PICKRATE</span><span class="text-slate-300">${hero.pickrate}%</span></div>
            </div>
            <span class="px-2.5 py-1 chamfer-sm bg-obsidian border border-white/15 group-hover:border-aegis/70 group-hover:bg-aegis/15 text-[11px] font-mono text-aegis transition flex items-center gap-1">
              РАЗБОР <svg class="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
            </span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function openHeroDrawer(heroId) {
  const hero = HEROES.find(h => h.id === heroId);
  if (!hero) return;
  const matchup = evaluateHeroMatchup(hero);
  const attr = ATTR_META[hero.attr];

  const counterListHtml = matchup.counterReasons.length > 0 ? `
    <div class="bg-radiant/10 border border-radiant/30 p-3.5 space-y-2 chamfer-sm">
      <div class="font-mono text-[11px] font-bold text-radiant uppercase tracking-wider">⚡ ПОЧЕМУ ХОРОШ ПРОТИВ ТЕКУЩЕГО ДРАФТА (+${matchup.delta}% WR)</div>
      ${matchup.counterReasons.map(r => `<div class="text-xs text-slate-200"><strong class="text-white">vs ${r.enemy}:</strong> ${r.text}</div>`).join('')}
    </div>` : '';

  const riskListHtml = matchup.riskWarnings.length > 0 ? `
    <div class="bg-dire/10 border border-dire/30 p-3.5 chamfer-sm">
      <div class="font-mono text-[11px] font-bold text-dire uppercase tracking-wider mb-1">⚠ ВНИМАНИЕ: СЛОЖНЫЙ МАТЧАП</div>
      <div class="text-xs text-slate-300">Во вражеском пике есть контрпики (<strong class="text-white">${matchup.riskWarnings.join(', ')}</strong>). Тебе потребуется ранний BKB/Linken или защита саппортов.</div>
    </div>` : '';

  document.getElementById('drawerContent').innerHTML = `
    <div class="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
      <div class="flex items-center gap-3.5">
        ${heroAvatarHtml(hero, 'w-20 h-14')}
        <div>
          <div class="flex items-center gap-2">
            <h2 class="font-display font-bold text-2xl text-white">${hero.name}</h2>
            <span class="font-mono text-xs px-2 py-0.5 bg-aegis text-obsidian font-bold">${hero.tier}</span>
          </div>
          <div class="flex items-center gap-2 mt-1">
            <span class="text-[10px] font-mono px-1.5 py-0.5 border ${attr.bg}">${attr.label}</span>
            <span class="text-xs font-mono text-slate-400">WR: <strong class="text-white">${matchup.effectiveWr}%</strong></span>
          </div>
        </div>
      </div>
      <button onclick="closeHeroDrawer()" class="w-8 h-8 flex items-center justify-center bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition cursor-pointer">✕</button>
    </div>
    ${counterListHtml}
    ${riskListHtml}
    <div class="bg-slateDark border border-aegis/30 p-3.5 chamfer-sm">
      <div class="font-mono text-[10px] text-aegis uppercase tracking-widest mb-1">КЛЮЧЕВОЙ ТАЙМИНГ СИЛЫ (POWER SPIKE)</div>
      <div class="font-display font-semibold text-base text-white">${hero.spike}</div>
    </div>
    <div>
      <h3 class="font-display font-bold text-sm uppercase tracking-wider text-slate-300 mb-2.5">Сильные стороны в мете</h3>
      <ul class="space-y-2">
        ${hero.whyPick.map(p => `<li class="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"><span class="w-1.5 h-1.5 bg-aegis mt-1.5 shrink-0"></span><span>${p}</span></li>`).join('')}
      </ul>
    </div>
    <div>
      <h3 class="font-display font-bold text-sm uppercase tracking-wider text-slate-300 mb-2.5">Сборка предметов (Core Build)</h3>
      <div class="space-y-2.5">
        <div class="bg-slateDark/80 border border-white/10 p-3"><div class="font-mono text-[10px] text-slate-400 mb-1.5">СТАРТОВЫЙ ЗАКУП</div><div class="flex flex-wrap gap-1.5">${hero.items.start.map(i => `<span class="px-2 py-1 text-xs bg-obsidian border border-white/10 text-slate-200">${i}</span>`).join('')}</div></div>
        <div class="bg-slateDark/80 border border-aegis/25 p-3"><div class="font-mono text-[10px] text-aegis mb-1.5">ОСНОВНЫЕ АРТЕФАКТЫ (CORE)</div><div class="flex flex-wrap gap-1.5">${hero.items.core.map(i => `<span class="px-2 py-1 text-xs bg-aegis/10 border border-aegis/30 text-amber-200 font-medium">${i}</span>`).join('')}</div></div>
        <div class="bg-slateDark/80 border border-radiant/25 p-3"><div class="font-mono text-[10px] text-radiant mb-1.5">ЛЕЙТ И СИТУАЦИЯ</div><div class="flex flex-wrap gap-1.5">${hero.items.late.map(i => `<span class="px-2 py-1 text-xs bg-radiant/10 border border-radiant/30 text-emerald-200">${i}</span>`).join('')}</div></div>
      </div>
    </div>
    <div>
      <h3 class="font-display font-bold text-sm uppercase tracking-wider text-slate-300 mb-2.5">Лучшие связки (Синергия)</h3>
      <div class="space-y-2">${hero.synergies.map(s => `<div class="bg-slateDark border border-white/10 p-3 flex items-start gap-3"><span class="px-2 py-0.5 text-[11px] font-mono bg-radiant/15 text-radiant border border-radiant/30 shrink-0">+ ${s.hero}</span><p class="text-xs text-slate-300">${s.reason}</p></div>`).join('')}</div>
    </div>
    <div>
      <h3 class="font-display font-bold text-sm uppercase tracking-wider text-slate-300 mb-2">Кого бояться (Hard Counters)</h3>
      <div class="flex flex-wrap gap-2">${hero.counteredBy.map(cId => { const c = HEROES.find(x => x.id === cId); return `<span class="px-2.5 py-1 text-xs font-mono bg-dire/15 text-dire border border-dire/30">✕ ${c ? c.name : cId}</span>`; }).join('')}</div>
    </div>
  `;

  const backdrop = document.getElementById('heroDrawerBackdrop');
  const drawer = document.getElementById('heroDrawer');
  backdrop.classList.remove('hidden');
  requestAnimationFrame(() => { backdrop.classList.remove('opacity-0'); drawer.classList.remove('translate-x-full'); });
}

function closeHeroDrawer() {
  const backdrop = document.getElementById('heroDrawerBackdrop');
  const drawer = document.getElementById('heroDrawer');
  backdrop.classList.add('opacity-0');
  drawer.classList.add('translate-x-full');
  setTimeout(() => backdrop.classList.add('hidden'), 250);
}

function openEnemyModal(slotIdx) {
  state.selectingSlotIndex = slotIdx;
  const modal = document.getElementById('enemyModal');
  const input = document.getElementById('enemyModalSearch');
  input.value = '';
  renderEnemyModalGrid('');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  setTimeout(() => input.focus(), 50);
}

function closeEnemyModal() {
  const modal = document.getElementById('enemyModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function renderEnemyModalGrid(query) {
  const q = query.trim().toLowerCase();
  const alreadyPickedIds = state.enemyDraft.filter(Boolean).map(h => h.id);
  const list = HEROES.filter(h => !q || h.name.toLowerCase().includes(q) || h.alias.some(a => a.includes(q)));

  document.getElementById('enemyModalGrid').innerHTML = list.map(hero => {
    const isPicked = alreadyPickedIds.includes(hero.id);
    return `
      <button ${isPicked ? 'disabled' : `onclick="selectEnemyHero('${hero.id}')"`}
        class="flex items-center gap-2.5 p-2 bg-obsidian border ${isPicked ? 'border-white/5 opacity-40 cursor-not-allowed' : 'border-white/10 hover:border-dire hover:bg-dire/10 cursor-pointer'} transition text-left">
        ${heroAvatarHtml(hero, 'w-11 h-9')}
        <div class="min-w-0">
          <div class="font-display font-semibold text-xs text-white truncate">${hero.name}</div>
          <div class="font-mono text-[10px] text-slate-400">${ATTR_META[hero.attr].label}</div>
        </div>
      </button>
    `;
  }).join('');
}

function selectEnemyHero(heroId) {
  const hero = HEROES.find(h => h.id === heroId);
  if (hero && state.selectingSlotIndex !== null) {
    state.enemyDraft[state.selectingSlotIndex] = hero;
    saveEnemyDraft();
    closeEnemyModal();
    renderEnemySlots();
    renderHeroGrid();
  }
}

function removeEnemy(slotIdx) {
  state.enemyDraft[slotIdx] = null;
  saveEnemyDraft();
  renderEnemySlots();
  renderHeroGrid();
}

document.getElementById('tempoTabs').addEventListener('click', (e) => {
  const btn = e.target.closest('.tempo-btn');
  if (!btn) return;
  state.tempoFilter = btn.dataset.tempo;
  document.querySelectorAll('.tempo-btn').forEach(b => {
    b.classList.remove('bg-aegis', 'text-obsidian', 'font-semibold');
    b.classList.add('text-slate-400');
  });
  btn.classList.add('bg-aegis', 'text-obsidian', 'font-semibold');
  btn.classList.remove('text-slate-400');
  renderHeroGrid();
});

document.getElementById('searchInput').addEventListener('input', (e) => { state.searchQuery = e.target.value; renderHeroGrid(); });
document.getElementById('enemyModalSearch').addEventListener('input', (e) => renderEnemyModalGrid(e.target.value));
document.getElementById('closeEnemyModal').addEventListener('click', closeEnemyModal);
document.getElementById('enemyModal').addEventListener('click', (e) => { if (e.target.id === 'enemyModal') closeEnemyModal(); });
document.getElementById('heroDrawerBackdrop').addEventListener('click', closeHeroDrawer);

document.getElementById('clearEnemyBtn').addEventListener('click', () => {
  state.enemyDraft = [null, null, null, null, null];
  saveEnemyDraft();
  renderEnemySlots();
  renderHeroGrid();
});

document.getElementById('randomEnemyBtn').addEventListener('click', () => {
  state.enemyDraft = [...HEROES].sort(() => 0.5 - Math.random()).slice(0, 5);
  saveEnemyDraft();
  renderEnemySlots();
  renderHeroGrid();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeHeroDrawer(); closeEnemyModal(); }
});

renderRoleTabs();
renderEnemySlots();
renderHeroGrid();
