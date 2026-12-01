/*
 * dsh-hermes-memory — browser half.
 *
 * Single file, no build step. Rendered through window.__ModuleLoader__; only
 * `react` is required. All visuals are inline <style> (removed with the
 * component) and every class carries the hm- prefix.
 *
 * Wire contract: CONTRACT.md §3
 *   GET  /hermes-memory/api/state
 *   POST /hermes-memory/api/op
 */
window.__ModuleLoader__.load({
  id: 'dsh-hermes-memory',
  factory(require) {
    const ReactModule = require('react');
    const React = ReactModule && ReactModule.createElement
      ? ReactModule
      : (ReactModule && ReactModule.default) || ReactModule;
    const h = React.createElement;
    const useState = React.useState || (ReactModule && ReactModule.useState);
    const useEffect = React.useEffect || (ReactModule && ReactModule.useEffect);
    const useRef = React.useRef || (ReactModule && ReactModule.useRef);
    const useMemo = React.useMemo || (ReactModule && ReactModule.useMemo);
    const useCallback = React.useCallback || (ReactModule && ReactModule.useCallback);

    /* ------------------------------------------------------------------ *
     * i18n
     * ------------------------------------------------------------------ */

    const DICT = {
      zh: {
        title: '记忆管理',
        refresh: '刷新',
        refreshing: '刷新中…',
        viewOverview: '概览',
        viewGraph: '图谱',
        loading: '正在读取记忆…',
        loadFailed: '读取记忆失败',
        loadFailedHint: '后端接口没有返回可用的状态。',
        retry: '重试',
        emptyStores: '没有找到记忆存储',
        emptyStoresHint: '检查 Host 半片的档案目录与活跃目录是否存在，然后刷新。',
        selectEntry: '选择一条记忆查看全文',
        selectEntryHint: '条目会在这里展开，档案条目只读，活跃条目可以编辑。',
        statStores: '存储',
        statEntries: '条目',
        statEntities: '实体',
        statBudget: '预算',
        statHealth: '健康问题',
        graphScale: '图谱规模',
        graphScaleValue: '{entities} 实体 · {links} 连线',
        budgetValue: '{chars}/{limit}',
        storesSection: '记忆存储',
        storesSectionHint: '按 profile 分组 · 点击卡片展开条目',
        storeCountIn: '{n} 个',
        storeMix: '{active} 活跃 · {archive} 档案',
        entriesMix: '活跃 {active} · 档案 {archive}',
        activeStores: '活跃存储',
        archiveStores: '档案存储',
        active: '活跃',
        archive: '档案',
        readonlyBadge: '只读·档案',
        writableBadge: '可写',
        writableOnlyArchive: '只读',
        entriesInStore: '{n} 条',
        filterPlaceholder: '过滤条目…',
        filterNoMatch: '没有匹配的条目',
        filterHits: '{n} 条命中',
        graphLinksValue: '{n} 条连线',
        budgetChip: 'MEMORY {m} · USER {u}',
        topSubtitle: '{archive} 只读档案 · {active} 可写活跃副本 · 会话注入 {inject}',
        importNote: '将写入活跃的 {file}（当前 {chars}/{limit} 字）；会话注入开启时，之后每个 DSH 会话都会带上它。',
        importCross: '跨文件：',
        charsValue: '{n} 字',
        overBudget: '超预算',
        unreadable: '不可读',
        emptyStore: '这个存储还没有条目',
        entryFallback: '第 {n} 条',
        entryIndex: '第 {n} 条',
        noEntities: '无实体',
        settingsSection: '设置',
        settingsHint: '这些开关会写回 Host 状态',
        injectLabel: 'DSH 会话使用这些记忆',
        injectHint: '关闭后，系统提示不再注入任何记忆内容。',
        archiveInjectLabel: '注入到会话',
        archiveInjectHint: '勾选的档案存储会作为只读背景资料注入系统提示。',
        injectOffHint: '总开关已关闭，勾选暂不生效。',
        budgetSection: '预算',
        budgetHint: '与 Hermes 套件共用同一份活跃副本；只允许在区间内下调。',
        budgetMemory: 'MEMORY 上限',
        budgetUser: 'USER 上限',
        budgetRange: '{min}–{max} 字符',
        budgetCurrent: '当前 {chars}/{limit}',
        budgetApply: '应用预算',
        budgetInvalid: '预算必须在 {min}–{max} 之间。',
        budgetNote: '上限不能超过 Hermes 本体（MEMORY {memoryMax} / USER {userMax}）；调低后新写入按新预算校验。',
        healthSection: '健康检查',
        healthHint: '重复、超预算与不可读文件',
        healthOk: '没有发现完全重复、超预算或不可读的文件。',
        healthDuplicates: '完全重复',
        healthOverBudget: '超预算',
        healthUnreadable: '不可读',
        detailKicker: '条目详情',
        detailChars: '{n} 字',
        detailIndex: '第 {n} 条',
        importTitle: '导入到活跃记忆',
        importMemory: '导入到 MEMORY',
        importUser: '导入到 USER',
        edit: '编辑',
        save: '保存',
        cancel: '取消',
        delete: '删除',
        deleteConfirm: '确认删除这条记忆？',
        confirmDelete: '确认删除',
        saving: '保存中…',
        importing: '导入中…',
        deleting: '删除中…',
        opDone: '已更新',
        opNetworkFailed: '请求失败',
        source: '来源',
        entityKind: '类型',
        entityKindGeneric: '实体',
        entityKindTopic: '主题',
        entityKindTool: '工具',
        entityKindPerson: '人物',
        entityKindProject: '项目',
        entityKindPlace: '地点',
        entityKindOrg: '组织',
        entityKindFile: '文件',
        entityKindConcept: '概念',
        entityKindPath: '路径',
        entityKindCode: '代码',
        degree: '连接',
        connectedEntries: '相连条目',
        connectedEntriesCount: '{n} 条',
        entityNoEntries: '这条实体没有相连的条目。',
        close: '关闭',
        clear: '清空',
        graphSearch: '搜索节点…（回车定位）',
        graphSearchHits: '{n} 命中',
        graphSearchNone: '无命中',
        groupBy: '分组',
        groupProfile: '按 profile',
        groupTarget: '按 MEMORY·USER',
        groupTopic: '按主题',
        groupNoTopic: '无主题',
        memory: 'MEMORY',
        user: 'USER',
        localGraph: '局部图',
        localDepth: '{n} 跳',
        localOnHint: '显示选中节点的 N 跳邻居',
        localOffHint: '关闭局部图',
        localDisableHint: '先选中一个节点',
        localActive: '局部图 {n} 跳',
        resetView: '复位视图',
        legend: '图例',
        entityNodes: '实体',
        entryNodes: '条目',
        graphEmpty: '没有可绘制的图谱数据',
        graphEmptyHint: 'Host 返回的 graph.nodes 为空；先确认记忆文件存在。',
        graphHint: '拖拽节点 · 滚轮缩放 · 空白处拖拽平移 · 双击复位',
        configOff: '已关闭',
        configOn: '已开启',
        notFoundEntry: '该条目已不存在，可能已被删除或改写。',
        notFoundEntity: '该实体已不存在，请刷新。',
      },
      en: {
        title: 'Memory manager',
        refresh: 'Refresh',
        refreshing: 'Refreshing…',
        viewOverview: 'Overview',
        viewGraph: 'Graph',
        loading: 'Loading memory…',
        loadFailed: 'Failed to load memory',
        loadFailedHint: 'The host returned no usable state.',
        retry: 'Retry',
        emptyStores: 'No memory stores found',
        emptyStoresHint: 'Check the archive and active directories on the host side, then refresh.',
        selectEntry: 'Select an entry to read it',
        selectEntryHint: 'Entries open here. Archive entries are read-only; active entries can be edited.',
        statStores: 'Stores',
        statEntries: 'Entries',
        statEntities: 'Entities',
        statBudget: 'Budget',
        statHealth: 'Health issues',
        graphScale: 'Graph scale',
        graphScaleValue: '{entities} entities · {links} links',
        budgetValue: '{chars}/{limit}',
        storesSection: 'Stores',
        storesSectionHint: 'Grouped by profile · click a card to expand entries',
        storeCountIn: '{n}',
        storeMix: '{active} active · {archive} archive',
        entriesMix: '{active} active · {archive} archive',
        activeStores: 'Active stores',
        archiveStores: 'Archive stores',
        active: 'Active',
        archive: 'Archive',
        readonlyBadge: 'Read-only · archive',
        writableBadge: 'Writable',
        writableOnlyArchive: 'Read-only',
        entriesInStore: '{n} entries',
        filterPlaceholder: 'Filter entries…',
        filterNoMatch: 'No matching entries',
        filterHits: '{n} hits',
        graphLinksValue: '{n} links',
        budgetChip: 'MEMORY {m} · USER {u}',
        topSubtitle: '{archive} read-only archives · {active} writable active · session injection {inject}',
        importNote: 'Writes the active {file} ({chars}/{limit} chars); while session injection is on, every later DSH session carries it.',
        importCross: 'Cross-file: ',
        charsValue: '{n} chars',
        overBudget: 'Over budget',
        unreadable: 'Unreadable',
        emptyStore: 'This store has no entries yet',
        entryFallback: 'Entry {n}',
        entryIndex: 'Entry {n}',
        noEntities: 'No entities',
        settingsSection: 'Settings',
        settingsHint: 'These switches are written back to the host',
        injectLabel: 'DSH sessions use this memory',
        injectHint: 'When off, no memory content is injected into the system prompt.',
        archiveInjectLabel: 'Inject into session',
        archiveInjectHint: 'Checked archive stores are injected as read-only background.',
        injectOffHint: 'Master switch is off, so checked stores are not injected.',
        budgetSection: 'Budgets',
        budgetHint: 'Shares the same active copy as the Hermes kit; only lowering is allowed.',
        budgetMemory: 'MEMORY cap',
        budgetUser: 'USER cap',
        budgetRange: '{min}–{max} chars',
        budgetCurrent: 'Now {chars}/{limit}',
        budgetApply: 'Apply budgets',
        budgetInvalid: 'Budgets must be between {min} and {max}.',
        budgetNote: 'Caps can never exceed Hermes itself (MEMORY {memoryMax} / USER {userMax}); new writes use the lowered cap.',
        healthSection: 'Health check',
        healthHint: 'Duplicates, over-budget and unreadable files',
        healthOk: 'No duplicate, over-budget or unreadable files found.',
        healthDuplicates: 'Duplicates',
        healthOverBudget: 'Over budget',
        healthUnreadable: 'Unreadable',
        detailKicker: 'Entry',
        detailChars: '{n} chars',
        detailIndex: 'Entry {n}',
        importTitle: 'Import into active memory',
        importMemory: 'Import to MEMORY',
        importUser: 'Import to USER',
        edit: 'Edit',
        save: 'Save',
        cancel: 'Cancel',
        delete: 'Delete',
        deleteConfirm: 'Delete this memory entry?',
        confirmDelete: 'Confirm delete',
        saving: 'Saving…',
        importing: 'Importing…',
        deleting: 'Deleting…',
        opDone: 'Updated',
        opNetworkFailed: 'Request failed',
        source: 'Source',
        entityKind: 'Kind',
        entityKindGeneric: 'entity',
        entityKindTopic: 'topic',
        entityKindTool: 'tool',
        entityKindPerson: 'person',
        entityKindProject: 'project',
        entityKindPlace: 'place',
        entityKindOrg: 'org',
        entityKindFile: 'file',
        entityKindConcept: 'concept',
        entityKindPath: 'path',
        entityKindCode: 'code',
        degree: 'Links',
        connectedEntries: 'Connected entries',
        connectedEntriesCount: '{n}',
        entityNoEntries: 'This entity has no connected entries.',
        close: 'Close',
        clear: 'Clear',
        graphSearch: 'Search nodes… (Enter to focus)',
        graphSearchHits: '{n} hits',
        graphSearchNone: 'No hits',
        groupBy: 'Color by',
        groupProfile: 'Profile',
        groupTarget: 'MEMORY·USER',
        groupTopic: 'Topic',
        groupNoTopic: 'No topic',
        memory: 'MEMORY',
        user: 'USER',
        localGraph: 'Local graph',
        localDepth: '{n}-hop',
        localOnHint: 'Show N-hop neighbours of the selected node',
        localOffHint: 'Turn local graph off',
        localDisableHint: 'Select a node first',
        localActive: 'Local graph · {n} hops',
        resetView: 'Reset view',
        legend: 'Legend',
        entityNodes: 'Entities',
        entryNodes: 'Entries',
        graphEmpty: 'No graph data to draw',
        graphEmptyHint: 'The host returned an empty graph.nodes; make sure memory files exist.',
        graphHint: 'Drag nodes · scroll to zoom · drag background to pan · double-click to reset',
        configOff: 'off',
        configOn: 'on',
        notFoundEntry: 'This entry no longer exists; it may have been deleted or rewritten.',
        notFoundEntity: 'This entity no longer exists; refresh to update.',
      },
    };

    const LANGUAGE = (function detectLanguage() {
      try {
        const raw = typeof navigator !== 'undefined' && navigator && typeof navigator.language === 'string'
          ? navigator.language.trim().toLowerCase()
          : '';
        if (!raw) return 'zh';
        return raw.startsWith('zh') ? 'zh' : 'en';
      } catch (err) {
        return 'zh';
      }
    })();

    function t(key, params) {
      const table = DICT[LANGUAGE] || DICT.zh;
      let text = table[key];
      if (text == null) text = DICT.zh[key];
      if (text == null) return String(key);
      if (params) {
        text = text.replace(/\{(\w+)\}/g, function replace(match, name) {
          return params[name] == null ? match : String(params[name]);
        });
      }
      return text;
    }

    /* ------------------------------------------------------------------ *
     * api — the only HTTP surface (CONTRACT.md §3)
     * ------------------------------------------------------------------ */

    const API_STATE = '/hermes-memory/api/state';
    const API_OP = '/hermes-memory/api/op';

    async function readJson(response) {
      try {
        return await response.json();
      } catch (err) {
        return null;
      }
    }

    const api = {
      async state() {
        const response = await fetch(API_STATE, {
          method: 'GET',
          headers: { accept: 'application/json' },
          credentials: 'same-origin',
        });
        const data = await readJson(response);
        if (!response.ok || !data || data.ok === false) {
          const reason = data && typeof data.error === 'string' && data.error
            ? data.error
            : 'HTTP ' + response.status;
          throw new Error(reason);
        }
        return data;
      },
      /** Returns the decoded body; callers must check `ok` themselves so the
       *  raw backend `error` string can be shown verbatim. */
      async op(payload) {
        const response = await fetch(API_OP, {
          method: 'POST',
          headers: { 'content-type': 'application/json', accept: 'application/json' },
          credentials: 'same-origin',
          body: JSON.stringify(payload),
        });
        const data = await readJson(response);
        if (!data || typeof data !== 'object') {
          throw new Error('HTTP ' + response.status);
        }
        return data;
      },
    };

    /* ------------------------------------------------------------------ *
     * pure helpers (unit-tested in _scratch)
     * ------------------------------------------------------------------ */

    const EMPTY_SET = new Set();

    function clamp(value, min, max) {
      if (!Number.isFinite(value)) return min;
      return value < min ? min : value > max ? max : value;
    }

    function hashString(input) {
      const text = String(input == null ? '' : input);
      let hash = 2166136261;
      for (let i = 0; i < text.length; i += 1) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
      }
      return hash >>> 0;
    }

    function hashUnit(input) {
      return hashString(input) / 4294967295;
    }

    function truncateLabel(text, max) {
      const value = String(text == null ? '' : text).replace(/\s+/g, ' ').trim();
      if (!value) return '';
      if (value.length <= max) return value;
      return value.slice(0, Math.max(1, max - 1)) + '…';
    }

    // 条目标题：有主题前缀用前缀，否则用正文前 40 字（不把「第 N 条」当唯一标识）。
    function entryTitle(entry) {
      if (!entry) return '';
      const label = entry.label == null ? '' : String(entry.label).trim();
      if (label) return label;
      return truncateLabel(entry.text, 40) || '';
    }

    function rgbLuminance(colorText) {
      if (typeof colorText !== 'string' || !colorText) return null;
      const rgb = colorText.match(/rgba?\(\s*([0-9.]+)[,\s]+([0-9.]+)[,\s]+([0-9.]+)/i);
      if (rgb) {
        const r = Number(rgb[1]);
        const g = Number(rgb[2]);
        const b = Number(rgb[3]);
        if (![r, g, b].every(Number.isFinite)) return null;
        return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      }
      const hex = colorText.trim().match(/^#([0-9a-f]{6})$/i);
      if (hex) {
        const value = parseInt(hex[1], 16);
        const r = (value >> 16) & 255;
        const g = (value >> 8) & 255;
        const b = value & 255;
        return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      }
      return null;
    }

    function detectDarkTheme() {
      try {
        if (typeof document === 'undefined' || !document.body) return false;
        const computed = typeof getComputedStyle === 'function'
          ? getComputedStyle(document.body)
          : null;
        const background = computed ? String(computed.backgroundColor || '') : '';
        const transparent = !background
          || background === 'transparent'
          || /^rgba?\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\s*\)$/.test(background);
        const luminance = transparent ? null : rgbLuminance(background);
        if (luminance != null) return luminance < 0.5;
        return document.body.hasAttribute('data-ds-dark-theme');
      } catch (err) {
        return false;
      }
    }

    const GRAPH_PALETTES = {
      dark: {
        dark: true,
        bg: '#101216',
        dot: 'rgba(226, 233, 255, 0.10)',
        dotSize: 1.15,
        link: 'rgba(196, 208, 236, 0.17)',
        linkHi: 'rgba(150, 186, 255, 0.9)',
        entity: '#8d94a3',
        entityStroke: 'rgba(255, 255, 255, 0.18)',
        entityLabel: '#a7aebc',
        label: '#e2e6ee',
        labelHalo: '#101216',
        ring: 'rgba(255, 255, 255, 0.92)',
        ringSoft: 'rgba(255, 255, 255, 0.35)',
        hit: '#f5c86b',
        groups: ['#7aa7ff', '#e29bff', '#ffb454', '#5fe0a8', '#ff8181', '#66d9e8', '#c9b6ff', '#f2d06b'],
      },
      light: {
        dark: false,
        bg: '#fbfbfd',
        dot: 'rgba(24, 32, 56, 0.12)',
        dotSize: 1.1,
        link: 'rgba(40, 52, 80, 0.22)',
        linkHi: 'rgba(45, 90, 200, 0.85)',
        entity: '#8a909b',
        entityStroke: 'rgba(20, 30, 50, 0.16)',
        entityLabel: '#707784',
        label: '#1f2329',
        labelHalo: '#fbfbfd',
        ring: 'rgba(24, 30, 44, 0.85)',
        ringSoft: 'rgba(24, 30, 44, 0.3)',
        hit: '#b26a00',
        groups: ['#2f6fed', '#a03bd8', '#b87400', '#12946a', '#cf4040', '#0d8fa8', '#6a5acd', '#a07d00'],
      },
    };

    function graphPalette(dark) {
      return dark ? GRAPH_PALETTES.dark : GRAPH_PALETTES.light;
    }

    function nodeRadius(node) {
      if (!node) return 4;
      const degree = Math.max(0, Number(node.degree) || 0);
      if (node.kind === 'entity') return Math.min(9, 2.8 + Math.sqrt(degree) * 0.8);
      return Math.min(22, 5.5 + Math.sqrt(degree) * 1.9);
    }

    function groupKeyOf(node, mode) {
      if (!node || node.kind !== 'entry') return null;
      if (mode === 'target') return node.target === 'user' ? 'user' : 'memory';
      if (mode === 'topic') return String(node.topic == null ? '' : node.topic).trim() || '__none';
      const profile = String(node.profile == null ? '' : node.profile).trim();
      return profile || 'active';
    }

    function groupSortRank(key, mode) {
      if (mode === 'target') {
        if (key === 'memory') return 0;
        if (key === 'user') return 1;
      }
      if (key === 'active') return 0;
      if (key === '__none') return 2;
      return 1;
    }

    function buildGroupColors(nodes, mode, palette) {
      const keys = [];
      const seen = new Set();
      for (let i = 0; i < nodes.length; i += 1) {
        const key = groupKeyOf(nodes[i], mode);
        if (key == null || seen.has(key)) continue;
        seen.add(key);
        keys.push(key);
      }
      keys.sort(function sortKeys(a, b) {
        const rank = groupSortRank(a, mode) - groupSortRank(b, mode);
        if (rank !== 0) return rank;
        return String(a).localeCompare(String(b), LANGUAGE === 'zh' ? 'zh-Hans-CN' : 'en');
      });
      const colorOf = new Map();
      for (let i = 0; i < keys.length; i += 1) {
        colorOf.set(keys[i], palette.groups[i % palette.groups.length]);
      }
      return { keys: keys, colorOf: colorOf };
    }

    function groupLabel(key, mode) {
      if (mode === 'target') return key === 'user' ? t('user') : t('memory');
      if (key === 'active') return t('active');
      if (key === '__none') return t('groupNoTopic');
      return key;
    }

    function groupNodeColor(node, mode, colorOf, palette) {
      if (!node || node.kind !== 'entry') return palette.entity;
      const key = groupKeyOf(node, mode);
      return (key != null && colorOf.get(key)) || palette.entity;
    }

    function buildAdjacency(links) {
      const adj = new Map();
      if (!Array.isArray(links)) return adj;
      for (let i = 0; i < links.length; i += 1) {
        const link = links[i];
        if (!link || typeof link.source !== 'string' || typeof link.target !== 'string') continue;
        if (link.source === link.target) continue;
        let from = adj.get(link.source);
        if (!from) { from = new Set(); adj.set(link.source, from); }
        from.add(link.target);
        let to = adj.get(link.target);
        if (!to) { to = new Set(); adj.set(link.target, to); }
        to.add(link.source);
      }
      return adj;
    }

    function neighborhoodSet(adj, startId, depth) {
      const result = new Set();
      if (!startId || !adj) return result;
      result.add(startId);
      if (!Number.isFinite(depth) || depth <= 0) return result;
      let frontier = [startId];
      for (let step = 0; step < depth; step += 1) {
        const next = [];
        for (let i = 0; i < frontier.length; i += 1) {
          const neighbours = adj.get(frontier[i]);
          if (!neighbours) continue;
          neighbours.forEach(function visit(id) {
            if (result.has(id)) return;
            result.add(id);
            next.push(id);
          });
        }
        if (!next.length) break;
        frontier = next;
      }
      return result;
    }

    function matchNodeIds(nodes, query) {
      const needle = String(query == null ? '' : query).trim().toLowerCase();
      if (!needle) return null;
      const hits = new Set();
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        if (!node) continue;
        const label = String(node.label == null ? '' : node.label).toLowerCase();
        const id = String(node.id == null ? '' : node.id).toLowerCase();
        if (label.indexOf(needle) !== -1 || id.indexOf(needle) !== -1) hits.add(node.id);
      }
      return hits;
    }

    function parseEntryNodeId(nodeId) {
      if (typeof nodeId !== 'string' || nodeId.slice(0, 2) !== 'n:') return null;
      const body = nodeId.slice(2);
      const hash = body.lastIndexOf('#');
      if (hash <= 0 || hash === body.length - 1) return null;
      const storeId = body.slice(0, hash);
      const index = Number(body.slice(hash + 1));
      if (!storeId || !Number.isFinite(index)) return null;
      return { storeId: storeId, index: index };
    }

    function entryNodeId(storeId, index) {
      return 'n:' + storeId + '#' + index;
    }

    /**
     * One force-directed integration step. Mutates node velocities and
     * positions; the layout is a plain JS model so it can be unit-tested in
     * Node without canvas.
     *
     * Forces: pairwise repulsion, link springs, weak centring gravity.
     */
    function simulateStep(nodes, edges, alpha) {
      const count = nodes.length;
      if (!count) return;
      const a = clamp(alpha, 0, 1);
      const repulsion = 2600;
      const spring = 0.05;
      const restLength = 46;
      const gravity = 0.0006;
      const damping = 0.82;

      for (let i = 0; i < count; i += 1) {
        const node = nodes[i];
        node.fx = 0;
        node.fy = 0;
      }

      for (let i = 0; i < count; i += 1) {
        const nodeA = nodes[i];
        for (let j = i + 1; j < count; j += 1) {
          const nodeB = nodes[j];
          let dx = nodeB.x - nodeA.x;
          let dy = nodeB.y - nodeA.y;
          let dist2 = dx * dx + dy * dy;
          if (dist2 < 9) {
            const jitter = 0.5 + ((nodeA.i * 37 + nodeB.i * 61) % 11) * 0.2;
            dx += jitter;
            dy -= jitter;
            dist2 = dx * dx + dy * dy;
            if (dist2 < 0.01) dist2 = 0.01;
          }
          const dist = Math.sqrt(dist2);
          const force = repulsion / dist2;
          const ux = dx / dist;
          const uy = dy / dist;
          nodeA.fx -= ux * force;
          nodeA.fy -= uy * force;
          nodeB.fx += ux * force;
          nodeB.fy += uy * force;
        }
      }

      for (let i = 0; i < edges.length; i += 1) {
        const edge = edges[i];
        const nodeA = nodes[edge.a];
        const nodeB = nodes[edge.b];
        if (!nodeA || !nodeB) continue;
        const dx = nodeB.x - nodeA.x;
        const dy = nodeB.y - nodeA.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
        const force = (dist - restLength) * spring;
        const ux = dx / dist;
        const uy = dy / dist;
        nodeA.fx += ux * force;
        nodeA.fy += uy * force;
        nodeB.fx -= ux * force;
        nodeB.fy -= uy * force;
      }

      for (let i = 0; i < count; i += 1) {
        const node = nodes[i];
        node.fx -= node.x * gravity;
        node.fy -= node.y * gravity;
        if (node.pinned) continue;
        node.vx = (node.vx + node.fx * a) * damping;
        node.vy = (node.vy + node.fy * a) * damping;
        const speed = Math.sqrt(node.vx * node.vx + node.vy * node.vy);
        if (speed > 9) {
          node.vx = (node.vx / speed) * 9;
          node.vy = (node.vy / speed) * 9;
        }
        node.x += node.vx;
        node.y += node.vy;
      }
    }

    function buildGraphModel(state) {
      const graph = state && state.graph ? state.graph : {};
      const rawNodes = Array.isArray(graph.nodes) ? graph.nodes : [];
      const rawLinks = Array.isArray(graph.links) ? graph.links : [];
      const nodes = [];
      const byId = new Map();
      for (let i = 0; i < rawNodes.length; i += 1) {
        const raw = rawNodes[i];
        if (!raw || typeof raw.id !== 'string' || !raw.id || byId.has(raw.id)) continue;
        const node = {
          i: nodes.length,
          id: raw.id,
          kind: raw.kind === 'entity' ? 'entity' : 'entry',
          label: typeof raw.label === 'string' ? raw.label : '',
          topic: '',
          degree: Number.isFinite(raw.degree) ? raw.degree : 0,
          chars: Number.isFinite(raw.chars) ? raw.chars : 0,
          entityKind: typeof raw.entityKind === 'string' ? raw.entityKind : '',
          storeId: typeof raw.storeId === 'string' ? raw.storeId : '',
          source: typeof raw.source === 'string' ? raw.source : '',
          profile: typeof raw.profile === 'string' ? raw.profile : '',
          target: typeof raw.target === 'string' ? raw.target : '',
          x: 0, y: 0, vx: 0, vy: 0, fx: 0, fy: 0,
          pinned: false,
        };
        nodes.push(node);
        byId.set(node.id, node);
      }

      const edges = [];
      const degreeCount = new Map();
      for (let i = 0; i < rawLinks.length; i += 1) {
        const link = rawLinks[i];
        if (!link || typeof link.source !== 'string' || typeof link.target !== 'string') continue;
        const from = byId.get(link.source);
        const to = byId.get(link.target);
        if (!from || !to || from === to) continue;
        edges.push({ a: from.i, b: to.i });
        degreeCount.set(from.id, (degreeCount.get(from.id) || 0) + 1);
        degreeCount.set(to.id, (degreeCount.get(to.id) || 0) + 1);
      }
      for (let i = 0; i < nodes.length; i += 1) {
        const computed = degreeCount.get(nodes[i].id) || 0;
        if (!nodes[i].degree) nodes[i].degree = computed;
      }

      // Topic grouping needs the store entry's topic prefix, not the graph
      // label: the host falls back to the preview when a prefix is missing.
      const topicByEntry = new Map();
      const topicStores = state && Array.isArray(state.stores) ? state.stores : [];
      for (let s = 0; s < topicStores.length; s += 1) {
        const store = topicStores[s];
        if (!store || typeof store.id !== 'string' || !Array.isArray(store.entries)) continue;
        for (let e = 0; e < store.entries.length; e += 1) {
          const entry = store.entries[e];
          if (!entry) continue;
          topicByEntry.set(
            entryNodeId(store.id, Number.isFinite(entry.index) ? entry.index : e),
            String(entry.label == null ? '' : entry.label).trim(),
          );
        }
      }
      for (let i = 0; i < nodes.length; i += 1) {
        if (nodes[i].kind === 'entry') nodes[i].topic = topicByEntry.get(nodes[i].id) || '';
      }

      const radius = Math.max(240, Math.sqrt(nodes.length) * 36);
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        const angle = hashUnit(node.id) * Math.PI * 2;
        const spread = Math.sqrt((i + 1) / Math.max(1, nodes.length));
        node.x = Math.cos(angle) * radius * spread * 1.25;
        node.y = Math.sin(angle) * radius * spread;
      }

      return { nodes: nodes, edges: edges, byId: byId, adj: buildAdjacency(rawLinks) };
    }

    function deriveStats(state) {
      const raw = state && state.stats ? state.stats : {};
      const stores = state && Array.isArray(state.stores) ? state.stores : [];
      let entryCount = 0;
      for (let i = 0; i < stores.length; i += 1) {
        const entries = stores[i] && Array.isArray(stores[i].entries) ? stores[i].entries : [];
        entryCount += entries.length;
      }
      const activeMemory = stores.find(function findMemory(store) {
        return store && store.source === 'active' && store.target === 'memory';
      });
      const activeUser = stores.find(function findUser(store) {
        return store && store.source === 'active' && store.target === 'user';
      });
      const memoryChars = Number.isFinite(raw.memoryChars)
        ? raw.memoryChars
        : (activeMemory && Number.isFinite(activeMemory.chars) ? activeMemory.chars : 0);
      const memoryLimit = Number.isFinite(raw.memoryLimit)
        ? raw.memoryLimit
        : (activeMemory && Number.isFinite(activeMemory.limit) ? activeMemory.limit : 0);
      const userChars = Number.isFinite(raw.userChars)
        ? raw.userChars
        : (activeUser && Number.isFinite(activeUser.chars) ? activeUser.chars : 0);
      const userLimit = Number.isFinite(raw.userLimit)
        ? raw.userLimit
        : (activeUser && Number.isFinite(activeUser.limit) ? activeUser.limit : 0);
      const health = state && state.health ? state.health : {};
      const healthCount = (Array.isArray(health.duplicates) ? health.duplicates.length : 0)
        + (Array.isArray(health.overBudget) ? health.overBudget.length : 0)
        + (Array.isArray(health.unreadable) ? health.unreadable.length : 0);
      return {
        // Prefer the host totals (archive + active) so the header matches the
        // cards that are actually rendered; fall back to counting.
        storeCount: Number.isFinite(raw.totalStoreCount) ? raw.totalStoreCount : stores.length,
        entryCount: Number.isFinite(raw.totalEntryCount) ? raw.totalEntryCount : entryCount,
        activeStoreCount: stores.filter(function active(store) { return store && store.source === 'active'; }).length,
        activeEntryCount: stores.reduce(function sum(total, store) {
          return store && store.source === 'active' && Array.isArray(store.entries) ? total + store.entries.length : total;
        }, 0),
        entityCount: Number.isFinite(raw.entityCount) ? raw.entityCount : 0,
        linkCount: Number.isFinite(raw.linkCount) ? raw.linkCount : 0,
        memoryChars: memoryChars,
        memoryLimit: memoryLimit,
        userChars: userChars,
        userLimit: userLimit,
        healthCount: healthCount,
      };
    }

    function storeProfileLabel(store) {
      if (!store) return '';
      if (store.source === 'active') return t('active');
      return String(store.profile == null ? '' : store.profile);
    }

    function storeFileLabel(store) {
      if (!store) return '';
      return store.target === 'user' ? 'USER.md' : 'MEMORY.md';
    }

    function storeLongLabel(store) {
      if (!store) return '';
      const profile = storeProfileLabel(store);
      return profile ? profile + ' · ' + storeFileLabel(store) : storeFileLabel(store);
    }

    function groupStores(stores) {
      const groups = [];
      const index = new Map();
      for (let i = 0; i < stores.length; i += 1) {
        const store = stores[i];
        if (!store) continue;
        const key = store.source === 'active' ? 'active' : 'archive:' + String(store.profile == null ? '' : store.profile);
        let group = index.get(key);
        if (!group) {
          group = {
            key: key,
            source: store.source === 'active' ? 'active' : 'archive',
            profile: String(store.profile == null ? '' : store.profile),
            stores: [],
          };
          index.set(key, group);
          groups.push(group);
        }
        group.stores.push(store);
      }
      // Active (writable) stores first, archives keep the host order.
      groups.sort(function activeFirst(a, b) {
        return (a.source === 'active' ? 0 : 1) - (b.source === 'active' ? 0 : 1);
      });
      return groups;
    }

    function entityKindLabel(kind) {
      const value = String(kind == null ? '' : kind).toLowerCase();
      if (!value) return t('entityKindGeneric');
      const keys = {
        topic: 'entityKindTopic',
        tool: 'entityKindTool',
        person: 'entityKindPerson',
        project: 'entityKindProject',
        place: 'entityKindPlace',
        org: 'entityKindOrg',
        file: 'entityKindFile',
        concept: 'entityKindConcept',
        path: 'entityKindPath',
        code: 'entityKindCode',
      };
      const dictKey = keys[value];
      return dictKey ? t(dictKey) : value;
    }

    function percentText(chars, limit) {
      if (!Number.isFinite(limit) || limit <= 0) return '–';
      return Math.round((chars / limit) * 100) + '%';
    }

    function healthText(item) {
      if (item == null) return '';
      if (typeof item === 'string') return item;
      if (typeof item !== 'object') return String(item);
      if (typeof item.message === 'string' && item.message) return item.message;
      if (typeof item.text === 'string' && item.text) return item.text;
      if (typeof item.path === 'string' && item.path) return item.path;
      if (typeof item.storeId === 'string') return item.storeId;
      try {
        return JSON.stringify(item);
      } catch (err) {
        return String(item);
      }
    }

    /* ------------------------------------------------------------------ *
     * small components
     * ------------------------------------------------------------------ */

    function SvgIcon({ size, active, children, viewBox }) {
      const dimension = Math.max(10, Number(size) || 16);
      return h('svg', {
        width: dimension,
        height: dimension,
        viewBox: viewBox || '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: active ? 1.9 : 1.6,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
        focusable: 'false',
        style: { display: 'block', flex: 'none' },
      }, children);
    }

    function SidebarIcon({ size, active }) {
      const dimension = Math.max(12, Number(size) || 18);
      const filled = active ? 'currentColor' : 'none';
      return h('svg', {
        width: dimension,
        height: dimension,
        viewBox: '0 0 24 24',
        fill: 'none',
        'aria-hidden': 'true',
        focusable: 'false',
        style: { display: 'block' },
      },
        h('g', {
          stroke: 'currentColor',
          strokeWidth: active ? 1.7 : 1.5,
          strokeLinecap: 'round',
        },
          h('path', { d: 'M12 12 5.2 6.6M12 12l6.9-5.1M12 12l-6 5.7M12 12l6.3 5.5' }),
          h('circle', { cx: 12, cy: 12, r: 2.7, fill: 'currentColor', stroke: 'none' }),
          h('circle', { cx: 5, cy: 6.4, r: 1.8, fill: filled }),
          h('circle', { cx: 19, cy: 6.9, r: 1.8, fill: filled }),
          h('circle', { cx: 6, cy: 17.8, r: 1.8, fill: filled }),
          h('circle', { cx: 18.4, cy: 17.5, r: 1.8, fill: filled })),
      );
    }

    function IconRefresh(props) {
      return h(SvgIcon, props,
        h('path', { d: 'M20 11.5A8 8 0 1 0 18.3 17' }),
        h('path', { d: 'M20 4.5v7h-7' }));
    }

    function IconClose(props) {
      return h(SvgIcon, props,
        h('path', { d: 'M6 6l12 12M18 6L6 18' }));
    }

    function IconSearch(props) {
      return h(SvgIcon, props,
        h('circle', { cx: 11, cy: 11, r: 6.5 }),
        h('path', { d: 'M16 16l4.2 4.2' }));
    }

    function IconChevron(props) {
      return h(SvgIcon, props, h('path', { d: 'M8.5 5.5 15 12l-6.5 6.5' }));
    }

    function IconEdit(props) {
      return h(SvgIcon, props,
        h('path', { d: 'M4 20h4.2L20 8.2 15.8 4 4 15.8V20z' }),
        h('path', { d: 'M13.8 6l4.2 4.2' }));
    }

    function IconTrash(props) {
      return h(SvgIcon, props,
        h('path', { d: 'M4 7h16M9.5 7V4.8h5V7M6.5 7l.9 12.2h9.2L17.5 7' }),
        h('path', { d: 'M10.2 11v5.2M13.8 11v5.2' }));
    }

    function IconImport(props) {
      return h(SvgIcon, props,
        h('path', { d: 'M12 4v11' }),
        h('path', { d: 'M7.8 11.2 12 15.4l4.2-4.2' }),
        h('path', { d: 'M5 19.5h14' }));
    }

    function IconReset(props) {
      return h(SvgIcon, props,
        h('path', { d: 'M4 9V4h5' }),
        h('path', { d: 'M4.8 9.2A8.2 8.2 0 1 1 12 20.2' }));
    }

    function IconGraph(props) {
      return h(SvgIcon, props,
        h('circle', { cx: 6, cy: 7, r: 2.2 }),
        h('circle', { cx: 18, cy: 8, r: 2.2 }),
        h('circle', { cx: 11, cy: 18, r: 2.2 }),
        h('path', { d: 'M8 8.4 15.9 7.9M7.4 9l2.5 7.1M16.5 10.1l-4.2 6' }));
    }

    function IconList(props) {
      return h(SvgIcon, props,
        h('path', { d: 'M4 6.5h16M4 12h16M4 17.5h10' }));
    }

    function IconCheck(props) {
      return h(SvgIcon, props, h('path', { d: 'M5 12.5 10 17.5 19.5 7' }));
    }

    function IconAlert(props) {
      return h(SvgIcon, props,
        h('path', { d: 'M12 4.5 21 20H3L12 4.5z' }),
        h('path', { d: 'M12 10v4.4M12 17.3v.2' }));
    }

    function Badge({ tone, children }) {
      return h('span', { className: 'hm-badge hm-badge-' + (tone || 'neutral') }, children);
    }

    function BudgetBar({ chars, limit, over }) {
      const hasLimit = Number.isFinite(limit) && limit > 0;
      const ratio = hasLimit ? clamp(chars / limit, 0, 1) : 0;
      const isOver = Boolean(over);
      const percent = hasLimit && chars > 0 ? Math.max(ratio * 100, 2) : 0;
      return h('div', { className: 'hm-budget' + (isOver ? ' hm-is-over' : '') },
        hasLimit
          ? h('div', { className: 'hm-budget-track' },
            h('div', { className: 'hm-budget-fill', style: { width: percent + '%' } }))
          : null,
        h('div', { className: 'hm-budget-text' },
          h('span', null, hasLimit ? t('budgetValue', { chars: chars, limit: limit }) : String(chars)),
          isOver ? h('span', { className: 'hm-warn-text' }, t('overBudget')) : null),
      );
    }

    function Toggle({ checked, onChange, disabled, label }) {
      return h('button', {
        type: 'button',
        role: 'switch',
        'aria-checked': checked ? 'true' : 'false',
        'aria-label': label || undefined,
        className: 'hm-toggle' + (checked ? ' hm-is-on' : '') + (disabled ? ' hm-is-disabled' : ''),
        disabled: Boolean(disabled),
        onClick: function toggle() { if (!disabled) onChange(!checked); },
      }, h('span', { className: 'hm-toggle-knob' }));
    }

    function Checkbox({ checked, onChange, disabled, label }) {
      return h('button', {
        type: 'button',
        role: 'checkbox',
        'aria-checked': checked ? 'true' : 'false',
        className: 'hm-check' + (checked ? ' hm-is-on' : '') + (disabled ? ' hm-is-disabled' : ''),
        disabled: Boolean(disabled),
        onClick: function toggle() { if (!disabled) onChange(!checked); },
      },
        h('span', { className: 'hm-check-box' }, checked ? h(IconCheck, { size: 11 }) : null),
        h('span', { className: 'hm-check-label' }, label));
    }

    function SectionHead({ title, hint, extra }) {
      return h('div', { className: 'hm-section-head' },
        h('div', { className: 'hm-section-heading' },
          h('h2', { className: 'hm-section-title' }, title),
          hint ? h('span', { className: 'hm-section-hint' }, hint) : null),
        extra || null);
    }

    function DetailPlaceholder() {
      return h('div', { className: 'hm-detail-placeholder' },
        h('div', { className: 'hm-detail-placeholder-glyph' }, h(SidebarIcon, { size: 30, active: false })),
        h('p', { className: 'hm-detail-placeholder-title' }, t('selectEntry')),
        h('p', { className: 'hm-detail-placeholder-hint' }, t('selectEntryHint')));
    }

    function StoreCard({ store, expanded, selectedKey, onToggle, onSelectEntry, entityMap, query }) {
      const entries = Array.isArray(store.entries) ? store.entries : [];
      const active = store.source === 'active';
      const chars = Number.isFinite(store.chars) ? store.chars : 0;
      const limit = Number.isFinite(store.limit) ? store.limit : 0;
      // Archive stores only show usage; only the active copy is budget-checked.
      const overBudget = store.overBudget === true || (active && limit > 0 && chars > limit);
      const needle = query ? String(query).trim().toLowerCase() : '';
      const shown = needle
        ? entries.filter(function hit(entry) {
          const haystack = String(entry.label || '') + '\n' + String(entry.text || '') + '\n' + String(entry.preview || '');
          return haystack.toLowerCase().indexOf(needle) >= 0;
        })
        : entries;
      const open = Boolean(expanded) || (Boolean(needle) && shown.length > 0);
      return h('article', { className: 'hm-card' + (open ? ' hm-is-open' : '') },
        h('button', {
          type: 'button',
          className: 'hm-card-head',
          'aria-expanded': open ? 'true' : 'false',
          onClick: function toggleStore() { onToggle(store.id); },
        },
          h('div', { className: 'hm-card-top' },
            h(Badge, { tone: active ? 'active' : 'archive' }, active ? t('writableBadge') : t('readonlyBadge')),
            h('span', { className: 'hm-card-file' }, storeFileLabel(store)),
            h('span', { className: 'hm-card-profile' }, storeProfileLabel(store))),
          h('div', { className: 'hm-card-meta' },
            h('span', null, t('entriesInStore', { n: entries.length })
              + (needle ? ' · ' + t('filterHits', { n: shown.length }) : '')),
            store.readable === false
              ? h('span', { className: 'hm-warn-text' }, t('unreadable'))
              : null,
            store.overBudget || overBudget ? h('span', { className: 'hm-warn-text' }, t('overBudget')) : null),
          h(BudgetBar, { chars: chars, limit: limit, over: overBudget }),
          h('div', { className: 'hm-card-foot' },
            h('span', { className: 'hm-card-path', title: store.path || '' }, store.path || ''),
            h('span', { className: 'hm-chevron' + (open ? ' hm-is-open' : '') }, h(IconChevron, { size: 13 })))),
        open
          ? h('div', { className: 'hm-entries' },
            shown.length
              ? shown.map(function renderEntry(entry) {
                const key = store.id + '#' + entry.index;
                return h('button', {
                  type: 'button',
                  key: key,
                  className: 'hm-entry' + (selectedKey === key ? ' hm-is-active' : ''),
                  onClick: function selectEntry() { onSelectEntry(store.id, entry.index); },
                },
                  h('div', { className: 'hm-entry-title' },
                    h('span', { className: 'hm-entry-label' }, entryTitle(entry)),
                    h('span', { className: 'hm-entry-idx' }, '#' + entry.index)),
                  h('div', { className: 'hm-entry-preview' }, entry.preview || truncateLabel(entry.text, 90)),
                  h('div', { className: 'hm-entry-meta' },
                    h('span', null, t('charsValue', { n: Number.isFinite(entry.chars) ? entry.chars : (entry.text || '').length })),
                    renderEntityTags(entry, entityMap)));
              })
              : h('div', { className: 'hm-entries-empty' }, needle ? t('filterNoMatch') : t('emptyStore')))
          : null,
      );
    }

    function renderEntityTags(entry, entityMap) {
      const ids = Array.isArray(entry.entityIds) ? entry.entityIds : [];
      if (!ids.length) return h('span', { className: 'hm-entry-no-entity' }, t('noEntities'));
      const max = 3;
      const chips = ids.slice(0, max).map(function chip(id) {
        const entity = entityMap.get(id);
        const name = entity && entity.name ? entity.name : String(id).split(':').pop();
        return h('span', { className: 'hm-tag', key: id }, name);
      });
      if (ids.length > max) {
        chips.push(h('span', { className: 'hm-tag hm-tag-more', key: '__more' }, '+' + (ids.length - max)));
      }
      return chips;
    }

    /* ------------------------------------------------------------------ *
     * Page
     * ------------------------------------------------------------------ */

    function Page() {
      const [data, setData] = useState(null);
      const [loading, setLoading] = useState(true);
      const [loadError, setLoadError] = useState('');
      const [view, setView] = useState('overview');
      const [selection, setSelection] = useState(null);
      const [drawerOpen, setDrawerOpen] = useState(false);
      const [openStores, setOpenStores] = useState({});
      const [overviewQuery, setOverviewQuery] = useState('');
      const [op, setOp] = useState({ busy: '', error: '', message: '' });
      const [themeDark, setThemeDark] = useState(function initialDark() { return detectDarkTheme(); });
      const aliveRef = useRef(true);
      const wide = useMediaQuery('(min-width: 1080px)');

      useEffect(function trackMount() {
        aliveRef.current = true;
        return function unmount() { aliveRef.current = false; };
      }, []);

      useEffect(function watchTheme() {
        function update() { setThemeDark(detectDarkTheme()); }
        update();
        if (typeof MutationObserver !== 'function' || typeof document === 'undefined' || !document.body) return undefined;
        const observer = new MutationObserver(update);
        observer.observe(document.body, { attributes: true, attributeFilter: ['class', 'style', 'data-ds-dark-theme'] });
        if (document.documentElement && document.documentElement !== document.body) {
          observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-ds-dark-theme'] });
        }
        let mediaQuery = null;
        if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
          mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
          if (typeof mediaQuery.addEventListener === 'function') mediaQuery.addEventListener('change', update);
        }
        return function cleanup() {
          observer.disconnect();
          if (mediaQuery && typeof mediaQuery.removeEventListener === 'function') {
            mediaQuery.removeEventListener('change', update);
          }
        };
      }, []);

      const load = useCallback(async function loadState(silent) {
        if (!silent) setLoading(true);
        try {
          const next = await api.state();
          if (!aliveRef.current) return;
          setData(next);
          setLoadError('');
        } catch (err) {
          if (!aliveRef.current) return;
          setLoadError(String((err && err.message) || err));
        } finally {
          if (aliveRef.current && !silent) setLoading(false);
        }
      }, []);

      useEffect(function initialLoad() { load(false); }, [load]);

      useEffect(function closeOnEscape() {
        if (!selection || typeof window === 'undefined' || typeof window.addEventListener !== 'function') return undefined;
        function onKeyDown(event) {
          if (!event || event.key !== 'Escape') return;
          setSelection(null);
          setDrawerOpen(false);
        }
        window.addEventListener('keydown', onKeyDown);
        return function cleanup() { window.removeEventListener('keydown', onKeyDown); };
      }, [selection]);

      useEffect(function dismissNotice() {
        if (!op.message) return undefined;
        const message = op.message;
        const timer = setTimeout(function clear() {
          setOp(function apply(previous) {
            return previous.message === message ? { busy: previous.busy, error: previous.error, message: '' } : previous;
          });
        }, 5200);
        return function cancel() { clearTimeout(timer); };
      }, [op.message]);

      const runOp = useCallback(async function runOp(payload, after) {
        setOp({ busy: payload.action, error: '', message: '' });
        try {
          const result = await api.op(payload);
          if (!aliveRef.current) return false;
          if (!result || result.ok === false) {
            setOp({
              busy: '',
              error: result && typeof result.error === 'string' && result.error ? result.error : t('opNetworkFailed'),
              message: '',
            });
            return false;
          }
          setOp({
            busy: '',
            error: '',
            message: typeof result.message === 'string' && result.message ? result.message : t('opDone'),
          });
          await load(true);
          if (after) after(result);
          return true;
        } catch (err) {
          if (!aliveRef.current) return false;
          setOp({ busy: '', error: String((err && err.message) || err), message: '' });
          return false;
        }
      }, [load]);

      const storeById = useMemo(function indexStores() {
        const map = new Map();
        const stores = data && Array.isArray(data.stores) ? data.stores : [];
        for (let i = 0; i < stores.length; i += 1) {
          if (stores[i] && typeof stores[i].id === 'string') map.set(stores[i].id, stores[i]);
        }
        return map;
      }, [data]);

      const entityById = useMemo(function indexEntities() {
        const map = new Map();
        const entities = data && Array.isArray(data.entities) ? data.entities : [];
        for (let i = 0; i < entities.length; i += 1) {
          const entity = entities[i];
          if (!entity || typeof entity.id !== 'string') continue;
          map.set(entity.id, {
            id: entity.id,
            name: typeof entity.name === 'string' && entity.name ? entity.name : String(entity.id).split(':').pop(),
            kind: typeof entity.kind === 'string' ? entity.kind : '',
            count: Number.isFinite(entity.count) ? entity.count : 0,
          });
        }
        return map;
      }, [data]);

      const entityEntries = useMemo(function indexEntityEntries() {
        const out = new Map();
        const graph = data && data.graph;
        if (!graph || !Array.isArray(graph.nodes) || !Array.isArray(graph.links)) return out;
        const nodes = new Map();
        for (let i = 0; i < graph.nodes.length; i += 1) {
          const node = graph.nodes[i];
          if (node && typeof node.id === 'string') nodes.set(node.id, node);
        }
        for (let i = 0; i < graph.links.length; i += 1) {
          const link = graph.links[i];
          if (!link) continue;
          const left = nodes.get(link.source);
          const right = nodes.get(link.target);
          if (!left || !right) continue;
          let entity = null;
          let entry = null;
          if (left.kind === 'entity' && right.kind === 'entry') { entity = left; entry = right; }
          else if (left.kind === 'entry' && right.kind === 'entity') { entity = right; entry = left; }
          if (!entity || !entry) continue;
          const list = out.get(entity.id) || [];
          list.push(entry);
          out.set(entity.id, list);
        }
        return out;
      }, [data]);

      const selectedEntry = selection && selection.type === 'entry'
        ? (function resolveEntry() {
          const store = storeById.get(selection.storeId);
          if (!store || !Array.isArray(store.entries)) return { store: store || null, entry: null };
          const entry = store.entries.find(function byIndex(item) { return item && item.index === selection.index; });
          return { store: store, entry: entry || null };
        })()
        : { store: null, entry: null };
      const selectedEntity = selection && selection.type === 'entity'
        ? entityById.get(selection.entityId) || null
        : null;
      const selectedKey = selection && selection.type === 'entry'
        ? selection.storeId + '#' + selection.index
        : '';
      const selectedNodeId = selection
        ? (selection.type === 'entity' ? selection.entityId : entryNodeId(selection.storeId, selection.index))
        : null;

      const closeDetail = useCallback(function close() {
        setSelection(null);
        setDrawerOpen(false);
      }, []);
      const closeDrawer = useCallback(function close() { setDrawerOpen(false); }, []);
      const selectEntry = useCallback(function select(storeId, index) {
        setSelection({ type: 'entry', storeId: storeId, index: index });
        setDrawerOpen(true);
        setOp(function keep(previous) { return { busy: previous.busy, error: '', message: previous.message }; });
      }, []);
      const selectEntity = useCallback(function select(storeId, index) {
        setSelection({ type: 'entry', storeId: storeId, index: index });
        setDrawerOpen(true);
      }, []);
      const pickNode = useCallback(function pick(node) {
        if (!node) { setSelection(null); setDrawerOpen(false); return; }
        setDrawerOpen(true);
        setOp(function clearError(previous) { return { busy: previous.busy, error: '', message: previous.message }; });
        if (node.kind === 'entity') {
          setSelection({ type: 'entity', entityId: node.id });
          return;
        }
        const parsed = parseEntryNodeId(node.id);
        if (parsed) setSelection({ type: 'entry', storeId: parsed.storeId, index: parsed.index });
      }, []);

      const toggleStore = useCallback(function toggle(storeId) {
        setOpenStores(function flip(previous) {
          const next = Object.assign({}, previous);
          next[storeId] = !next[storeId];
          return next;
        });
      }, []);

      const stats = useMemo(function computeStats() { return deriveStats(data); }, [data]);
      const stores = data && Array.isArray(data.stores) ? data.stores : [];

      const toggleInject = useCallback(function toggleInject(enabled) {
        const config = (data && data.config) || {};
        const ids = Array.isArray(config.archiveInjectedStoreIds) ? config.archiveInjectedStoreIds : [];
        runOp({ action: 'settings', injectEnabled: Boolean(enabled), archiveInjectedStoreIds: ids });
      }, [data, runOp]);

      const toggleArchiveStore = useCallback(function toggleArchive(storeId, enabled) {
        const config = (data && data.config) || {};
        const current = Array.isArray(config.archiveInjectedStoreIds) ? config.archiveInjectedStoreIds.slice() : [];
        const next = current.filter(function keep(id) { return id !== storeId; });
        if (enabled) next.push(storeId);
        runOp({
          action: 'settings',
          injectEnabled: config.injectEnabled !== false,
          archiveInjectedStoreIds: next,
        });
      }, [data, runOp]);

      const saveLimits = useCallback(function saveLimits(limits) {
        const config = (data && data.config) || {};
        const ids = Array.isArray(config.archiveInjectedStoreIds) ? config.archiveInjectedStoreIds.slice() : [];
        runOp({
          action: 'settings',
          injectEnabled: config.injectEnabled !== false,
          archiveInjectedStoreIds: ids,
          limits: { memory: limits.memory, user: limits.user },
        });
      }, [data, runOp]);

      const saveEntry = useCallback(function saveEntry(store, entry, text) {
        return runOp({ action: 'patch', target: store.target === 'user' ? 'user' : 'memory', oldText: entry.text, newText: text });
      }, [runOp]);

      const deleteEntry = useCallback(function deleteEntry(store, entry) {
        return runOp({ action: 'remove', target: store.target === 'user' ? 'user' : 'memory', oldText: entry.text }, function afterDelete() {
          setSelection(null);
        });
      }, [runOp]);

      const importEntry = useCallback(function importEntry(store, entry, target) {
        return runOp({
          action: 'import',
          fromStoreId: store.id,
          entryIndex: entry.index,
          target: target === 'user' ? 'user' : 'memory',
        });
      }, [runOp]);

      const injectEnabled = data && data.config ? data.config.injectEnabled !== false : true;

      const renderDetail = function renderDetail(onClose) {
        if (!selection) return null;
        if (selection.type === 'entity') {
          return h(EntityDetail, {
            entity: selectedEntity,
            entries: (selectedEntity && entityEntries.get(selectedEntity.id)) || [],
            data: data,
            storeById: storeById,
            onPickEntry: selectEntity,
            onClose: onClose,
          });
        }
        return h(EntryDetail, {
          store: selectedEntry.store,
          entry: selectedEntry.entry,
          entityMap: entityById,
          op: op,
          injectEnabled: injectEnabled,
          onSave: saveEntry,
          onDelete: deleteEntry,
          onImport: importEntry,
          onClose: onClose,
        });
      };
      const detail = selection ? renderDetail(closeDetail) : null;
      const drawerDetail = drawerOpen ? renderDetail(closeDrawer) : null;

      const topStats = h('div', { className: 'hm-stats-inline' },
        h('span', { className: 'hm-chip' }, t('statStores'), h('b', null, stats.storeCount)),
        h('span', { className: 'hm-chip' }, t('statEntries'), h('b', null, stats.entryCount)),
        h('span', { className: 'hm-chip' }, t('statEntities'), h('b', null, stats.entityCount)),
        h('span', {
          className: 'hm-chip',
          title: t('memory') + ' ' + stats.memoryChars + '/' + stats.memoryLimit + ' · '
            + t('user') + ' ' + stats.userChars + '/' + stats.userLimit,
        },
          t('statBudget'),
          h('b', null, t('budgetChip', {
            m: percentText(stats.memoryChars, stats.memoryLimit),
            u: percentText(stats.userChars, stats.userLimit),
          }))));

      return h('div', { className: 'hm-root' + (themeDark ? ' hm-is-dark' : '') },
        h('style', null, CSS),
        h('header', { className: 'hm-topbar' },
          h('div', { className: 'hm-title-wrap' },
            h('span', { className: 'hm-title-mark' }, h(SidebarIcon, { size: 17, active: true })),
            h('div', { className: 'hm-title-text' },
              h('h1', { className: 'hm-title' }, t('title')),
              h('div', { className: 'hm-top-sub' }, t('topSubtitle', {
                archive: Math.max(0, stats.storeCount - (stats.activeStoreCount || 0)),
                active: stats.activeStoreCount || 0,
                inject: injectEnabled ? t('configOn') : t('configOff'),
              })))),
          topStats,
          h('div', { className: 'hm-top-actions' },
            h('button', {
              type: 'button',
              className: 'hm-btn hm-is-small' + (loading ? ' hm-is-busy' : ''),
              onClick: function refresh() { load(false); },
              disabled: loading,
              title: t('refresh'),
            },
              h(IconRefresh, { size: 13, active: false }),
              h('span', null, loading ? t('refreshing') : t('refresh'))),
            h('div', { className: 'hm-seg', role: 'tablist' },
              h('button', {
                type: 'button',
                role: 'tab',
                'aria-selected': view === 'overview' ? 'true' : 'false',
                className: view === 'overview' ? 'hm-is-on' : '',
                onClick: function overview() { setView('overview'); setDrawerOpen(false); },
              }, h(IconList, { size: 13 }), h('span', null, t('viewOverview'))),
              h('button', {
                type: 'button',
                role: 'tab',
                'aria-selected': view === 'graph' ? 'true' : 'false',
                className: view === 'graph' ? 'hm-is-on' : '',
                onClick: function graph() { setView('graph'); setDrawerOpen(false); },
              }, h(IconGraph, { size: 13 }), h('span', null, t('viewGraph')))))),

        op.message ? h('div', { className: 'hm-banner hm-is-ok' },
          h(IconCheck, { size: 13 }), h('span', { className: 'hm-banner-text' }, op.message)) : null,

        data && loadError
          ? h('div', { className: 'hm-banner hm-is-error' },
            h(IconAlert, { size: 13 }),
            h('span', { className: 'hm-banner-text' }, t('loadFailed') + ': ' + loadError),
            h('button', { type: 'button', className: 'hm-btn hm-is-small', onClick: function retry() { load(false); } }, t('retry')))
          : null,

        h('div', { className: 'hm-content' },
          !data && loading ? h(LoadingState) : null,
          !data && !loading && loadError
            ? h(ErrorState, { message: loadError, onRetry: function retry() { load(false); } })
            : null,
          data
            ? (view === 'graph'
              ? h(GraphView, {
                data: data,
                dark: themeDark,
                selectedNodeId: selectedNodeId,
                onPickNode: pickNode,
              })
              : h(Overview, {
                data: data,
                stats: stats,
                detail: detail,
                wide: wide,
                selection: selection,
                selectedKey: selectedKey,
                openStores: openStores,
                onToggleStore: toggleStore,
                onSelectEntry: selectEntry,
                op: op,
                onToggleInject: toggleInject,
                onToggleArchiveStore: toggleArchiveStore,
                onSaveLimits: saveLimits,
                entityMap: entityById,
                query: overviewQuery,
                onQueryChange: setOverviewQuery,
              }))
            : null,

          /* detail drawer: graph view, or narrow overview */
          data && drawerDetail && (!wide || view === 'graph')
            ? h('aside', { className: 'hm-drawer', role: 'dialog', 'aria-modal': 'false', 'aria-label': t('detailKicker') },
              drawerDetail)
            : null),
      );
    }

    function LoadingState() {
      return h('div', { className: 'hm-loading', 'aria-busy': 'true', 'aria-label': t('loading') },
        h('div', { className: 'hm-shimmer', style: { width: '34%' } }),
        h('div', { className: 'hm-shimmer', style: { width: '62%' } }),
        h('div', { className: 'hm-shimmer', style: { width: '48%' } }),
        h('div', { className: 'hm-loading-text' }, t('loading')));
    }

    function ErrorState({ message, onRetry }) {
      return h('div', { className: 'hm-state', role: 'alert' },
        h('div', { className: 'hm-state-icon' }, h(IconAlert, { size: 22 })),
        h('h2', null, t('loadFailed')),
        h('p', null, t('loadFailedHint')),
        h('pre', { className: 'hm-state-error' }, message),
        h('button', { type: 'button', className: 'hm-btn hm-is-primary', onClick: onRetry }, t('retry')));
    }

    function Overview(props) {
      const {
        data, stats, detail, wide, selection, selectedKey, openStores,
        onToggleStore, onSelectEntry, op, onToggleInject, onToggleArchiveStore,
        entityMap, query, onQueryChange, onSaveLimits,
      } = props;
      const stores = Array.isArray(data.stores) ? data.stores : [];
      const groups = useMemo(function group() { return groupStores(stores); }, [stores]);
      const health = data.health || {};
      const needle = query ? String(query).trim().toLowerCase() : '';
      const matchCount = useMemo(function countMatches() {
        if (!needle) return 0;
        let total = 0;
        for (let i = 0; i < stores.length; i += 1) {
          const entries = stores[i] && Array.isArray(stores[i].entries) ? stores[i].entries : [];
          for (let e = 0; e < entries.length; e += 1) {
            const entry = entries[e] || {};
            const haystack = String(entry.label || '') + '\n' + String(entry.text || '') + '\n' + String(entry.preview || '');
            if (haystack.toLowerCase().indexOf(needle) >= 0) total += 1;
          }
        }
        return total;
      }, [stores, needle]);

      const storeCountText = stats.storeCount + '';
      const healthCount = stats.healthCount;
      const activeCount = stores.filter(function active(store) { return store && store.source === 'active'; }).length;
      const archiveCount = stores.length - activeCount;
      const tiles = [
        {
          key: 'stores',
          label: t('statStores'),
          value: storeCountText,
          sub: t('storeMix', { active: activeCount, archive: archiveCount }),
        },
        {
          key: 'entries',
          label: t('statEntries'),
          value: stats.entryCount + '',
          sub: t('entriesMix', {
            active: stats.activeEntryCount || 0,
            archive: Math.max(0, stats.entryCount - (stats.activeEntryCount || 0)),
          }),
        },
        {
          key: 'graph',
          label: t('graphScale'),
          value: stats.entryCount + ' + ' + stats.entityCount,
          sub: t('graphLinksValue', { n: stats.linkCount }),
        },
        {
          key: 'health',
          label: t('statHealth'),
          value: String(healthCount),
          sub: healthCount ? t('healthHint') : t('healthOk'),
          warn: healthCount > 0,
        },
      ];

      return h('div', { className: 'hm-overview' + (wide ? '' : ' hm-is-narrow') },
        h('div', { className: 'hm-list' },
          h('div', { className: 'hm-overview-search' },
            h('div', { className: 'hm-search hm-search-inline' },
              h(IconSearch, { size: 14 }),
              h('input', {
                type: 'text',
                value: query,
                placeholder: t('filterPlaceholder'),
                'aria-label': t('filterPlaceholder'),
                spellCheck: false,
                onChange: function change(event) { onQueryChange(event.target.value); },
              }),
              needle
                ? h('span', { className: 'hm-search-count' }, matchCount ? t('filterHits', { n: matchCount }) : t('filterNoMatch'))
                : null,
              needle
                ? h('button', {
                  type: 'button',
                  className: 'hm-icon-btn',
                  onClick: function clear() { onQueryChange(''); },
                  title: t('clear'),
                  'aria-label': t('clear'),
                }, h(IconClose, { size: 12 }))
                : null)),

          h('div', { className: 'hm-stat-grid' },
            tiles.map(function tile(item) {
              return h('div', { key: item.key, className: 'hm-stat' + (item.warn ? ' hm-is-warn' : '') },
                h('div', { className: 'hm-stat-label' }, item.label),
                h('div', { className: 'hm-stat-value' }, item.value),
                h('div', { className: 'hm-stat-sub' }, item.sub));
            })),

          h('section', { className: 'hm-section' },
            h(SectionHead, { title: t('storesSection'), hint: t('storesSectionHint') }),
            !stores.length
              ? h('div', { className: 'hm-empty-block' },
                h('h3', null, t('emptyStores')),
                h('p', null, t('emptyStoresHint')))
              : groups.map(function group(groupItem) {
                const title = groupItem.source === 'active' ? t('activeStores') : groupItem.profile;
                return h('div', { className: 'hm-group', key: groupItem.key },
                  h('div', { className: 'hm-group-head' },
                    h('span', null, title),
                    h('span', { className: 'hm-group-count' }, t('storeCountIn', { n: groupItem.stores.length }))),
                  h('div', { className: 'hm-cards' },
                    groupItem.stores.map(function card(store) {
                      return h(StoreCard, {
                        key: store.id,
                        store: store,
                        expanded: Boolean(openStores[store.id]),
                        selectedKey: selectedKey,
                        onToggle: onToggleStore,
                        onSelectEntry: onSelectEntry,
                        entityMap: entityMap,
                        query: query,
                      });
                    })));
              })),

          h(SettingsSection, {
            data: data,
            stores: stores,
            op: op,
            onToggleInject: onToggleInject,
            onToggleArchiveStore: onToggleArchiveStore,
            onSaveLimits: onSaveLimits,
          }),

          h(HealthSection, { health: health, stores: stores })),

        wide ? h('aside', { className: 'hm-rail' }, detail || h(DetailPlaceholder)) : null,
      );
    }

    function SettingsSection({ data, stores, op, onToggleInject, onToggleArchiveStore, onSaveLimits }) {
      const config = (data && data.config) || {};
      const injectEnabled = config.injectEnabled !== false;
      const injected = new Set(Array.isArray(config.archiveInjectedStoreIds) ? config.archiveInjectedStoreIds : []);
      const archiveStores = stores.filter(function archive(store) { return store && store.source === 'archive'; });
      const busy = Boolean(op && op.busy);
      const fallbackRange = { memory: { min: 1000, max: 2200 }, user: { min: 500, max: 1375 } };
      const range = config.limitRange && config.limitRange.memory && config.limitRange.user ? config.limitRange : fallbackRange;
      const limits = config.limits || { memory: config.memoryLimit || range.memory.max, user: config.userLimit || range.user.max };
      const stats = (data && data.stats) || {};
      const memoryChars = Number.isFinite(stats.memoryChars) ? stats.memoryChars : 0;
      const userChars = Number.isFinite(stats.userChars) ? stats.userChars : 0;
      const [memoryDraft, setMemoryDraft] = useState(String(limits.memory));
      const [userDraft, setUserDraft] = useState(String(limits.user));
      const [budgetError, setBudgetError] = useState('');

      useEffect(function syncBudgetDraft() {
        setMemoryDraft(String(limits.memory));
        setUserDraft(String(limits.user));
        setBudgetError('');
      }, [limits.memory, limits.user]);

      function applyBudgets() {
        const memory = Number(memoryDraft);
        const user = Number(userDraft);
        if (!Number.isFinite(memory) || memory < range.memory.min || memory > range.memory.max) {
          setBudgetError(t('budgetInvalid', { min: range.memory.min, max: range.memory.max }));
          return;
        }
        if (!Number.isFinite(user) || user < range.user.min || user > range.user.max) {
          setBudgetError(t('budgetInvalid', { min: range.user.min, max: range.user.max }));
          return;
        }
        if (Math.round(memory) === limits.memory && Math.round(user) === limits.user) {
          setBudgetError('');
          return;
        }
        setBudgetError('');
        if (typeof onSaveLimits === 'function') onSaveLimits({ memory: Math.round(memory), user: Math.round(user) });
      }

      function budgetField(label, value, rangeInfo, onChange) {
        return h('label', { className: 'hm-budget-field' },
          h('span', null, label),
          h('input', {
            type: 'number',
            min: rangeInfo.min,
            max: rangeInfo.max,
            step: 25,
            value: value,
            disabled: busy,
            onChange: function change(event) { onChange(event.target.value); },
          }),
          h('span', { className: 'hm-budget-range' }, t('budgetRange', { min: rangeInfo.min, max: rangeInfo.max })));
      }

      return h('section', { className: 'hm-section' },
        h(SectionHead, { title: t('settingsSection'), hint: t('settingsHint') }),
        h('div', { className: 'hm-panel' },
          h('div', { className: 'hm-set-row' },
            h('div', { className: 'hm-set-text' },
              h('div', { className: 'hm-set-label' }, t('injectLabel')),
              h('div', { className: 'hm-set-hint' }, t('injectHint'))),
            h('div', { className: 'hm-set-control' },
              h(Toggle, {
                checked: injectEnabled,
                disabled: busy,
                label: t('injectLabel'),
                onChange: onToggleInject,
              }))),
          h('div', { className: 'hm-budget-section' },
            h('div', { className: 'hm-archive-head' },
              h('span', null, t('budgetSection')),
              h('span', { className: 'hm-section-hint' }, t('budgetHint'))),
            h('div', { className: 'hm-budget-row' },
              budgetField(t('budgetMemory'), memoryDraft, range.memory, setMemoryDraft),
              budgetField(t('budgetUser'), userDraft, range.user, setUserDraft),
              h('span', { className: 'hm-budget-now' },
                'MEMORY ' + memoryChars + '/' + limits.memory + ' · USER ' + userChars + '/' + limits.user),
              h('button', {
                type: 'button',
                className: 'hm-btn hm-is-small hm-is-primary',
                disabled: busy || typeof onSaveLimits !== 'function',
                onClick: applyBudgets,
              }, h('span', null, t('budgetApply')))),
            budgetError ? h('div', { className: 'hm-budget-error' }, budgetError) : null,
            h('div', { className: 'hm-budget-note' },
              t('budgetNote', { memoryMax: range.memory.max, userMax: range.user.max }))),
          archiveStores.length
            ? h('div', { className: 'hm-archive-section' },
              h('div', { className: 'hm-archive-head' },
                h('span', null, t('archiveInjectLabel')),
                h('span', { className: 'hm-section-hint' }, t('archiveInjectHint')),
                !injectEnabled ? h('span', { className: 'hm-warn-text' }, t('injectOffHint')) : null),
              h('div', { className: 'hm-archive-grid' },
                archiveStores.map(function archiveRow(store) {
                  return h(Checkbox, {
                    key: store.id,
                    checked: injected.has(store.id),
                    disabled: busy,
                    label: storeLongLabel(store),
                    onChange: function change(next) { onToggleArchiveStore(store.id, next); },
                  });
                })))
            : null,
          op && op.error
            ? h('div', { className: 'hm-inline-alert' }, op.error)
            : null));
    }

    function HealthSection({ health, stores }) {
      const duplicates = Array.isArray(health.duplicates) ? health.duplicates : [];
      const overBudget = Array.isArray(health.overBudget) ? health.overBudget : [];
      const unreadable = Array.isArray(health.unreadable) ? health.unreadable : [];
      const total = duplicates.length + overBudget.length + unreadable.length;
      const storeById = new Map();
      for (let i = 0; i < stores.length; i += 1) {
        if (stores[i] && stores[i].id) storeById.set(stores[i].id, stores[i]);
      }
      function describeBudgetItem(item) {
        if (typeof item !== 'string' || !storeById.has(item)) return healthText(item);
        const store = storeById.get(item);
        const label = storeLongLabel(store);
        if (Number.isFinite(store.chars) && Number.isFinite(store.limit) && store.limit > 0) {
          return label + ' · ' + store.chars + '/' + store.limit;
        }
        return label;
      }
      function describeUnreadableItem(item) {
        if (typeof item !== 'string' || !storeById.has(item)) return healthText(item);
        const store = storeById.get(item);
        const label = storeLongLabel(store);
        return store.error ? label + ' · ' + store.error : label;
      }

      return h('section', { className: 'hm-section' },
        h(SectionHead, { title: t('healthSection'), hint: t('healthHint') }),
        h('div', { className: 'hm-panel' },
          total === 0
            ? h('div', { className: 'hm-health-ok' }, h(IconCheck, { size: 14 }), h('span', null, t('healthOk')))
            : null,
          duplicates.map(function duplicate(item, index) {
            const ids = item && Array.isArray(item.storeIds) ? item.storeIds : [];
            return h('div', { className: 'hm-health-item', key: 'dup:' + index },
              h('span', { className: 'hm-health-kind' }, t('healthDuplicates')),
              h('span', { className: 'hm-health-text' }, healthText(item)),
              ids.length
                ? h('span', { className: 'hm-health-stores' }, ids.map(function id(storeId) {
                  const store = storeById.get(storeId);
                  return h('span', { className: 'hm-tag', key: storeId }, store ? storeLongLabel(store) : storeId);
                }))
                : null);
          }),
          overBudget.map(function over(item, index) {
            return h('div', { className: 'hm-health-item', key: 'over:' + index },
              h('span', { className: 'hm-health-kind' }, t('healthOverBudget')),
              h('span', { className: 'hm-health-text' }, describeBudgetItem(item)));
          }),
          unreadable.map(function broken(item, index) {
            return h('div', { className: 'hm-health-item', key: 'unreadable:' + index },
              h('span', { className: 'hm-health-kind' }, t('healthUnreadable')),
              h('span', { className: 'hm-health-text' }, describeUnreadableItem(item)));
          })));
    }

    function EntryDetail({ store, entry, entityMap, op, injectEnabled, onSave, onDelete, onImport, onClose }) {
      const [editing, setEditing] = useState(false);
      const [draft, setDraft] = useState('');
      const [confirming, setConfirming] = useState(false);
      const busy = Boolean(op && op.busy);
      const key = store && entry ? store.id + '#' + entry.index : 'none';

      useEffect(function reset() {
        setEditing(false);
        setConfirming(false);
        setDraft(entry ? entry.text || '' : '');
      }, [key]);

      if (!store || !entry) {
        return h('div', { className: 'hm-detail' },
          h('div', { className: 'hm-detail-head' },
            h('div', { className: 'hm-detail-kicker' }, t('detailKicker')),
            onClose ? h('button', { type: 'button', className: 'hm-icon-btn hm-detail-close', onClick: onClose, title: t('close'), 'aria-label': t('close') }, h(IconClose, { size: 14 })) : null),
          h('div', { className: 'hm-detail-empty' }, t('notFoundEntry')));
      }

      const readOnly = store.source !== 'active';
      const chars = Number.isFinite(entry.chars) ? entry.chars : (entry.text || '').length;
      const entityIds = Array.isArray(entry.entityIds) ? entry.entityIds : [];
      const canSave = !busy && !readOnly && draft !== (entry.text || '');
      const changed = draft !== (entry.text || '');

      function beginEdit() {
        setDraft(entry.text || '');
        setEditing(true);
      }

      function cancelEdit() {
        setEditing(false);
        setDraft(entry.text || '');
      }

      async function submitEdit() {
        if (!canSave) return;
        const ok = await onSave(store, entry, draft);
        if (ok) setEditing(false);
      }

      async function submitDelete() {
        const ok = await onDelete(store, entry);
        if (ok) setConfirming(false);
      }

      return h('div', { className: 'hm-detail' },
        h('div', { className: 'hm-detail-head' },
          h('div', { className: 'hm-detail-kicker' },
            h('span', null, storeLongLabel(store)),
            readOnly ? h(Badge, { tone: 'readonly' }, t('readonlyBadge')) : null,
            onClose
              ? h('button', { type: 'button', className: 'hm-icon-btn hm-detail-close', onClick: onClose, title: t('close'), 'aria-label': t('close') }, h(IconClose, { size: 14 }))
              : null),
          h('h2', { className: 'hm-detail-title' },
            entryTitle(entry) || t('detailIndex', { n: entry.index + 1 })),
          h('div', { className: 'hm-detail-meta' },
            h('span', null, t('detailIndex', { n: entry.index + 1 })),
            h('span', { className: 'hm-dot-sep' }, '·'),
            h('span', null, t('detailChars', { n: chars })),
            entityIds.length
              ? h('span', { className: 'hm-detail-entities' }, entityIds.slice(0, 6).map(function chip(id) {
                const entity = entityMap.get(id);
                const name = entity && entity.name ? entity.name : String(id).split(':').pop();
                return h('span', { className: 'hm-tag', key: id }, name);
              }))
              : null),
          op && op.error ? h('div', { className: 'hm-inline-alert' }, op.error) : null),

        h('div', { className: 'hm-detail-body' },
          editing
            ? h('div', { className: 'hm-editor' },
              h('textarea', {
                className: 'hm-editor-input',
                value: draft,
                spellCheck: false,
                'aria-label': t('edit'),
                onChange: function change(event) { setDraft(event.target.value); },
              }),
              h('div', { className: 'hm-editor-foot' },
                h('span', { className: 'hm-editor-count' }, t('detailChars', { n: draft.length })),
                h('span', { className: 'hm-editor-note' }, changed ? t('save') + ' → ' + t('opDone') : '')))
            : h('pre', { className: 'hm-detail-text' }, entry.text || '')),

        h('div', { className: 'hm-detail-actions' },
          readOnly
            ? (function importBlock() {
              const sameTarget = store.target === 'user' ? 'user' : 'memory';
              const otherTarget = sameTarget === 'user' ? 'memory' : 'user';
              const file = sameTarget === 'user' ? 'USER.md' : 'MEMORY.md';
              const note = t('importNote', {
                file: file,
                chars: Number.isFinite(store.chars) ? store.chars : 0,
                limit: Number.isFinite(store.limit) ? store.limit : 0,
              }) + (injectEnabled ? '' : ' ' + t('injectOffHint'));
              const importButton = function importButton(target, primary) {
                return h('button', {
                  type: 'button',
                  className: 'hm-btn hm-is-small' + (primary ? ' hm-is-primary' : ''),
                  disabled: busy,
                  onClick: function run() { onImport(store, entry, target); },
                }, h(IconImport, { size: 13 }),
                  h('span', null, (primary ? '' : t('importCross')) + (target === 'user' ? t('importUser') : t('importMemory'))));
              };
              return h('div', { className: 'hm-import-block' },
                h('div', { className: 'hm-import-title' }, t('importTitle')),
                h('div', { className: 'hm-action-row' },
                  importButton(sameTarget, true),
                  importButton(otherTarget, false),
                  busy ? h('span', { className: 'hm-busy-text' }, t('importing')) : null),
                h('div', { className: 'hm-import-note' }, note));
            })()
            : (editing
              ? h('div', { className: 'hm-action-row' },
                h('button', {
                  type: 'button',
                  className: 'hm-btn hm-is-small hm-is-primary',
                  disabled: !canSave,
                  onClick: submitEdit,
                }, h(IconCheck, { size: 13 }), h('span', null, busy ? t('saving') : t('save'))),
                h('button', {
                  type: 'button',
                  className: 'hm-btn hm-is-small',
                  disabled: busy,
                  onClick: cancelEdit,
                }, h('span', null, t('cancel'))))
              : h('div', { className: 'hm-action-row' },
                h('button', {
                  type: 'button',
                  className: 'hm-btn hm-is-small',
                  disabled: busy,
                  onClick: beginEdit,
                }, h(IconEdit, { size: 13 }), h('span', null, t('edit'))),
                confirming
                  ? h('div', { className: 'hm-confirm-row' },
                    h('span', { className: 'hm-confirm-text' }, t('deleteConfirm')),
                    h('button', {
                      type: 'button',
                      className: 'hm-btn hm-is-small hm-is-danger',
                      disabled: busy,
                      onClick: submitDelete,
                    }, h('span', null, busy ? t('deleting') : t('confirmDelete'))),
                    h('button', {
                      type: 'button',
                      className: 'hm-btn hm-is-small',
                      disabled: busy,
                      onClick: function cancel() { setConfirming(false); },
                    }, h('span', null, t('cancel'))))
                  : h('button', {
                    type: 'button',
                    className: 'hm-btn hm-is-small hm-is-danger',
                    disabled: busy,
                    onClick: function ask() { setConfirming(true); },
                  }, h(IconTrash, { size: 13 }), h('span', null, t('delete')))))),
      );
    }

    function EntityDetail({ entity, entries, data, storeById, onPickEntry, onClose }) {
      if (!entity) {
        return h('div', { className: 'hm-detail' },
          h('div', { className: 'hm-detail-head' },
            h('div', { className: 'hm-detail-kicker' }, t('entityKind')),
            onClose ? h('button', { type: 'button', className: 'hm-icon-btn hm-detail-close', onClick: onClose, title: t('close'), 'aria-label': t('close') }, h(IconClose, { size: 14 })) : null),
          h('div', { className: 'hm-detail-empty' }, t('notFoundEntity')));
      }

      const rows = [];
      for (let i = 0; i < entries.length; i += 1) {
        const node = entries[i];
        const parsed = parseEntryNodeId(node && node.id);
        if (!parsed) continue;
        const store = storeById ? storeById.get(parsed.storeId) : null;
        const entry = store && Array.isArray(store.entries)
          ? store.entries.find(function byIndex(item) { return item && item.index === parsed.index; })
          : null;
        rows.push({
          key: node.id,
          node: node,
          store: store,
          entry: entry,
          storeId: parsed.storeId,
          index: parsed.index,
        });
      }

      return h('div', { className: 'hm-detail' },
        h('div', { className: 'hm-detail-head' },
          h('div', { className: 'hm-detail-kicker' },
            h('span', null, t('entityKind')),
            onClose
              ? h('button', { type: 'button', className: 'hm-icon-btn hm-detail-close', onClick: onClose, title: t('close'), 'aria-label': t('close') }, h(IconClose, { size: 14 }))
              : null),
          h('h2', { className: 'hm-detail-title' }, entity.name),
          h('div', { className: 'hm-detail-meta' },
            h('span', { className: 'hm-tag' }, entityKindLabel(entity.kind)),
            h('span', { className: 'hm-dot-sep' }, '·'),
            h('span', null, t('degree') + ' ' + entity.count))),
        h('div', { className: 'hm-detail-body' },
          h('div', { className: 'hm-entity-sub' }, t('connectedEntries') + ' ' + t('connectedEntriesCount', { n: rows.length })),
          rows.length
            ? h('div', { className: 'hm-entity-list' },
              rows.map(function row(item) {
                const label = (item.entry && entryTitle(item.entry))
                  || (item.node && item.node.label)
                  || t('detailIndex', { n: item.index + 1 });
                const preview = item.entry && (item.entry.preview || truncateLabel(item.entry.text, 90));
                return h('button', {
                  type: 'button',
                  key: item.key,
                  className: 'hm-entry hm-entity-row',
                  onClick: function pick() { onPickEntry(item.storeId, item.index); },
                },
                  h('div', { className: 'hm-entry-title' },
                    h('span', { className: 'hm-entry-label' }, label),
                    item.store ? h('span', { className: 'hm-entry-store' }, storeLongLabel(item.store)) : null),
                  preview ? h('div', { className: 'hm-entry-preview' }, preview) : null);
              }))
            : h('p', { className: 'hm-detail-empty' }, t('entityNoEntries'))),
      );
    }

    /* ------------------------------------------------------------------ *
     * GraphView — canvas force graph
     * ------------------------------------------------------------------ */

    const GRAPH_FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif';

    function GraphView({ data, dark, selectedNodeId, onPickNode }) {
      const wrapRef = useRef(null);
      const canvasRef = useRef(null);
      const transformRef = useRef({ x: 0, y: 0, k: 1 });
      const sizeRef = useRef({ w: 0, h: 0 });
      const sceneRef = useRef(null);
      const simRef = useRef({ alpha: 0, cooled: true });
      const hoverRef = useRef(null);
      const dragRef = useRef(null);
      const panRef = useRef(null);
      const dirtyRef = useRef(true);
      const pickRef = useRef(onPickNode);

      const [groupMode, setGroupMode] = useState('profile');
      const [query, setQuery] = useState('');
      const [localDepth, setLocalDepth] = useState(0);

      pickRef.current = onPickNode;

      const model = useMemo(function build() { return buildGraphModel(data); }, [data]);
      // 连接数最高的条目即便在很低的缩放下也显示名字，避免首屏只有彩色圆点。
      const topEntryIds = useMemo(function topEntries() {
        const entries = [];
        for (let i = 0; i < model.nodes.length; i += 1) {
          const node = model.nodes[i];
          if (node.kind === 'entry') entries.push(node);
        }
        entries.sort(function byDegree(a, b) { return (b.degree || 0) - (a.degree || 0); });
        const set = new Set();
        for (let i = 0; i < Math.min(20, entries.length); i += 1) set.add(entries[i].id);
        return set;
      }, [model]);
      const palette = useMemo(function pal() { return graphPalette(dark); }, [dark]);
      const groupInfo = useMemo(function groups() {
        return buildGroupColors(model.nodes, groupMode, palette);
      }, [model, groupMode, palette]);
      const queryHits = useMemo(function hits() { return matchNodeIds(model.nodes, query); }, [model, query]);
      const localSet = useMemo(function local() {
        if (!localDepth || !selectedNodeId) return null;
        return neighborhoodSet(model.adj, selectedNodeId, localDepth);
      }, [model, localDepth, selectedNodeId]);

      useEffect(function resetLocalWhenDeselected() {
        if (!selectedNodeId && localDepth !== 0) setLocalDepth(0);
      }, [selectedNodeId, localDepth]);

      sceneRef.current = {
        nodes: model.nodes,
        edges: model.edges,
        byId: model.byId,
        adj: model.adj,
        palette: palette,
        colorOf: groupInfo.colorOf,
        mode: groupMode,
        queryHits: queryHits,
        localSet: localSet,
        selectedNodeId: selectedNodeId,
        topEntryIds: topEntryIds,
      };

      const fitView = useCallback(function fit() {
        const nodes = sceneRef.current ? sceneRef.current.nodes : [];
        const size = sizeRef.current;
        if (!nodes.length || !size.w || !size.h) return;
        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;
        for (let i = 0; i < nodes.length; i += 1) {
          const node = nodes[i];
          if (node.x < minX) minX = node.x;
          if (node.y < minY) minY = node.y;
          if (node.x > maxX) maxX = node.x;
          if (node.y > maxY) maxY = node.y;
        }
        const width = Math.max(1, maxX - minX);
        const height = Math.max(1, maxY - minY);
        const padding = 76;
        const fit = Math.min((size.w - padding * 2) / width, (size.h - padding * 2) / height);
        // 不低于 0.55：宁可让用户平移，也不要把 278 个节点压成一团看不见名字的点。
        const scale = Math.min(1.9, Math.max(0.55, fit));
        transformRef.current = {
          k: scale,
          x: size.w / 2 - ((minX + maxX) / 2) * scale,
          y: size.h / 2 - ((minY + maxY) / 2) * scale,
        };
        dirtyRef.current = true;
      }, []);

      const centerOn = useCallback(function center(nodeId) {
        const scene = sceneRef.current;
        const node = scene && scene.byId ? scene.byId.get(nodeId) : null;
        if (!node) return;
        const size = sizeRef.current;
        const transform = transformRef.current;
        const scale = Math.max(transform.k, 0.85);
        transformRef.current = {
          k: scale,
          x: size.w / 2 - node.x * scale,
          y: size.h / 2 - node.y * scale,
        };
        dirtyRef.current = true;
      }, []);

      /* main canvas loop */
      useEffect(function mountGraph() {
        const wrap = wrapRef.current;
        const canvas = canvasRef.current;
        if (!wrap || !canvas || typeof canvas.getContext !== 'function') return undefined;
        const context = canvas.getContext('2d');
        if (!context) return undefined;

        const nodes = model.nodes;
        const edges = model.edges;
        let dpr = 1;
        let warmed = false;
        let interacted = false;
        let autoFitDone = false;
        let rafId = 0;
        let frame = 0;
        let disposed = false;

        function measure() {
          const rect = wrap.getBoundingClientRect();
          const width = Math.max(1, Math.floor(rect.width));
          const height = Math.max(1, Math.floor(rect.height));
          dpr = Math.max(1, Math.min(3, (typeof window !== 'undefined' && window.devicePixelRatio) || 1));
          const pixelWidth = Math.floor(width * dpr);
          const pixelHeight = Math.floor(height * dpr);
          if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
            canvas.width = pixelWidth;
            canvas.height = pixelHeight;
          }
          sizeRef.current = { w: width, h: height };
          dirtyRef.current = true;
        }

        function toWorld(clientX, clientY) {
          const rect = canvas.getBoundingClientRect();
          const transform = transformRef.current;
          const sx = clientX - rect.left;
          const sy = clientY - rect.top;
          return { sx: sx, sy: sy, x: (sx - transform.x) / transform.k, y: (sy - transform.y) / transform.k };
        }

        function findNodeAt(sx, sy) {
          const scene = sceneRef.current;
          if (!scene) return null;
          const transform = transformRef.current;
          let best = null;
          let bestDistance = Infinity;
          for (let i = 0; i < scene.nodes.length; i += 1) {
            const node = scene.nodes[i];
            if (scene.localSet && !scene.localSet.has(node.id)) continue;
            const screenX = node.x * transform.k + transform.x;
            const screenY = node.y * transform.k + transform.y;
            const distance = Math.sqrt((screenX - sx) * (screenX - sx) + (screenY - sy) * (screenY - sy));
            const limit = Math.max(7, nodeRadius(node) * transform.k + 7);
            if (distance <= limit && distance < bestDistance) {
              best = node;
              bestDistance = distance;
            }
          }
          return best;
        }

        function drawDotGrid(transform) {
          const scene = sceneRef.current;
          const pal = scene.palette;
          const width = sizeRef.current.w;
          const height = sizeRef.current.h;
          const spacing = 30 * transform.k;
          if (spacing < 11) return;
          const offsetX = ((transform.x % spacing) + spacing) % spacing;
          const offsetY = ((transform.y % spacing) + spacing) % spacing;
          const alpha = clamp(spacing / 30, 0.35, 1);
          context.fillStyle = pal.dot;
          context.globalAlpha = alpha;
          for (let x = offsetX; x < width; x += spacing) {
            for (let y = offsetY; y < height; y += spacing) {
              context.fillRect(Math.round(x), Math.round(y), pal.dotSize, pal.dotSize);
            }
          }
          context.globalAlpha = 1;
        }

        function drawLabels(scene, transform, alphas, focus, hoverId) {
          const width = sizeRef.current.w;
          const height = sizeRef.current.h;
          const zoom = transform.k;
          const boxes = [];
          for (let pass = 0; pass < 2; pass += 1) {
            for (let i = 0; i < scene.nodes.length; i += 1) {
              const node = scene.nodes[i];
              const alpha = alphas[i];
              if (alpha < 0.3) continue;
              const isFocus = focus ? focus.has(node.id) : false;
              const isHover = node.id === hoverId;
              const isHit = scene.queryHits ? scene.queryHits.has(node.id) : false;
              const isLocal = Boolean(scene.localSet && scene.localSet.has(node.id));
              const isEntry = node.kind !== 'entity';
              const important = isFocus || isHover || isHit || node.id === scene.selectedNodeId;
              if (pass === 0 && important) continue;
              if (pass === 1 && !important) continue;
              if (isEntry) {
                const alwaysLabel = scene.topEntryIds ? scene.topEntryIds.has(node.id) : false;
                if (!(zoom >= 0.5 || important || isLocal || alwaysLabel)) continue;
              } else if (zoom < 0.24 && !important) {
                continue;
              }
              const screenX = node.x * zoom + transform.x;
              const screenY = node.y * zoom + transform.y;
              if (screenX < -80 || screenY < -30 || screenX > width + 80 || screenY > height + 30) continue;
              const radius = Math.max(2.4, nodeRadius(node) * zoom);
              const fontSize = isEntry ? 11 : (zoom < 0.5 ? 9 : 10);
              const text = truncateLabel(node.label || node.id, isEntry ? 18 : 14);
              if (!text) continue;
              const font = (isEntry ? '600 ' : '500 ') + fontSize + 'px ' + GRAPH_FONT;
              const align = isEntry ? 'center' : 'left';
              const baseline = isEntry ? 'alphabetic' : 'middle';
              const drawX = isEntry ? screenX : screenX + radius + 5;
              const drawY = isEntry ? screenY - radius - 6 : screenY + 0.5;
              context.font = font;
              const textWidth = context.measureText(text).width;
              if (!important) {
                const left = isEntry ? drawX - textWidth / 2 - 2 : drawX - 1;
                const right = isEntry ? drawX + textWidth / 2 + 2 : drawX + textWidth + 1;
                const top = isEntry ? drawY - fontSize - 1 : drawY - fontSize / 2 - 1;
                const bottom = isEntry ? drawY + 2 : drawY + fontSize / 2 + 1;
                let overlaps = false;
                for (let b = 0; b < boxes.length; b += 1) {
                  const box = boxes[b];
                  if (left < box.right && right > box.left && top < box.bottom && bottom > box.top) {
                    overlaps = true;
                    break;
                  }
                }
                if (overlaps) continue;
                boxes.push({ left: left, right: right, top: top, bottom: bottom });
              }
              let labelAlpha = important ? Math.max(alpha, 0.85) : Math.min(1, alpha * 0.95);
              if (!isEntry && !important) {
                // Fade small entity labels out when zoomed far out so 180 of them
                // do not smear into a grey paste.
                labelAlpha *= clamp((zoom - 0.2) / 0.42, 0.4, 1);
              }
              context.globalAlpha = labelAlpha;
              context.textAlign = align;
              context.textBaseline = baseline;
              if (pass === 1) {
                context.lineWidth = 3;
                context.strokeStyle = scene.palette.labelHalo;
                context.strokeText(text, drawX, drawY);
              }
              context.fillStyle = isEntry ? scene.palette.label : scene.palette.entityLabel;
              context.fillText(text, drawX, drawY);
            }
          }
          context.globalAlpha = 1;
        }

        function draw() {
          const scene = sceneRef.current;
          if (!scene || !scene.nodes.length) return;
          const width = sizeRef.current.w;
          const height = sizeRef.current.h;
          if (!width || !height) return;
          const pal = scene.palette;
          const transform = transformRef.current;
          const hoverId = hoverRef.current;
          const focusId = hoverId || scene.selectedNodeId;
          let focus = null;
          if (focusId) {
            focus = new Set();
            focus.add(focusId);
            const neighbours = scene.adj.get(focusId);
            if (neighbours) neighbours.forEach(function add(id) { focus.add(id); });
          }

          const nodeCount = scene.nodes.length;
          const alphas = new Float32Array(nodeCount);
          for (let i = 0; i < nodeCount; i += 1) {
            const node = scene.nodes[i];
            let alpha = 1;
            if (scene.localSet && !scene.localSet.has(node.id)) {
              alpha = 0;
            } else if (scene.queryHits && scene.queryHits.size) {
              alpha = scene.queryHits.has(node.id) ? 1 : 0.12;
            } else if (focus) {
              alpha = focus.has(node.id) ? 1 : 0.16;
            }
            alphas[i] = alpha;
          }

          context.setTransform(dpr, 0, 0, dpr, 0, 0);
          context.clearRect(0, 0, width, height);
          context.fillStyle = pal.bg;
          context.fillRect(0, 0, width, height);
          drawDotGrid(transform);

          const zoom = transform.k;
          context.lineWidth = 1;
          for (let i = 0; i < scene.edges.length; i += 1) {
            const edge = scene.edges[i];
            const alphaA = alphas[edge.a];
            const alphaB = alphas[edge.b];
            if (alphaA === 0 || alphaB === 0) continue;
            const nodeA = scene.nodes[edge.a];
            const nodeB = scene.nodes[edge.b];
            const ax = nodeA.x * zoom + transform.x;
            const ay = nodeA.y * zoom + transform.y;
            const bx = nodeB.x * zoom + transform.x;
            const by = nodeB.y * zoom + transform.y;
            if ((ax < -40 && bx < -40) || (ax > width + 40 && bx > width + 40)) continue;
            if ((ay < -40 && by < -40) || (ay > height + 40 && by > height + 40)) continue;
            const highlighted = focus && focus.has(nodeA.id) && focus.has(nodeB.id);
            context.strokeStyle = highlighted ? pal.linkHi : pal.link;
            context.globalAlpha = highlighted ? 0.95 : Math.min(alphaA, alphaB) * 0.5;
            context.beginPath();
            context.moveTo(ax, ay);
            context.lineTo(bx, by);
            context.stroke();
          }
          context.globalAlpha = 1;

          for (let i = 0; i < nodeCount; i += 1) {
            const alpha = alphas[i];
            if (alpha === 0) continue;
            const node = scene.nodes[i];
            const screenX = node.x * zoom + transform.x;
            const screenY = node.y * zoom + transform.y;
            if (screenX < -40 || screenY < -40 || screenX > width + 40 || screenY > height + 40) continue;
            const radius = Math.max(2.4, nodeRadius(node) * zoom);
            const selected = node.id === scene.selectedNodeId;
            const hovered = node.id === hoverId;
            const hit = scene.queryHits ? scene.queryHits.has(node.id) : false;
            if (node.kind === 'entity') {
              context.globalAlpha = alpha;
              context.beginPath();
              context.arc(screenX, screenY, Math.max(2, radius), 0, Math.PI * 2);
              context.fillStyle = pal.entity;
              context.fill();
              context.lineWidth = 1;
              context.strokeStyle = pal.entityStroke;
              context.stroke();
            } else {
              const color = groupNodeColor(node, scene.mode, scene.colorOf, pal);
              context.globalAlpha = alpha;
              context.beginPath();
              context.arc(screenX, screenY, radius, 0, Math.PI * 2);
              context.fillStyle = color;
              context.fill();
              if (radius > 3.4) {
                context.lineWidth = 1;
                context.strokeStyle = pal.dark ? 'rgba(0,0,0,0.28)' : 'rgba(255,255,255,0.7)';
                context.stroke();
              }
            }
            if (selected) {
              context.globalAlpha = 1;
              context.lineWidth = 2;
              context.strokeStyle = pal.ring;
              context.beginPath();
              context.arc(screenX, screenY, radius + 4.5, 0, Math.PI * 2);
              context.stroke();
            } else if (hit) {
              context.globalAlpha = 1;
              context.lineWidth = 1.6;
              context.strokeStyle = pal.hit;
              context.beginPath();
              context.arc(screenX, screenY, radius + 3.5, 0, Math.PI * 2);
              context.stroke();
            } else if (hovered) {
              context.globalAlpha = 1;
              context.lineWidth = 1.4;
              context.strokeStyle = pal.ringSoft;
              context.beginPath();
              context.arc(screenX, screenY, radius + 3, 0, Math.PI * 2);
              context.stroke();
            }
          }
          context.globalAlpha = 1;
          drawLabels(scene, transform, alphas, focus, hoverId);
        }

        function loop() {
          if (disposed) return;
          rafId = requestAnimationFrame(loop);
          frame += 1;
          const sim = simRef.current;
          if (!sim.cooled) {
            const steps = sim.alpha > 0.4 ? 2 : 1;
            for (let i = 0; i < steps; i += 1) simulateStep(nodes, edges, sim.alpha);
            sim.alpha *= 0.988;
            if (sim.alpha < 0.012) {
              sim.alpha = 0;
              sim.cooled = true;
              // Frame the settled layout once, unless the user already moved
              // the camera themselves.
              if (!autoFitDone && !interacted) {
                autoFitDone = true;
                fitView();
              }
            }
          } else if (!dirtyRef.current && frame % 3 !== 0) {
            return;
          }
          dirtyRef.current = false;
          draw();
        }

        function onPointerDown(event) {
          if (event.pointerType === 'mouse' && event.button !== 0) return;
          interacted = true;
          const point = toWorld(event.clientX, event.clientY);
          const node = findNodeAt(point.sx, point.sy);
          if (typeof canvas.setPointerCapture === 'function') {
            try { canvas.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
          }
          if (node) {
            dragRef.current = {
              pointerId: event.pointerId,
              id: node.id,
              dx: node.x - point.x,
              dy: node.y - point.y,
              startX: point.sx,
              startY: point.sy,
              moved: false,
            };
            node.pinned = true;
          } else {
            panRef.current = {
              pointerId: event.pointerId,
              startX: point.sx,
              startY: point.sy,
              originX: transformRef.current.x,
              originY: transformRef.current.y,
            };
            canvas.classList.add('hm-is-panning');
          }
          event.preventDefault();
        }

        function onPointerMove(event) {
          const point = toWorld(event.clientX, event.clientY);
          const drag = dragRef.current;
          if (drag && drag.pointerId === event.pointerId) {
            const node = sceneRef.current.byId.get(drag.id);
            if (node) {
              node.x = point.x + drag.dx;
              node.y = point.y + drag.dy;
              node.vx = 0;
              node.vy = 0;
            }
            if (Math.abs(point.sx - drag.startX) > 4 || Math.abs(point.sy - drag.startY) > 4) drag.moved = true;
            simRef.current.alpha = Math.max(simRef.current.alpha, 0.22);
            simRef.current.cooled = false;
            dirtyRef.current = true;
            return;
          }
          const pan = panRef.current;
          if (pan && pan.pointerId === event.pointerId) {
            transformRef.current = {
              k: transformRef.current.k,
              x: pan.originX + (point.sx - pan.startX),
              y: pan.originY + (point.sy - pan.startY),
            };
            dirtyRef.current = true;
            return;
          }
          const node = findNodeAt(point.sx, point.sy);
          const hoverId = node ? node.id : null;
          if (hoverRef.current !== hoverId) {
            hoverRef.current = hoverId;
            dirtyRef.current = true;
            canvas.style.cursor = hoverId ? 'pointer' : 'grab';
          }
        }

        function onPointerUp(event) {
          const drag = dragRef.current;
          if (drag && drag.pointerId === event.pointerId) {
            const node = sceneRef.current.byId.get(drag.id);
            if (node) node.pinned = false;
            dragRef.current = null;
            if (!drag.moved && node && typeof pickRef.current === 'function') {
              pickRef.current(node);
            }
            simRef.current.alpha = Math.max(simRef.current.alpha, 0.14);
            simRef.current.cooled = false;
            dirtyRef.current = true;
          }
          if (panRef.current && panRef.current.pointerId === event.pointerId) {
            panRef.current = null;
            canvas.classList.remove('hm-is-panning');
          }
        }

        function onPointerLeave() {
          if (hoverRef.current) {
            hoverRef.current = null;
            dirtyRef.current = true;
          }
          canvas.style.cursor = 'grab';
        }

        function onDoubleClick() {
          fitView();
        }

        function onWheel(event) {
          event.preventDefault();
          interacted = true;
          const rect = canvas.getBoundingClientRect();
          const transform = transformRef.current;
          const pointerX = event.clientX - rect.left;
          const pointerY = event.clientY - rect.top;
          const worldX = (pointerX - transform.x) / transform.k;
          const worldY = (pointerY - transform.y) / transform.k;
          const factor = Math.exp(-event.deltaY * 0.0013);
          const scale = clamp(transform.k * factor, 0.1, 4);
          transformRef.current = {
            k: scale,
            x: pointerX - worldX * scale,
            y: pointerY - worldY * scale,
          };
          dirtyRef.current = true;
        }

        measure();
        if (!warmed && nodes.length) {
          let alpha = 1;
          for (let i = 0; i < 170; i += 1) {
            simulateStep(nodes, edges, alpha);
            alpha *= 0.978;
          }
          simRef.current = { alpha: Math.min(0.55, alpha + 0.06), cooled: false };
          fitView();
          warmed = true;
        } else {
          fitView();
        }
        dirtyRef.current = true;

        canvas.style.cursor = 'grab';
        canvas.addEventListener('pointerdown', onPointerDown);
        canvas.addEventListener('pointermove', onPointerMove);
        canvas.addEventListener('pointerup', onPointerUp);
        canvas.addEventListener('pointercancel', onPointerUp);
        canvas.addEventListener('pointerleave', onPointerLeave);
        canvas.addEventListener('dblclick', onDoubleClick);
        canvas.addEventListener('wheel', onWheel, { passive: false });

        let observer = null;
        if (typeof ResizeObserver === 'function') {
          observer = new ResizeObserver(function onResize() {
            const before = sizeRef.current;
            measure();
            if (!warmed && nodes.length) {
              fitView();
              warmed = true;
            } else if (before.w === 0 || before.h === 0) {
              fitView();
            }
            dirtyRef.current = true;
          });
          observer.observe(wrap);
        }

        rafId = requestAnimationFrame(loop);

        return function cleanup() {
          disposed = true;
          cancelAnimationFrame(rafId);
          canvas.removeEventListener('pointerdown', onPointerDown);
          canvas.removeEventListener('pointermove', onPointerMove);
          canvas.removeEventListener('pointerup', onPointerUp);
          canvas.removeEventListener('pointercancel', onPointerUp);
          canvas.removeEventListener('pointerleave', onPointerLeave);
          canvas.removeEventListener('dblclick', onDoubleClick);
          canvas.removeEventListener('wheel', onWheel);
          if (observer) observer.disconnect();
          dragRef.current = null;
          panRef.current = null;
          hoverRef.current = null;
          if (simRef.current) {
            simRef.current.alpha = 0;
            simRef.current.cooled = true;
          }
        };
      }, [model, fitView]);

      const firstHitNode = useMemo(function firstHit() {
        if (!queryHits || !queryHits.size) return null;
        for (let i = 0; i < model.nodes.length; i += 1) {
          if (queryHits.has(model.nodes[i].id)) return model.nodes[i];
        }
        return null;
      }, [model, queryHits]);

      const legend = useMemo(function makeLegend() {
        const items = groupInfo.keys.map(function item(key) {
          return { key: key, label: groupLabel(key, groupMode), color: groupInfo.colorOf.get(key) };
        });
        items.push({ key: 'entity', label: t('entityNodes'), color: palette.entity });
        return items;
      }, [groupInfo, groupMode, palette]);

      function onSearchKeyDown(event) {
        if (event.key === 'Enter') {
          event.preventDefault();
          if (firstHitNode) centerOn(firstHitNode.id);
        } else if (event.key === 'Escape') {
          setQuery('');
        }
      }

      function toggleLocal() {
        if (!selectedNodeId) return;
        setLocalDepth(function flip(previous) { return previous > 0 ? 0 : 1; });
      }

      return h('div', { className: 'hm-graph' },
        h('div', { className: 'hm-graph-canvas-wrap', ref: wrapRef },
          h('canvas', {
            className: 'hm-canvas',
            ref: canvasRef,
            role: 'img',
            'aria-label': t('viewGraph') + ' · ' + t('graphHint'),
          })),
        h('div', { className: 'hm-graph-toolbar' },
          h('div', { className: 'hm-graph-panel hm-search' },
            h(IconSearch, { size: 14 }),
            h('input', {
              type: 'text',
              value: query,
              placeholder: t('graphSearch'),
              'aria-label': t('graphSearch'),
              spellCheck: false,
              onChange: function change(event) { setQuery(event.target.value); },
              onKeyDown: onSearchKeyDown,
            }),
            query
              ? h('span', { className: 'hm-search-count' },
                queryHits && queryHits.size ? t('graphSearchHits', { n: queryHits.size }) : t('graphSearchNone'))
              : null,
            query
              ? h('button', { type: 'button', className: 'hm-icon-btn', onClick: function clear() { setQuery(''); }, title: t('clear') },
                h(IconClose, { size: 12 }))
              : null),
          h('div', { className: 'hm-graph-panel hm-groupbar', role: 'group', 'aria-label': t('groupBy') },
            h('span', { className: 'hm-graph-panel-label' }, t('groupBy')),
            [
              { id: 'profile', label: t('groupProfile') },
              { id: 'target', label: t('groupTarget') },
              { id: 'topic', label: t('groupTopic') },
            ].map(function modeButton(mode) {
              return h('button', {
                type: 'button',
                key: mode.id,
                className: 'hm-graph-chip' + (groupMode === mode.id ? ' hm-is-on' : ''),
                onClick: function pick() { setGroupMode(mode.id); },
              }, mode.label);
            })),
          h('div', { className: 'hm-graph-panel hm-localbar' },
            h('button', {
              type: 'button',
              className: 'hm-graph-chip' + (localDepth > 0 ? ' hm-is-on' : '') + (selectedNodeId ? '' : ' hm-is-disabled'),
              disabled: !selectedNodeId,
              title: selectedNodeId
                ? (localDepth > 0 ? t('localOffHint') : t('localOnHint'))
                : t('localDisableHint'),
              onClick: toggleLocal,
            }, t('localGraph')),
            !selectedNodeId
              ? h('span', { className: 'hm-graph-panel-label' }, t('localDisableHint'))
              : null,
            localDepth > 0
              ? [1, 2, 3].map(function depthButton(depth) {
                return h('button', {
                  type: 'button',
                  key: depth,
                  className: 'hm-graph-chip hm-graph-depth' + (localDepth === depth ? ' hm-is-on' : ''),
                  onClick: function pick() { setLocalDepth(depth); },
                }, t('localDepth', { n: depth }));
              })
              : null,
            localDepth > 0
              ? h('button', {
                type: 'button',
                className: 'hm-icon-btn',
                onClick: function close() { setLocalDepth(0); },
                title: t('localOffHint'),
              }, h(IconClose, { size: 12 }))
              : null),
          h('div', { className: 'hm-graph-panel hm-graph-reset' },
            h('button', {
              type: 'button',
              className: 'hm-graph-chip',
              onClick: function reset() { fitView(); },
              title: t('resetView'),
            }, h(IconReset, { size: 13 }), h('span', null, t('resetView'))))),

        h('div', { className: 'hm-legend' },
          h('div', { className: 'hm-legend-title' }, t('legend')),
          legend.map(function legendRow(item) {
            return h('div', { className: 'hm-legend-item', key: item.key },
              h('span', { className: 'hm-legend-dot', style: { background: item.color } }),
              h('span', { className: 'hm-legend-label' }, item.label));
          })),
        h('div', { className: 'hm-graph-hint' }, t('graphHint')),
        model.nodes.length === 0
          ? h('div', { className: 'hm-graph-empty' },
            h(IconAlert, { size: 20 }),
            h('div', null, t('graphEmpty')),
            h('div', { className: 'hm-graph-empty-hint' }, t('graphEmptyHint')))
          : null);
    }

    /* ------------------------------------------------------------------ *
     * tiny shared hook
     * ------------------------------------------------------------------ */

    function useMediaQuery(query) {
      const [matches, setMatches] = useState(function initial() {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
        return window.matchMedia(query).matches;
      });
      useEffect(function subscribe() {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
        const mediaQuery = window.matchMedia(query);
        function onChange() { setMatches(mediaQuery.matches); }
        onChange();
        if (typeof mediaQuery.addEventListener === 'function') {
          mediaQuery.addEventListener('change', onChange);
          return function cleanup() { mediaQuery.removeEventListener('change', onChange); };
        }
        if (typeof mediaQuery.addListener === 'function') {
          mediaQuery.addListener(onChange);
          return function cleanup() { mediaQuery.removeListener(onChange); };
        }
        return undefined;
      }, [query]);
      return matches;
    }

    /* ------------------------------------------------------------------ *
     * styles — inline <style>, all classes hm-*
     * ------------------------------------------------------------------ */

    const CSS = `
.hm-root {
  --hm-bg: var(--dsw-alias-bg-base, #ffffff);
  --hm-layer1: var(--dsw-alias-bg-layer-1, #ffffff);
  --hm-layer2: var(--dsw-alias-bg-layer-2, #ffffff);
  --hm-line: var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.06));
  --hm-line2: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.12));
  --hm-ink: var(--dsw-alias-label-primary, #1f2329);
  --hm-ink2: var(--dsw-alias-label-secondary, #4a5058);
  --hm-ink3: var(--dsw-alias-label-tertiary, #767c86);
  --hm-accent: var(--dsw-alias-link, #2f6fed);
  --hm-primary: var(--dsw-alias-brand-primary, #1f2329);
  --hm-primary-ink: var(--dsw-alias-label-primary-inverted, #ffffff);
  --hm-hover: var(--dsw-alias-interactive-bg-hover, rgba(38, 49, 72, 0.06));
  --hm-warn: var(--dsw-alias-state-warn-primary, #f59e0b);
  --hm-warn-ink: var(--dsw-alias-state-warn-label, #b45309);
  --hm-danger: var(--dsw-alias-state-error-primary, #dc2626);
  --hm-ok: var(--dsw-alias-state-success-primary, #16a34a);
  --hm-mono: var(--dsw-font-markdown-code-font-family, ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace);
  --hm-radius: var(--dsw-radius-md, 12px);
  --hm-graph-bg: #fbfbfd;
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  background: var(--hm-bg);
  color: var(--hm-ink);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif);
  font-size: 13.5px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.hm-root.hm-is-dark { --hm-graph-bg: #101216; }
.hm-root *, .hm-root *::before, .hm-root *::after { box-sizing: border-box; }
.hm-root button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; text-align: left; }
.hm-root button:disabled { cursor: default; opacity: 0.55; }
.hm-root :focus-visible { outline: 2px solid var(--hm-accent); outline-offset: 2px; }
.hm-root input, .hm-root textarea { font: inherit; color: inherit; }
.hm-root ::-webkit-scrollbar { width: 10px; height: 10px; }
.hm-root ::-webkit-scrollbar-track { background: transparent; }
.hm-root ::-webkit-scrollbar-thumb {
  background: var(--dsw-alias-scrollbar-bg-l2, rgba(127, 130, 135, 0.35));
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: padding-box;
}
.hm-root ::-webkit-scrollbar-thumb:hover { background: var(--dsw-alias-scrollbar-hover-l2, rgba(127, 130, 135, 0.6)); background-clip: padding-box; border: 2px solid transparent; }

/* topbar */
.hm-topbar {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  flex: none;
  padding: 12px 20px 11px;
  border-bottom: 1px solid var(--hm-line);
  background: var(--hm-bg);
}
.hm-title-wrap { display: flex; align-items: center; gap: 9px; }
.hm-title-mark {
  display: inline-flex;
  width: 27px;
  height: 27px;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: var(--hm-hover);
  color: var(--hm-accent);
}
.hm-title { margin: 0; font-size: 16px; font-weight: 600; letter-spacing: 0.01em; }
.hm-title-text { display: flex; flex-direction: column; min-width: 0; }
.hm-top-sub { font-size: 11px; color: var(--hm-ink3); margin-top: 2px; white-space: nowrap; }
.hm-stats-inline { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.hm-chip {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--hm-hover);
  color: var(--hm-ink2);
  font-size: 11.5px;
  white-space: nowrap;
}
.hm-chip b { color: var(--hm-ink); font-weight: 600; font-size: 12px; font-variant-numeric: tabular-nums; }
.hm-chip-sep { color: var(--hm-ink3); }
.hm-top-actions { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.hm-seg { display: inline-flex; padding: 2px; gap: 2px; border-radius: 999px; background: var(--hm-hover); }
.hm-seg button {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 12px;
  color: var(--hm-ink2);
  transition: background 0.15s ease, color 0.15s ease;
}
.hm-seg button:hover { color: var(--hm-ink); }
.hm-seg button.hm-is-on { background: var(--hm-layer2); color: var(--hm-ink); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1); }

/* buttons */
.hm-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 11px;
  border-radius: 8px;
  border: 1px solid var(--hm-line2);
  color: var(--hm-ink);
  background: transparent;
  font-size: 12.5px;
  transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
  white-space: nowrap;
}
.hm-btn:hover:not(:disabled) { background: var(--hm-hover); }
.hm-btn.hm-is-small { padding: 4px 9px; font-size: 11.5px; border-radius: 7px; }
.hm-btn.hm-is-primary { background: var(--hm-primary); color: var(--hm-primary-ink); border-color: transparent; }
.hm-btn.hm-is-primary:hover:not(:disabled) { opacity: 0.88; background: var(--hm-primary); }
.hm-btn.hm-is-danger { color: var(--hm-danger); border-color: color-mix(in srgb, var(--hm-danger) 42%, transparent); }
.hm-btn.hm-is-danger:hover:not(:disabled) { background: color-mix(in srgb, var(--hm-danger) 9%, transparent); }
.hm-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  color: var(--hm-ink3);
  flex: none;
}
.hm-icon-btn:hover { background: var(--hm-hover); color: var(--hm-ink); }

/* banners */
.hm-banner {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin: 10px 20px 0;
  padding: 8px 11px;
  border-radius: 9px;
  font-size: 11.5px;
  flex: none;
}
.hm-banner-text { flex: 1; min-width: 0; word-break: break-word; }
.hm-banner.hm-is-ok {
  background: color-mix(in srgb, var(--hm-ok) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--hm-ok) 32%, transparent);
  color: var(--hm-ok);
}
.hm-banner.hm-is-error {
  background: color-mix(in srgb, var(--hm-danger) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--hm-danger) 32%, transparent);
  color: var(--hm-danger);
}
.hm-banner .hm-btn { align-self: center; }

/* content shell */
.hm-content { position: relative; flex: 1 1 auto; min-height: 0; overflow: hidden; display: flex; }
.hm-content > * { min-height: 0; }
.hm-overview {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 392px;
  width: 100%;
  height: 100%;
  min-height: 0;
}
.hm-overview.hm-is-narrow { grid-template-columns: minmax(0, 1fr); }
.hm-list { overflow-y: auto; overflow-x: hidden; padding: 18px 22px 56px; min-height: 0; }
.hm-rail {
  border-left: 1px solid var(--hm-line);
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--hm-bg);
}

/* stats */
.hm-stat-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-bottom: 20px; }
.hm-overview-search { display: flex; margin-bottom: 12px; }
.hm-search-inline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  padding: 0 8px 0 10px;
  min-width: 0;
  max-width: 460px;
  flex: 1;
  border: 1px solid var(--hm-line2);
  border-radius: 10px;
  background: var(--hm-layer1);
  color: var(--hm-ink3);
}
.hm-search-inline input {
  border: 0;
  outline: none;
  background: transparent;
  flex: 1;
  min-width: 0;
  font-size: 12px;
  color: var(--hm-ink);
  padding: 2px 0;
}
.hm-search-inline input::placeholder { color: var(--hm-ink3); }
.hm-stat {
  border: 1px solid var(--hm-line);
  border-radius: var(--hm-radius);
  padding: 10px 12px;
  background: var(--hm-layer1);
  min-width: 0;
}
.hm-stat.hm-is-warn { border-color: color-mix(in srgb, var(--hm-warn) 38%, transparent); }
.hm-stat-label { font-size: 11px; color: var(--hm-ink3); letter-spacing: 0.03em; }
.hm-stat-value { font-size: 19px; font-weight: 600; font-variant-numeric: tabular-nums; letter-spacing: -0.01em; margin-top: 2px; }
.hm-stat-sub {
  font-size: 10.5px;
  color: var(--hm-ink3);
  margin-top: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* sections */
.hm-section { margin-bottom: 24px; }
.hm-section-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.hm-section-heading { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
.hm-section-title { margin: 0; font-size: 12px; font-weight: 600; letter-spacing: 0.06em; color: var(--hm-ink2); }
.hm-section-hint { font-size: 11px; color: var(--hm-ink3); }
.hm-group { margin-bottom: 16px; }
.hm-group-head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; color: var(--hm-ink2); font-size: 12.5px; font-weight: 600; }
.hm-group-count { color: var(--hm-ink3); font-weight: 400; font-size: 11px; }
.hm-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(288px, 1fr)); gap: 10px; }

/* store cards */
.hm-card {
  border: 1px solid var(--hm-line);
  border-radius: var(--hm-radius);
  background: var(--hm-layer1);
  overflow: hidden;
  transition: border-color 0.16s ease;
  min-width: 0;
}
.hm-card:hover { border-color: var(--hm-line2); }
.hm-card.hm-is-open { border-color: var(--hm-line2); }
.hm-card-head { display: block; width: 100%; padding: 11px 13px 10px; }
.hm-card-head:hover { background: var(--hm-hover); }
.hm-card-top { display: flex; align-items: center; gap: 7px; min-width: 0; }
.hm-card-file { font-family: var(--hm-mono); font-size: 13px; font-weight: 600; letter-spacing: -0.01em; }
.hm-card-profile { color: var(--hm-ink3); font-size: 11px; margin-left: auto; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hm-card-meta { display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 11.5px; color: var(--hm-ink3); }
.hm-card-foot { display: flex; align-items: center; gap: 8px; margin-top: 7px; min-height: 16px; }
.hm-card-path {
  flex: 1;
  min-width: 0;
  font-family: var(--hm-mono);
  font-size: 9.5px;
  color: var(--hm-ink3);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  direction: rtl;
  text-align: left;
  opacity: 0.85;
}
.hm-chevron { display: inline-flex; color: var(--hm-ink3); transition: transform 0.16s ease; transform: rotate(0deg); }
.hm-chevron.hm-is-open { transform: rotate(90deg); }

/* badges / budget */
.hm-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 500;
  line-height: 1.7;
  white-space: nowrap;
  flex: none;
}
.hm-badge-active { background: color-mix(in srgb, var(--hm-accent) 15%, transparent); color: var(--hm-accent); }
.hm-badge-archive { background: var(--hm-hover); color: var(--hm-ink3); border: 1px solid var(--hm-line); }
.hm-badge-readonly { background: var(--hm-hover); color: var(--hm-ink3); }
.hm-budget { margin-top: 8px; }
.hm-budget-track { height: 4px; border-radius: 999px; background: var(--hm-hover); overflow: hidden; }
.hm-budget-fill { height: 100%; border-radius: 999px; background: var(--hm-accent); transition: width 0.3s ease; }
.hm-budget.hm-is-over .hm-budget-fill { background: var(--hm-warn); }
.hm-budget-text {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: 4px;
  font-size: 10px;
  color: var(--hm-ink3);
  font-variant-numeric: tabular-nums;
}
.hm-warn-text { color: var(--hm-warn-ink); }
.hm-warn-tag { color: var(--hm-warn-ink); }

/* entries */
.hm-entries { border-top: 1px solid var(--hm-line); background: var(--hm-bg); max-height: 320px; overflow-y: auto; }
.hm-entries-empty { padding: 14px 13px; font-size: 11.5px; color: var(--hm-ink3); }
.hm-entry { display: block; width: 100%; padding: 8px 13px; border-top: 1px solid var(--hm-line); }
.hm-entry:first-child { border-top: 0; }
.hm-entry:hover { background: var(--hm-hover); }
.hm-entry.hm-is-active { background: color-mix(in srgb, var(--hm-accent) 9%, transparent); box-shadow: inset 2px 0 0 var(--hm-accent); }
.hm-entry-title { display: flex; align-items: baseline; gap: 8px; font-size: 12.5px; font-weight: 600; color: var(--hm-ink); min-width: 0; }
.hm-entry-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hm-entry-idx { color: var(--hm-ink3); font-weight: 400; font-size: 10px; font-variant-numeric: tabular-nums; flex: none; }
.hm-entry-store { margin-left: auto; color: var(--hm-ink3); font-size: 10px; font-weight: 400; flex: none; }
.hm-entry-preview {
  font-size: 11.5px;
  color: var(--hm-ink2);
  margin-top: 2px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}
.hm-entry-meta { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; margin-top: 5px; font-size: 10px; color: var(--hm-ink3); }
.hm-entry-no-entity { opacity: 0.7; }
.hm-tag {
  padding: 0 6px;
  border-radius: 5px;
  border: 1px solid var(--hm-line);
  color: var(--hm-ink3);
  font-size: 10px;
  line-height: 1.7;
  white-space: nowrap;
}
.hm-tag-more { opacity: 0.8; }

/* detail */
.hm-detail { display: flex; flex-direction: column; min-height: 0; height: 100%; background: var(--hm-bg); }
.hm-detail-head { flex: none; padding: 13px 16px 10px; border-bottom: 1px solid var(--hm-line); }
.hm-detail-kicker { display: flex; align-items: center; gap: 8px; font-size: 11px; color: var(--hm-ink3); min-height: 22px; }
.hm-detail-close { margin-left: auto; }
.hm-detail-title { margin: 5px 0 0; font-size: 14.5px; font-weight: 600; line-height: 1.45; word-break: break-word; }
.hm-detail-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 8px; font-size: 10.5px; color: var(--hm-ink3); }
.hm-dot-sep { opacity: 0.6; }
.hm-detail-entities { display: inline-flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.hm-detail-body { flex: 1 1 auto; min-height: 100px; overflow-y: auto; padding: 12px 16px; }
.hm-detail-text {
  margin: 0;
  font-family: var(--hm-mono);
  font-size: 12px;
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
  color: var(--hm-ink);
}
.hm-detail-actions { flex: none; padding: 10px 16px 14px; border-top: 1px solid var(--hm-line); display: flex; flex-direction: column; gap: 8px; }
.hm-action-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.hm-busy-text { font-size: 11px; color: var(--hm-ink3); }
.hm-detail-empty { padding: 40px 20px; color: var(--hm-ink3); font-size: 12px; text-align: center; }
.hm-inline-alert {
  margin-top: 10px;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid color-mix(in srgb, var(--hm-danger) 42%, transparent);
  background: color-mix(in srgb, var(--hm-danger) 8%, transparent);
  color: var(--hm-danger);
  font-size: 11.5px;
  line-height: 1.5;
  white-space: pre-wrap;
  word-break: break-word;
}
.hm-editor { display: flex; flex-direction: column; gap: 8px; min-height: 100%; }
.hm-editor-input {
  width: 100%;
  min-height: 240px;
  flex: 1;
  resize: vertical;
  border-radius: 8px;
  border: 1px solid var(--hm-line2);
  background: var(--hm-layer1);
  color: var(--hm-ink);
  padding: 9px 11px;
  font-family: var(--hm-mono);
  font-size: 12px;
  line-height: 1.65;
  outline: none;
}
.hm-editor-input:focus { border-color: var(--hm-accent); }
.hm-editor-foot { display: flex; justify-content: space-between; gap: 8px; font-size: 10.5px; color: var(--hm-ink3); }
.hm-import-block { display: flex; flex-direction: column; gap: 8px; }
.hm-import-note { font-size: 11px; line-height: 1.55; color: var(--hm-ink3); max-width: 340px; }
.hm-import-title { font-size: 11px; color: var(--hm-ink3); }
.hm-confirm-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.hm-confirm-text { font-size: 11.5px; color: var(--hm-ink2); }
.hm-detail-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 100%;
  padding: 30px;
  text-align: center;
}
.hm-detail-placeholder-glyph { color: var(--hm-ink3); opacity: 0.45; margin-bottom: 4px; }
.hm-detail-placeholder-title { margin: 0; font-size: 12.5px; color: var(--hm-ink2); }
.hm-detail-placeholder-hint { margin: 0; font-size: 11px; color: var(--hm-ink3); max-width: 240px; line-height: 1.6; }
.hm-entity-sub { font-size: 11px; color: var(--hm-ink3); margin-bottom: 8px; }
.hm-entity-list { display: flex; flex-direction: column; border: 1px solid var(--hm-line); border-radius: 9px; overflow: hidden; }
.hm-entity-row { border-top: 1px solid var(--hm-line); }
.hm-entity-row:first-child { border-top: 0; }

/* settings */
.hm-panel { border: 1px solid var(--hm-line); border-radius: var(--hm-radius); background: var(--hm-layer1); overflow: hidden; }
.hm-set-row { display: flex; align-items: center; gap: 14px; padding: 11px 14px; }
.hm-set-row + .hm-set-row { border-top: 1px solid var(--hm-line); }
.hm-set-text { flex: 1; min-width: 0; }
.hm-set-label { font-size: 12.5px; font-weight: 500; }
.hm-set-hint { font-size: 11px; color: var(--hm-ink3); margin-top: 2px; line-height: 1.5; }
.hm-set-control { flex: none; }
.hm-budget-section { border-top: 1px solid var(--hm-line); padding: 10px 14px 12px; }
.hm-budget-row { display: flex; align-items: flex-end; gap: 10px; flex-wrap: wrap; }
.hm-budget-field { display: flex; flex-direction: column; gap: 3px; font-size: 10.5px; color: var(--hm-ink3); }
.hm-budget-field input {
  width: 92px;
  padding: 5px 7px;
  border: 1px solid var(--hm-line);
  border-radius: 6px;
  background: var(--hm-layer2);
  color: var(--hm-ink);
  font: inherit;
  font-size: 12px;
}
.hm-budget-field input:disabled { opacity: 0.6; }
.hm-budget-range { font-size: 9.5px; color: var(--hm-ink3); }
.hm-budget-now { margin-left: auto; font-size: 10.5px; color: var(--hm-ink3); white-space: nowrap; }
.hm-budget-note { margin-top: 7px; font-size: 10.5px; color: var(--hm-ink3); line-height: 1.55; }
.hm-budget-error { margin-top: 6px; font-size: 11px; color: var(--hm-warn-ink); }
.hm-toggle { position: relative; width: 36px; height: 20px; border-radius: 999px; background: var(--hm-line2); transition: background 0.18s ease; flex: none; }
.hm-toggle.hm-is-on { background: var(--hm-accent); }
.hm-toggle-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-switch-thumb, #ffffff);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  transition: transform 0.18s ease;
}
.hm-toggle.hm-is-on .hm-toggle-knob { transform: translateX(16px); }
.hm-archive-section { border-top: 1px solid var(--hm-line); padding: 10px 14px 12px; }
.hm-archive-head { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; font-size: 11.5px; font-weight: 500; color: var(--hm-ink2); margin-bottom: 6px; }
.hm-archive-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); gap: 2px 10px; }
.hm-check {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 5px 4px;
  border-radius: 6px;
  font-size: 11.5px;
  color: var(--hm-ink2);
  min-width: 0;
}
.hm-check:hover:not(:disabled) { background: var(--hm-hover); }
.hm-check-box {
  width: 15px;
  height: 15px;
  border-radius: 4px;
  border: 1px solid var(--hm-line2);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--hm-primary-ink);
  flex: none;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.hm-check.hm-is-on .hm-check-box { background: var(--hm-accent); border-color: var(--hm-accent); }
.hm-check-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* health */
.hm-health-ok { display: flex; align-items: center; gap: 8px; padding: 11px 14px; font-size: 12px; color: var(--hm-ink2); }
.hm-health-item { display: flex; align-items: baseline; gap: 8px; padding: 7px 14px; border-top: 1px solid var(--hm-line); font-size: 11.5px; color: var(--hm-ink2); flex-wrap: wrap; }
.hm-health-item:first-child { border-top: 0; }
.hm-health-kind { color: var(--hm-warn-ink); font-weight: 600; flex: none; }
.hm-health-text { flex: 1; min-width: 120px; word-break: break-word; }
.hm-health-stores { display: inline-flex; gap: 4px; flex-wrap: wrap; }

/* empty block */
.hm-empty-block { border: 1px dashed var(--hm-line2); border-radius: var(--hm-radius); padding: 20px; text-align: center; }
.hm-empty-block h3 { margin: 0 0 4px; font-size: 13px; color: var(--hm-ink); font-weight: 600; }
.hm-empty-block p { margin: 0; font-size: 11.5px; color: var(--hm-ink3); }

/* loading / error */
.hm-loading { width: 100%; padding: 32px 26px; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; }
.hm-shimmer {
  height: 13px;
  border-radius: 7px;
  background: linear-gradient(90deg, var(--hm-hover) 25%, var(--hm-line2) 37%, var(--hm-hover) 63%);
  background-size: 400% 100%;
  animation: hm-shimmer 1.4s ease infinite;
}
@keyframes hm-shimmer { 0% { background-position: 100% 0; } 100% { background-position: 0 0; } }
.hm-loading-text { font-size: 11.5px; color: var(--hm-ink3); margin-top: 4px; }
.hm-state { max-width: 540px; margin: 11vh auto; padding: 26px; text-align: center; color: var(--hm-ink2); }
.hm-state-icon { display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; border-radius: 50%; background: color-mix(in srgb, var(--hm-danger) 12%, transparent); color: var(--hm-danger); margin-bottom: 10px; }
.hm-state h2 { margin: 0 0 6px; font-size: 15px; font-weight: 600; color: var(--hm-ink); }
.hm-state p { margin: 0 0 12px; font-size: 12px; color: var(--hm-ink3); }
.hm-state-error {
  margin: 0 0 14px;
  padding: 9px 11px;
  border-radius: 8px;
  border: 1px solid var(--hm-line2);
  background: var(--hm-layer1);
  font-family: var(--hm-mono);
  font-size: 11px;
  color: var(--hm-ink2);
  white-space: pre-wrap;
  word-break: break-word;
  text-align: left;
}

/* drawer */
.hm-drawer {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(420px, 92%);
  background: var(--hm-bg);
  border-left: 1px solid var(--hm-line2);
  box-shadow: -18px 0 40px rgba(0, 0, 0, 0.18);
  display: flex;
  flex-direction: column;
  z-index: 30;
  animation: hm-slide 0.16s ease;
}
@keyframes hm-slide { from { transform: translateX(14px); opacity: 0.5; } to { transform: none; opacity: 1; } }

/* graph */
.hm-graph { position: relative; width: 100%; height: 100%; min-height: 0; overflow: hidden; background: var(--hm-graph-bg); }
.hm-graph-canvas-wrap { position: absolute; inset: 0; }
.hm-canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: grab; }
.hm-canvas.hm-is-panning { cursor: grabbing; }
.hm-graph-toolbar {
  position: absolute;
  top: 12px;
  left: 12px;
  right: 12px;
  display: flex;
  align-items: flex-start;
  gap: 8px;
  flex-wrap: wrap;
  z-index: 12;
  pointer-events: none;
}
.hm-graph-toolbar > * { pointer-events: auto; }
.hm-graph-panel {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 3px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--hm-layer2) 88%, transparent);
  border: 1px solid var(--hm-line);
  backdrop-filter: blur(12px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}
.hm-graph-panel-label { font-size: 10px; color: var(--hm-ink3); padding: 0 6px 0 4px; white-space: nowrap; }
.hm-search { gap: 6px; padding: 3px 4px 3px 9px; min-width: 230px; color: var(--hm-ink3); }
.hm-search input {
  border: 0;
  outline: none;
  background: transparent;
  width: 170px;
  min-width: 90px;
  font-size: 12px;
  color: var(--hm-ink);
  padding: 2px 0;
}
.hm-search input::placeholder { color: var(--hm-ink3); }
.hm-search-count { font-size: 10px; color: var(--hm-ink3); white-space: nowrap; font-variant-numeric: tabular-nums; }
.hm-graph-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 7px;
  font-size: 11px;
  color: var(--hm-ink2);
  white-space: nowrap;
  transition: background 0.14s ease, color 0.14s ease;
}
.hm-graph-chip:hover:not(:disabled):not(.hm-is-disabled) { background: var(--hm-hover); color: var(--hm-ink); }
.hm-graph-chip.hm-is-on { background: color-mix(in srgb, var(--hm-accent) 14%, transparent); color: var(--hm-accent); }
.hm-graph-chip.hm-is-disabled { opacity: 0.45; }
.hm-graph-depth { padding: 3px 7px; font-variant-numeric: tabular-nums; }
.hm-graph-reset { margin-left: auto; }
.hm-legend {
  position: absolute;
  left: 12px;
  bottom: 36px;
  z-index: 12;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 7px 10px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--hm-layer2) 86%, transparent);
  border: 1px solid var(--hm-line);
  backdrop-filter: blur(12px);
  max-width: 230px;
  max-height: 42%;
  overflow-y: auto;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
}
.hm-legend-title { font-size: 9.5px; letter-spacing: 0.08em; color: var(--hm-ink3); text-transform: uppercase; margin-bottom: 1px; }
.hm-legend-item { display: flex; align-items: center; gap: 6px; font-size: 10.5px; color: var(--hm-ink2); min-width: 0; }
.hm-legend-dot { width: 7px; height: 7px; border-radius: 50%; flex: none; }
.hm-legend-label { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hm-graph-hint { position: absolute; left: 14px; bottom: 12px; z-index: 11; font-size: 10px; color: var(--hm-ink3); opacity: 0.8; pointer-events: none; }
.hm-graph-empty {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: var(--hm-ink3);
  font-size: 12.5px;
  text-align: center;
  padding: 30px;
}
.hm-graph-empty-hint { font-size: 11px; opacity: 0.8; max-width: 360px; line-height: 1.6; }

@media (max-width: 900px) {
  .hm-stat-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .hm-list { padding: 14px 14px 48px; }
  .hm-topbar { padding: 10px 14px; gap: 10px; }
  .hm-top-actions { margin-left: 0; }
  .hm-legend { display: none; }
  .hm-search { min-width: 0; }
  .hm-search input { width: 110px; }
}
`;

    /* ------------------------------------------------------------------ *
     * registration
     * ------------------------------------------------------------------ */

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: 'hermes-memory' }, Page));
        ctx.effect(() => ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
          { name: 'sidebar.panellist', id: 'hermes-memory', order: 20, label: () => t('title') },
          SidebarIcon,
        )));
      },
    };
  },
});
