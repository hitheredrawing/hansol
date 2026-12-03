import { useEffect, useState } from 'react';
import type { Lang, ProductId } from './data/catalog';
import { Header } from './components/Header';
import { HansolSection } from './components/HansolSection';
import { HanbyeolSection } from './components/HanbyeolSection';
import { BerrysoomSection } from './components/BerrysoomSection';
import { Footer } from './components/Footer';
import { ProductDrawer } from './components/ProductDrawer';

type SectionKey = 'hansol' | 'hanbyeol' | 'berrysoom';
const SECTION_KEYS: SectionKey[] = ['hansol', 'hanbyeol', 'berrysoom'];

export default function App() {
  const [lang, setLang] = useState<Lang>('ko');
  const [activeSection, setActiveSection] = useState<SectionKey>('hansol');
  const [drawerProductId, setDrawerProductId] = useState<ProductId | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const updateActiveNav = () => {
      const scrollY = window.scrollY + 140;
      let current: SectionKey = 'hansol';
      for (const id of SECTION_KEYS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveNav();
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveNav);
  }, []);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ko' ? 'en' : 'ko'));
  };

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-[#2E2B29]">
      <Header activeSection={activeSection} lang={lang} onToggleLang={handleToggleLang} />

      <main>
        <HansolSection lang={lang} />
        <HanbyeolSection lang={lang} onOpenDrawer={setDrawerProductId} />
        <BerrysoomSection lang={lang} onOpenDrawer={setDrawerProductId} />
      </main>

      <Footer lang={lang} />

      <ProductDrawer
        productId={drawerProductId}
        lang={lang}
        onClose={() => setDrawerProductId(null)}
      />
    </div>
  );
}
