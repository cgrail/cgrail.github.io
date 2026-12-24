const repository = 'https://github.com/cgrail/cgrail.github.io';
const editUrl = `${repository}/edit/main/`;

/** @type {import('@docusaurus/types').Config} */
export default {
  title: '~/cgrail',
  tagline: 'Christian Grail',
  url: 'https://grails.de',
  baseUrl: '/',
  favicon: 'favicon.ico',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw', onBrokenMarkdownImages: 'throw' } },
  presets: [
    ['classic', {
      docs: false,
      blog: { blogTitle: 'Blog', blogDescription: 'Blog of Christian Grail', editUrl, onUntruncatedBlogPosts: 'ignore' },
      pages: { editUrl },
    }],
  ],
  themeConfig: {
    colorMode: { respectPrefersColorScheme: true },
    navbar: {
      title: '~/cgrail',
      items: [
        { to: '/blog/', label: 'Blog' },
        { to: '/projects/', label: 'Projects' },
        { to: '/about/', label: 'About' },
        { href: 'https://github.com/cgrail', label: 'GitHub', position: 'right' },
        { href: 'https://grails.de/blog/atom.xml', label: 'Feed', position: 'right' },
      ],
    },
  },
};
