import { AnimatePresence } from 'framer-motion';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { BriefModal } from './components/BriefModal';
import { CynbitShowcase } from './components/CynbitShowcase';
import { EstimatePanel } from './components/EstimatePanel';
import { Footer } from './components/Footer';
import { PageShell, Reveal } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { NewsletterModal } from './components/NewsletterModal';
import { ScopeBuilder } from './components/ScopeBuilder';
import { TriageDashboard } from './components/TriageDashboard';
import { api } from './lib/api';
import { BitElevatePage } from './pages/BitElevatePage';
import { BlogPage } from './pages/BlogPage';
import { CareersPage } from './pages/CareersPage';
import { ExpertisePage, ImpactPage, StoryPage, TeamPage } from './pages/CompanyPages';
import { ContactPage } from './pages/ContactPage';
import type {
  BlueprintRecord,
  CatalogResponse,
  ComplexityTierId,
  CurrencyCode,
  DeliveryPaceId,
  EstimateResult,
  ScopeInput,
  ServicePillarId,
} from './types';

const DEFAULT_SCOPE: ScopeInput = {
  pillarId: 'ai-agents',
  moduleIds: ['llm-rag', 'admin-analytics'],
  tierId: 'growth',
  paceId: 'standard',
};

const DEFAULT_MODULES: Record<ServicePillarId, string[]> = {
  'ai-agents': ['llm-rag', 'admin-analytics'],
  'full-stack': ['auth-rbac', 'admin-analytics', 'design-system'],
  'cloud-realtime': ['realtime-collab', 'cicd-observability'],
  'growth-seo': ['seo-schema', 'reputation-ai'],
};

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [catalog, setCatalog] = useState<CatalogResponse | null>(null);
  const [scope, setScope] = useState<ScopeInput>(DEFAULT_SCOPE);
  const [estimate, setEstimate] = useState<EstimateResult | null>(null);
  const [estimating, setEstimating] = useState(false);
  const [blueprints, setBlueprints] = useState<BlueprintRecord[]>([]);
  const [loadingBlueprints, setLoadingBlueprints] = useState(false);
  const [bootstrapError, setBootstrapError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  const loadBlueprints = useCallback(async () => {
    setLoadingBlueprints(true);
    try {
      const records = await api.listBlueprints();
      setBlueprints(records);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingBlueprints(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const cat = await api.getCatalog();
        if (!active) return;
        setCatalog(cat);
      } catch (err) {
        if (!active) return;
        setBootstrapError(
          err instanceof Error
            ? err.message
            : 'Unable to reach the API server. Make sure the backend is running.',
        );
        return;
      }

      try {
        const records = await api.listBlueprints();
        if (active) setBlueprints(records);
      } catch (err) {
        console.warn('Could not load blueprints yet:', err);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!catalog) return;
    let active = true;
    setEstimating(true);
    const timer = window.setTimeout(async () => {
      try {
        const result = await api.calculateEstimate(scope);
        if (active) setEstimate(result);
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setEstimating(false);
      }
    }, 100);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [catalog, scope]);

  const handleSelectPillar = (pillarId: ServicePillarId) => {
    setScope((prev) => ({ ...prev, pillarId, moduleIds: DEFAULT_MODULES[pillarId] }));
  };

  const handleToggleModule = (moduleId: string) => {
    setScope((prev) => {
      const exists = prev.moduleIds.includes(moduleId);
      return {
        ...prev,
        moduleIds: exists
          ? prev.moduleIds.filter((id) => id !== moduleId)
          : [...prev.moduleIds, moduleId],
      };
    });
  };

  const handleSelectTier = (tierId: ComplexityTierId) => {
    setScope((prev) => ({ ...prev, tierId }));
  };

  const handleSelectPace = (paceId: DeliveryPaceId) => {
    setScope((prev) => ({ ...prev, paceId }));
  };

  const handlePickTrackAndGoToScope = (pillarId: ServicePillarId) => {
    handleSelectPillar(pillarId);
    navigate('/scope');
  };

  const renderScopeSection = () =>
    catalog && (
      <section className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B555B]">
                Interactive Feature Upgrade · Backed by MongoDB
              </p>
              <h1 className="mt-1.5 font-display text-[32px] font-bold tracking-[-0.025em] text-[#14191A] sm:text-[40px]">
                Project Blueprint &amp;{' '}
                <em className="font-serif italic font-semibold text-[#0B555B]">Scope Estimator</em>
              </h1>
              <p className="mt-1.5 max-w-2xl text-[15px] text-[#5C6669]">
                Configure your requirements below for a live USD/INR estimate, sprint roadmap, and
                matched Cynbit SaaS synergies—persisted directly to MongoDB Atlas.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-8">
          <ScopeBuilder
            catalog={catalog}
            scope={scope}
            currency={currency}
            onSelectPillar={handleSelectPillar}
            onToggleModule={handleToggleModule}
            onSelectTier={handleSelectTier}
            onSelectPace={handleSelectPace}
            onApplyPreset={setScope}
          />
          <div>
            <EstimatePanel
              estimate={estimate}
              loading={estimating}
              currency={currency}
              exchangeRate={catalog.exchangeRate}
              onProceedToBrief={() => setModalOpen(true)}
            />
          </div>
        </div>
      </section>
    );

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6F6] text-[#14191A]">
      <Navbar
        currency={currency}
        onChangeCurrency={setCurrency}
        blueprintCount={blueprints.length}
        onOpenNewsletter={() => setNewsletterOpen(true)}
      />

      <main className="flex-1">
        {bootstrapError ? (
          <div className="mx-auto max-w-xl px-4 py-20 text-center">
            <div className="rounded-[24px] border border-[#E6EBEB] bg-white p-8">
              <AlertTriangle className="mx-auto h-7 w-7 text-[#8F6309]" />
              <h1 className="mt-4 font-display text-[20px] font-bold text-[#14191A]">
                Backend API unreachable
              </h1>
              <p className="mt-2 text-[14px] text-[#5C6669]">{bootstrapError}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-5 rounded-full bg-[#0B555B] px-5 py-2.5 text-[13px] font-bold text-white hover:bg-[#073D42]"
              >
                Retry Connection
              </button>
            </div>
          </div>
        ) : !catalog ? (
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-[#5C6669]">
            <Loader2 className="h-6 w-6 animate-spin text-[#0B555B]" />
            <p className="font-mono text-[13px]">Loading Cynbit &amp; MongoDB...</p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageShell>
                    <CynbitShowcase
                      onPickTrackAndScroll={handlePickTrackAndGoToScope}
                      onJumpToBuilder={() => navigate('/scope')}
                    />
                  </PageShell>
                }
              />
              <Route path="/scope" element={<PageShell>{renderScopeSection()}</PageShell>} />
              <Route
                path="/triage"
                element={
                  <PageShell>
                    <TriageDashboard
                      blueprints={blueprints}
                      currency={currency}
                      exchangeRate={catalog.exchangeRate}
                      loading={loadingBlueprints}
                      onRefresh={loadBlueprints}
                      onUpdated={(updated) => {
                        setBlueprints((prev) =>
                          prev.map((bp) => (bp.id === updated.id ? updated : bp)),
                        );
                      }}
                      onDeleted={(id) => {
                        setBlueprints((prev) => prev.filter((bp) => bp.id !== id));
                      }}
                    />
                  </PageShell>
                }
              />
              <Route path="/story" element={<StoryPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/impact" element={<ImpactPage />} />
              <Route
                path="/expertise"
                element={<ExpertisePage onPickTrack={handlePickTrackAndGoToScope} />}
              />
              <Route path="/bitelevate" element={<BitElevatePage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        )}
      </main>

      {estimate && catalog && (
        <BriefModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          industries={catalog.industries}
          scope={scope}
          estimate={estimate}
          currency={currency}
          onSubmitted={(record) => {
            setBlueprints((prev) => [record, ...prev]);
          }}
          onOpenTriage={() => navigate('/triage')}
        />
      )}

      <NewsletterModal
        open={newsletterOpen}
        onClose={() => setNewsletterOpen(false)}
      />

      <Footer onOpenNewsletter={() => setNewsletterOpen(true)} />
    </div>
  );
}
