import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { SiteFooter } from './components/SiteFooter'
import { SiteHeader } from './components/SiteHeader'
import { RouteTransition } from './components/RouteTransition'
import type { Locale } from './content/translations'
import { HomePage } from './pages/HomePage'
import { ServicesPage } from './pages/ServicesPage'

function App() {
  const [locale, setLocale] = useState<Locale>('en')

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        {locale === 'zh-CN' ? '跳至主要内容' : 'Skip to content'}
      </a>
      <SiteHeader locale={locale} onLocaleChange={setLocale} />
      <RouteTransition />
      <Routes>
        <Route path="/" element={<HomePage locale={locale} />} />
        <Route path="/services" element={<ServicesPage locale={locale} />} />
        <Route path="*" element={<HomePage locale={locale} />} />
      </Routes>
      <SiteFooter locale={locale} />
    </div>
  )
}

export default App
