import { AnimatedOutlet } from './AnimatedOutlet';
import { BackToTop } from './BackToTop';
import { BrandScreen } from './BrandScreen';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollProgress } from './ScrollProgress';
import { SkipLink } from './SkipLink';

/**
 * Coque commune à toutes les pages du portfolio.
 * `/design` reste volontairement en dehors de ce layout.
 */
export function Layout() {
  return (
    <>
      <SkipLink />
      <ScrollProgress />
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">
        <AnimatedOutlet />
      </main>
      <Footer />
      <BackToTop />
      <BrandScreen />
    </>
  );
}
