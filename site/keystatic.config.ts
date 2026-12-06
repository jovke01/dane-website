import { config, collection, singleton, fields } from '@keystatic/core';

const text = (label: string, multiline = false) => fields.text({ label, multiline });
const pair = (a = 'Title', b = 'Text') =>
  fields.object({ title: text(a), text: text(b, true) });
const pairList = (label: string, itemLabel = 'Item') =>
  fields.array(pair(), { label, itemLabel: (p) => p.fields.title.value || itemLabel });
const strings = (label: string, multiline = false) =>
  fields.array(text('Text', multiline), { label, itemLabel: (p) => p.value.slice(0, 50) || 'Item' });

const packageList = (label: string) =>
  fields.array(
    fields.object({
      name: text('Name'),
      audience: text('Who it is for', true),
      price: text('Price (number, or [PRICE])'),
      oldPrice: text('Old price to strike through (number, optional)'),
      unit: text('Unit under price'),
      featured: fields.checkbox({ label: 'Featured' }),
      features: strings('Features', true),
    }),
    { label, itemLabel: (p) => p.fields.name.value || 'Package' },
  );

// Keys match the paths in src/components/Icon.astro.
const iconField = () =>
  fields.select({
    label: 'Icon',
    options: [
      { label: 'Website', value: 'site' },
      { label: 'Writing', value: 'text' },
      { label: 'Domain', value: 'domain' },
      { label: 'Email', value: 'mail' },
      { label: 'Search', value: 'search' },
      { label: 'Statistics', value: 'chart' },
      { label: 'Blog', value: 'blog' },
      { label: 'Trust', value: 'trust' },
      { label: 'Chat', value: 'chat' },
      { label: 'Clock', value: 'clock' },
    ],
    defaultValue: 'site',
  });

export default config({
  storage: { kind: 'local' },
  ui: { brand: { name: 'Site CMS' } },
  singletons: {
    site: singleton({
      label: 'Site settings',
      path: 'src/content/site',
      format: 'json',
      schema: {
        name: text('Name / brand'),
        email: text('Email'),
        phone: text('Phone'),
        year: text('Copyright year'),
        tagline: text('Footer tagline'),
        pageTitle: text('Browser title (SEO)'),
        pageDescription: text('Meta description (SEO)', true),
      },
    }),
    landing: singleton({
      label: 'Landing page',
      path: 'src/content/landing',
      format: 'json',
      schema: {
        hero: fields.object(
          {
            eyebrow: text('Small line above title'),
            title: text('Title', true),
            primaryButton: text('Primary button'),
            secondaryButton: text('Secondary button'),
            proof: text('Line under buttons', true),
          },
          { label: '1. Hero' },
        ),
        problem: fields.object(
          {
            title: text('Title', true),
            subtitle: text('Subtitle', true),
            triedTitle: text('Story box 1: title'),
            tried: strings('Story box 1: points', true),
            triedNote: text('Story box 1: closing line', true),
            customersTitle: text('Story box 2: title'),
            customersText: text('Story box 2: text', true),
            items: pairList('Problems'),
            answer: text('Closing answer (**bold** supported)', true),
          },
          { label: '2. Problem' },
        ),
        solution: fields.object(
          {
            title: text('Title', true),
            subtitle: text('Subtitle', true),
            pillars: pairList('Pillars'),
          },
          { label: '3. Solution' },
        ),
        experience: fields.object(
          {
            title: text('Title', true),
            subtitle: text('Subtitle', true),
            stats: fields.array(
              fields.object({ value: text('Number'), label: text('Label'), text: text('Detail', true) }),
              { label: 'Numbers', itemLabel: (p) => p.fields.label.value || 'Number' },
            ),
            body: text('Paragraph', true),
            note: text('Proof note', true),
          },
          { label: '3b. Experience' },
        ),
        report: fields.object(
          {
            title: text('Title', true),
            subtitle: text('Subtitle', true),
            previewAlt: text('Preview image: alt text'),
            previewCaption: text('Preview image: caption'),
            listTitle: text('List title'),
            list: strings('What is inside', true),
            pdfButton: text('PDF button'),
            pdfNote: text('Note under PDF button', true),
            blogButton: text('Deep dive button'),
            blogText: text('Deep dive text', true),
          },
          { label: '5b. Sample report' },
        ),
        requirements: fields.object(
          {
            title: text('Title', true),
            subtitle: text('Subtitle', true),
            listTitle: text('List box: title'),
            list: strings('List box: items'),
            listNote: text('List box: closing line', true),
            howTitle: text('How box: title'),
            how: strings('How box: paragraphs', true),
            points: strings('Checklist', true),
            tipTitle: text('Tip title'),
            tip: text('Tip text', true),
          },
          { label: '4. What we need from you (optional)' },
        ),
        services: fields.object(
          {
            title: text('Title', true),
            items: fields.array(
              fields.object({
                icon: iconField(),
                title: text('Title'),
                text: text('Text', true),
              }),
              { label: 'Services', itemLabel: (p) => p.fields.title.value || 'Service' },
            ),
            extra: fields.object({ title: text('Title'), text: text('Text', true) }, { label: 'Highlighted item' }),
          },
          { label: '5. Services' },
        ),
        packages: fields.object(
          {
            title: text('Title', true),
            subtitle: text('Subtitle', true),
            badge: text('Featured badge'),
            buttonLabel: text('Card button'),
            currency: text('Currency'),
            priceNote: text('Price footnote'),
            tabsLabel: text('Tabs accessible label'),
            tabClubLabel: text('Tab 1 label'),
            tabPlayerLabel: text('Tab 2 label'),
            savePrefix: text('Saving word, e.g. Save'),
            clubItems: packageList('Tab 1 packages'),
            playerItems: packageList('Tab 2 packages'),
            designTitle: text('Design box title'),
            designIntro: text('Design box text', true),
            helpText: text('Help line'),
            helpLink: text('Help link text'),
          },
          { label: '6. Packages' },
        ),
        promise: fields.object(
          {
            title: text('Title', true),
            intro: text('Intro (**bold** supported)', true),
            body: text('Paragraph', true),
            points: strings('Points', true),
          },
          { label: '7. Guarantee band' },
        ),
        steps: fields.object(
          {
            title: text('Title', true),
            stepLabel: text('Step word'),
            items: pairList('Steps'),
            deadline: text('Deadline line', true),
          },
          { label: '8. Process' },
        ),
        about: fields.object(
          {
            title: text('Title'),
            photoPlaceholder: text('Photo placeholder text'),
            paragraphs: strings('Paragraphs', true),
            emphasis: text('Bold closing paragraph', true),
          },
          { label: '9. About' },
        ),
        faq: fields.object(
          {
            title: text('Title'),
            items: fields.array(
              fields.object({ q: text('Question'), a: text('Answer', true) }),
              { label: 'Questions', itemLabel: (p) => p.fields.q.value || 'Question' },
            ),
          },
          { label: '11. FAQ' },
        ),
        contact: fields.object(
          { title: text('Title', true), body: text('Paragraph', true) },
          { label: '12. Contact' },
        ),
      },
    }),
  },
  collections: {
    blog: collection({
      label: 'Blog',
      path: 'src/content/blog/*',
      slugField: 'title',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        description: fields.text({ label: 'Description (SEO, list preview)', multiline: true }),
        date: fields.date({ label: 'Date', defaultValue: { kind: 'today' } }),
        draft: fields.checkbox({ label: 'Draft (hidden on site)' }),
        content: fields.markdoc({ label: 'Content' }),
      },
    }),
  },
});
