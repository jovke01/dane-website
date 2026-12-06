import { defineMarkdocConfig, Markdoc } from '@astrojs/markdoc/config';

const { Tag } = Markdoc;

const icons = {
  insight: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M12 8v5M12 16.5v.5' }]],
  warning: [['path', { d: 'M12 3l10 18H2L12 3z' }], ['path', { d: 'M12 10v5M12 18v.5' }]],
  coach: [['path', { d: 'M4 6h16v10H9l-5 4V6z' }], ['path', { d: 'M8 10h8M8 13h5' }]],
};

const svg = (name) =>
  new Tag(
    'svg',
    { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', class: 'callout-icon' },
    icons[name].map(([t, a]) => new Tag(t, a)),
  );

export default defineMarkdocConfig({
  tags: {
    // {% stats %} {% stat value="30%" label="..." tone="bad" /%} {% /stats %}
    stats: {
      render: 'div',
      transform: (node, config) => new Tag('div', { class: 'stat-grid' }, node.transformChildren(config)),
    },
    stat: {
      selfClosing: true,
      attributes: {
        value: { type: String, required: true },
        label: { type: String, required: true },
        note: { type: String },
        tone: { type: String, default: 'neutral' },
      },
      transform: (node) => {
        const { value, label, note, tone = 'neutral' } = node.attributes;
        const m = String(value).match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
        const valueAttrs = { class: 'stat-value' };
        if (m) Object.assign(valueAttrs, { 'data-count': m[2], 'data-prefix': m[1], 'data-suffix': m[3] });
        return new Tag('div', { class: `stat stat-${tone}` }, [
          new Tag('span', valueAttrs, [value]),
          new Tag('span', { class: 'stat-label' }, [label]),
          ...(note ? [new Tag('span', { class: 'stat-note' }, [note])] : []),
        ]);
      },
    },
    // {% callout type="insight|warning|coach" title="..." %}text{% /callout %}
    callout: {
      attributes: { type: { type: String, default: 'insight' }, title: { type: String } },
      transform: (node, config) => {
        const { type = 'insight', title } = node.attributes;
        return new Tag('aside', { class: `callout callout-${type}`, 'data-reveal': '' }, [
          svg(type in icons ? type : 'insight'),
          new Tag('div', { class: 'callout-body' }, [
            ...(title ? [new Tag('p', { class: 'callout-title' }, [title])] : []),
            ...node.transformChildren(config),
          ]),
        ]);
      },
    },
    // {% intro %} ... {% /intro %}  opening block of a post
    intro: {
      render: 'section',
      transform: (node, config) => new Tag('section', { class: 'intro' }, node.transformChildren(config)),
    },
    // {% introtitle eyebrow="" top="" a="Bulls" b="Lakers" aLogo="" bLogo="" meta="" sub="" bottom="" /%}
    // Stacked headline with a scoreboard-style matchup card: [logo] [label + names] [logo]
    introtitle: {
      selfClosing: true,
      attributes: {
        eyebrow: { type: String },
        top: { type: String },
        a: { type: String, required: true },
        b: { type: String, required: true },
        aLogo: { type: String },
        bLogo: { type: String },
        meta: { type: String },
        sub: { type: String },
        bottom: { type: String },
      },
      transform: (node) => {
        const { eyebrow, top, a, b, aLogo, bLogo, meta, sub, bottom } = node.attributes;
        const badge = (name, logo) =>
          new Tag('span', { class: 'it-side' }, [
            logo
              ? new Tag('img', { src: logo, alt: `${name} logo`, loading: 'lazy' }, [])
              : new Tag('span', { class: 'it-mono', 'aria-hidden': 'true' }, [name.slice(0, 1)]),
          ]);
        const nameTag = (name) => new Tag('b', { class: 'it-name' }, [name]);
        return new Tag('div', { class: 'intro-title' }, [
          ...(eyebrow ? [new Tag('p', { class: 'it-eyebrow' }, [eyebrow])] : []),
          ...(top || bottom
            ? [new Tag('p', { class: 'it-line' }, [
                ...(top ? [top] : []),
                ...(bottom ? [' ', new Tag('span', { class: 'it-line-sub' }, [bottom])] : []),
              ])]
            : []),
          new Tag('div', { class: 'it-vs', role: 'group', 'aria-label': `${a} versus ${b}` }, [
            new Tag('span', { class: 'it-team it-a' }, [badge(a, aLogo), nameTag(a)]),
            new Tag('div', { class: 'it-center' }, [
              ...(meta ? [new Tag('span', { class: 'it-meta' }, [meta])] : []),
              new Tag('i', { class: 'it-vsmark' }, ['vs']),
              ...(sub ? [new Tag('span', { class: 'it-sub' }, [sub])] : []),
            ]),
            new Tag('span', { class: 'it-team it-b' }, [nameTag(b), badge(b, bLogo)]),
          ]),
        ]);
      },
    },
    // {% matchup a="Bulls" b="Lakers" /%}  inline chip
    matchup: {
      selfClosing: true,
      attributes: { a: { type: String, required: true }, b: { type: String, required: true } },
      transform: (node) =>
        new Tag('span', { class: 'matchup' }, [
          new Tag('b', {}, [node.attributes.a]),
          new Tag('i', {}, ['vs']),
          new Tag('b', {}, [node.attributes.b]),
        ]),
    },
    // {% versus label="Turnovers" a=11 b=7 lowerBetter=true /%}
    versus: {
      selfClosing: true,
      attributes: {
        label: { type: String, required: true },
        a: { type: Number, required: true },
        b: { type: Number, required: true },
        aName: { type: String, default: 'Bulls' },
        bName: { type: String, default: 'Lakers' },
        suffix: { type: String, default: '' },
        lowerBetter: { type: Boolean, default: false },
      },
      transform: (node) => {
        const { label, a, b, aName = 'Bulls', bName = 'Lakers', suffix = '', lowerBetter = false } = node.attributes;
        const max = Math.max(a, b, 1);
        const lead = a === b ? '' : (a > b) !== lowerBetter ? 'a' : 'b';
        const row = (side, name, v) =>
          new Tag('div', { class: `vs-row vs-${side}${lead === side ? ' vs-lead' : ''}` }, [
            new Tag('span', { class: 'vs-name' }, [name]),
            new Tag('span', { class: 'vs-track' }, [new Tag('span', { class: 'vs-bar', style: `--w:${Math.round((v / max) * 100)}%` }, [])]),
            new Tag('span', { class: 'vs-val' }, [`${v}${suffix}`]),
          ]);
        return new Tag('div', { class: 'vs', 'data-reveal': '' }, [
          new Tag('p', { class: 'vs-label' }, [label]),
          row('a', aName, a),
          row('b', bName, b),
        ]);
      },
    },
  },
});
