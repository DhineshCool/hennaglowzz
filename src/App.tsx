import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AftercareTimeline } from './components/AftercareTimeline';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HomeHighlights } from './components/HomeHighlights';
import { InquirySection } from './components/InquirySection';
import { LookbookGallery } from './components/LookbookGallery';
import { MobileBottomNav } from './components/MobileBottomNav';
import { MoodboardDrawer } from './components/MoodboardDrawer';
import { Navbar } from './components/Navbar';
import { OrganicConesSection } from './components/OrganicConesSection';
import { StainGuide } from './components/StainGuide';
import { TestimonialsFaq } from './components/TestimonialsFaq';
import { SITE_CONFIG } from './config/siteConfig';
import { DESIGNS, PACKAGE_TIERS } from './data/hennaData';
import type { HennaDesign, PageId, QuoteSelection } from './types';

function loadInitialSavedIds(): Set<string> {
  const validIds = new Set(DESIGNS.map((d) => d.id));
  try {
    const hash = window.location.hash;
    if (hash.startsWith('#saved=')) {
      const value = hash.slice('#saved='.length);
      if (value === 'none') return new Set();
      const parsed = value
        .split(',')
        .map((s) => s.trim())
        .filter((id) => validIds.has(id));
      if (parsed.length > 0) return new Set(parsed);
    }
    const raw = window.localStorage.getItem(SITE_CONFIG.storageKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((id): id is string => typeof id === 'string' && validIds.has(id)));
      }
    }
  } catch {
    // Ignore storage errors and start with an empty shortlist.
  }
  return new Set();
}

function parsePageFromHash(hash: string): { page: PageId; anchorId?: string } {
  const clean = hash.replace(/^#/, '').toLowerCase();
  if (clean === 'lookbook' || clean === 'gallery') return { page: 'lookbook' };
  if (clean === 'cones') return { page: 'cones' };
  if (clean === 'aftercare') return { page: 'cones', anchorId: 'aftercare' };
  if (clean === 'book' || clean === 'booking' || clean === 'packages') return { page: 'book' };
  if (clean === 'reviews') return { page: 'home', anchorId: 'reviews' };
  if (clean === 'stain-guide') return { page: 'home', anchorId: 'stain-guide' };
  return { page: 'home' };
}

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parsePageFromHash(window.location.hash).page : 'home'
  );
  const [savedIds, setSavedIds] = useState<Set<string>>(() => loadInitialSavedIds());
  const [isMoodboardOpen, setIsMoodboardOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [quoteSelection, setQuoteSelection] = useState<QuoteSelection>({
    packageId: PACKAGE_TIERS[0].id,
    packageName: PACKAGE_TIERS[0].name,
    conePreference: 'Open to Either',
    includeFeet: false,
    guestHands: 0,
    outstationTravel: false,
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const idsArr = Array.from(savedIds);
    try {
      window.localStorage.setItem(SITE_CONFIG.storageKey, JSON.stringify(idsArr));
    } catch {
      // Ignore storage errors.
    }
  }, [savedIds]);

  const navigate = useCallback((page: PageId, anchorId?: string) => {
    setActivePage(page);
    const nextHash = anchorId ? `#${anchorId}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    if (anchorId) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const { page, anchorId } = parsePageFromHash(window.location.hash);
      setActivePage(page);
      if (anchorId) {
        window.setTimeout(() => {
          document.getElementById(anchorId)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  const shareUrl = useMemo(() => {
    const idsArr = Array.from(savedIds);
    const base =
      typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : '';
    const hash = idsArr.length > 0 ? `#saved=${idsArr.join(',')}` : '#saved=none';
    return `${base}${hash}`;
  }, [savedIds]);

  const handleToggleSave = useCallback(
    (design: HennaDesign) => {
      setSavedIds((prev) => {
        const next = new Set(prev);
        if (next.has(design.id)) {
          next.delete(design.id);
          showToast(`Removed ${design.code} from Moodboard`);
        } else {
          next.add(design.id);
          showToast(`Saved ${design.code} (${design.title}) to Moodboard`);
        }
        return next;
      });
    },
    [showToast]
  );

  return (
    <div className="min-h-screen theme-bg theme-text flex flex-col">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        savedCount={savedIds.size}
        onOpenMoodboard={() => setIsMoodboardOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection onNavigate={navigate} />
            <HomeHighlights onNavigate={navigate} />
            <StainGuide />
            <TestimonialsFaq />
          </>
        )}

        {activePage === 'lookbook' && (
          <LookbookGallery
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onNavigate={navigate}
          />
        )}

        {activePage === 'cones' && (
          <>
            <OrganicConesSection onNotify={showToast} />
            <AftercareTimeline />
          </>
        )}

        {activePage === 'book' && (
          <InquirySection
            selection={quoteSelection}
            onChange={setQuoteSelection}
            savedIds={savedIds}
            onNavigate={navigate}
            onNotify={showToast}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <MobileBottomNav
        activePage={activePage}
        onNavigate={navigate}
        savedCount={savedIds.size}
        onOpenMoodboard={() => setIsMoodboardOpen(true)}
      />

      <MoodboardDrawer
        isOpen={isMoodboardOpen}
        onClose={() => setIsMoodboardOpen(false)}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
        shareUrl={shareUrl}
        onSendToBooking={() => {
          setIsMoodboardOpen(false);
          navigate('book');
          showToast('Saved designs attached to your inquiry!');
        }}
        onCopySuccess={showToast}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-20 md:bottom-6 right-4 md:right-6 z-[60] px-5 py-3 rounded-2xl bg-mossDark text-[#F2F5EF] border border-amberGold/45 shadow-2xl text-xs sm:text-sm font-medium transition-all duration-300 pointer-events-none ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}
      >
        {toast ?? ''}
      </div>
    </div>
  );
}
