import { themes } from 'prism-react-renderer'
import type { Options } from '@docusaurus/preset-classic'
import type { Config } from '@docusaurus/types'
import { llms } from './plugins/llms'
import { viewAsMarkdown } from './plugins/view-as-markdown'

const baseUrl = '/mui-color-input/'
const htmlThatSimpleParsersCanRead = { swcHtmlMinimizer: false }

export default {
  title: 'MUI color input',
  tagline: 'A color input designed for the React library MUI',
  url: 'https://viclafouch.github.io',
  baseUrl,
  future: { v4: true, faster: htmlThatSimpleParsersCanRead },
  favicon: 'img/favicon.ico',
  organizationName: 'viclafouch',
  projectName: 'mui-color-input',
  deploymentBranch: 'gh-pages',
  trailingSlash: true,
  i18n: {
    defaultLocale: 'en',
    locales: ['en']
  },

  plugins: [llms],

  presets: [
    [
      'classic',
      {
        blog: false,
        theme: {
          customCss: './src/css/custom.css'
        },
        docs: {
          sidebarPath: './sidebars.ts',
          remarkPlugins: [[viewAsMarkdown, { baseUrl }]]
        },
        gtag: {
          trackingID: 'G-SZPGVX9K0M'
        }
      } satisfies Options
    ]
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark'
    },
    navbar: {
      title: 'MUI color input',
      logo: {
        alt: 'MUI color input',
        src: 'img/logo.jpg'
      },
      items: [
        {
          type: 'doc',
          docId: 'getting-started',
          position: 'left',
          label: 'Documentation'
        },
        {
          href: 'https://viclafouch.github.io/mui-color-input/llms.txt',
          label: 'llms.txt',
          position: 'right'
        },
        {
          href: 'https://github.com/viclafouch/mui-color-input',
          label: 'GitHub',
          position: 'right'
        },
        {
          href: 'https://www.npmjs.com/package/mui-color-input',
          label: 'NPM',
          position: 'right'
        }
      ]
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} by Victor de la Fouchardiere`
    },
    prism: {
      theme: themes.github,
      darkTheme: themes.dracula
    }
  }
} satisfies Config
