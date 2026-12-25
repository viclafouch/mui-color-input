import React from 'react'
import { clsx } from 'clsx'
import { type MuiColorInputValue, MuiColorInput } from 'mui-color-input'
import Link from '@docusaurus/Link'
import useBaseUrl from '@docusaurus/useBaseUrl'
import useDocusaurusContext from '@docusaurus/useDocusaurusContext'
import Layout from '@theme/Layout'
import '@site/src/css/index.css'
import styles from './index.module.css'

const HomepageHeader = () => {
  const { siteConfig } = useDocusaurusContext()
  const logoUrl = useBaseUrl('/img/logo.jpg')
  const [color, setColor] = React.useState<MuiColorInputValue>(
    'rgba(234, 18, 18, 0.87)'
  )

  const handleChangeColor = (newColor: MuiColorInputValue) => {
    setColor(newColor)
  }

  return (
    <main className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <img src={logoUrl} width={100} alt="MUI color input" />
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className={clsx('hero__subtitle', styles.subtitle)}>
          A color input designed for the React library{' '}
          <Link target="_blank" href="https://mui.com">
            MUI
          </Link>{' '}
          built with{' '}
          <Link
            target="_blank"
            href="https://www.npmjs.com/package/@ctrl/tinycolor"
          >
            TinyColor
          </Link>
          .
        </p>
        <MuiColorInput
          format="rgb"
          value={color}
          onChange={handleChangeColor}
          slotProps={{ htmlInput: { 'aria-label': 'Color' } }}
        />
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/getting-started"
          >
            Get started
          </Link>
        </div>
      </div>
    </main>
  )
}

const Home = () => {
  const { siteConfig } = useDocusaurusContext()

  return (
    <Layout description={siteConfig.tagline}>
      <HomepageHeader />
    </Layout>
  )
}

// oxlint-disable-next-line import/no-default-export -- Docusaurus reads the default export of a page
export default Home
