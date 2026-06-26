import React, { useEffect, lazy, Suspense, useCallback, useState } from 'react';
import { initScrollReveal } from './utils/animation.js';
import { injectOrganizationSchema, injectSoftwareSchema } from './utils/seo.js';
import './styles/globals.css';

// Global / overlay components
import CustomCursor from './components/CustomCursor/CustomCursor.jsx';
import LoadingScreen from './components/LoadingScreen/LoadingScreen.jsx';

// Eager-load above-the-fold components
import Navbar   from './components/Navbar/Navbar.jsx';
import Hero     from './components/Hero/Hero.jsx';
import Partners from './components/Partners/Partners.jsx';

// Lazy-load below-the-fold components
const Integrations    = lazy(() => import('./components/Integrations/Integrations.jsx'));
const VideoSection    = lazy(() => import('./components/VideoSection/VideoSection.jsx'));
const CaseStudies     = lazy(() => import('./components/CaseStudies/CaseStudies.jsx'));
const Workflow        = lazy(() => import('./components/Workflow/Workflow.jsx'));
const CommandCenter   = lazy(() => import('./components/CommandCenter/CommandCenter.jsx'));
const Dashboard       = lazy(() => import('./components/Dashboard/Dashboard.jsx'));
const NeuralSphere    = lazy(() => import('./components/NeuralSphere/NeuralSphere.jsx'));
const Features        = lazy(() => import('./components/Features/Features.jsx'));
const ProcessTimeline = lazy(() => import('./components/ProcessTimeline/ProcessTimeline.jsx'));
const Pricing         = lazy(() => import('./components/Pricing/Pricing.jsx'));
const FAQ             = lazy(() => import('./components/FAQ/FAQ.jsx'));
const Footer          = lazy(() => import('./components/Footer/Footer.jsx'));

/* Minimal section skeleton for Suspense fallback */
const SectionSkeleton = () => (
  <div className="py-24 lg:py-32" aria-hidden="true">
    <div className="section-container">
      <div
        className="h-8 w-32 rounded-lg mx-auto mb-6"
        style={{
          background: 'rgba(17,76,90,0.4)',
          animation: 'pulse-slow 2s ease infinite',
        }}
      />
      <div
        className="h-48 rounded-3xl"
        style={{
          background: 'rgba(17,76,90,0.2)',
          animation: 'pulse-slow 2s ease 0.3s infinite',
        }}
      />
    </div>
  </div>
);

/* Re-observe .reveal elements after each lazy section mounts */
const RevealingSection = ({ children, onMount }) => {
  useEffect(() => {
    // Give DOM a frame to paint before re-scanning for .reveal elements
    const id = requestAnimationFrame(() => onMount?.());
    return () => cancelAnimationFrame(id);
  }, [onMount]);
  return children;
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  // Single shared observer instance, recreated to pick up newly mounted elements
  const refreshReveal = useCallback(() => {
    // Re-query and observe any un-revealed elements
    const elements = document.querySelectorAll('.reveal:not(.revealed)');
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    elements.forEach((el) => observer.observe(el));
  }, []);

  useEffect(() => {
    // Inject JSON-LD structured data
    injectOrganizationSchema();
    injectSoftwareSchema();
  }, []);

  useEffect(() => {
    if (!isLoading) {
      // Initialize scroll reveal for above-fold elements AFTER loading finishes
      const cleanup = initScrollReveal();
      return cleanup;
    }
  }, [isLoading]);

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      {/* Custom Global Cursor */}
      <CustomCursor />

      {/* Skip to main content — accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4
                   focus:z-[100] btn btn-primary text-sm px-4 py-2"
      >
        Skip to content
      </a>

      {/* Sticky Navbar */}
      <Navbar />

      {/* Main content */}
      <main id="main-content" tabIndex="-1" style={{ opacity: isLoading ? 0 : 1, transition: 'opacity 0.4s ease' }}>
        {/* Above-the-fold — eager */}
        <Hero />
        <Partners />

        {/* Below-the-fold — lazy, each triggers reveal refresh on mount */}
        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <Integrations />
          </RevealingSection>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <VideoSection />
          </RevealingSection>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <CaseStudies />
          </RevealingSection>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <Workflow />
          </RevealingSection>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <CommandCenter />
          </RevealingSection>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <Dashboard />
          </RevealingSection>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <NeuralSphere />
          </RevealingSection>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <Features />
          </RevealingSection>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <ProcessTimeline />
          </RevealingSection>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <Pricing />
          </RevealingSection>
        </Suspense>

        <Suspense fallback={<SectionSkeleton />}>
          <RevealingSection onMount={refreshReveal}>
            <FAQ />
          </RevealingSection>
        </Suspense>
      </main>

      {/* Footer */}
      <Suspense fallback={null}>
        <RevealingSection onMount={refreshReveal}>
          <Footer />
        </RevealingSection>
      </Suspense>
    </>
  );
}

export default App;
