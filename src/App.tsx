import { AlertTriangle, Loader2 } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BriefModal } from './components/BriefModal';
import { EstimatePanel } from './components/EstimatePanel';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar, type ActiveView } from './components/Navbar';
import { ScopeBuilder } from './components/ScopeBuilder';
import { TriageDashboard } from './components/TriageDashboard';
import { api } from './lib/api';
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

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('scoper');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [catalog, setCatalog] = useState<CatalogResponse | null>(null);
  const [scope, setScope] = useState<ScopeInput>(DEFAULT_SCOPE);
  const [estimate, setEstimate] = useState<EstimateResult | null>(null);
  const [estimating, setEstimating] = useState(false);
  const [blueprints, setBlueprints] = useState<BlueprintRecord[]>([]);
  const [loadingBlueprints, setLoadingBlueprints] = useState(false);
  const [bootstrapError, setBootstrapError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const builderRef = useRef<HTMLDivElement>(null);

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
        const [cat, records] = await Promise.all([api.getCatalog(), api.listBlueprints()]);
        if (!active) return;
        setCatalog(cat);
        setBlueprints(records);
      } catch (err) {
        if (!active) return;
        setBootstrapError(
          err instanceof Error
            ? err.message
            : 'Unable to reach the Blueprint API server. Make sure the backend is running.',
        );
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
    const defaultModules: Record<ServicePillarId, string[]> = {
      'ai-agents': ['llm-rag', 'admin-analytics'],
      'full-stack': ['auth-rbac', 'admin-analytics', 'design-system'],
      'cloud-realtime': ['realtime-collab', 'cicd-observability'],
      'growth-seo': ['seo-schema', 'reputation-ai'],
    };
    setScope((prev) => ({ ...prev, pillarId, moduleIds: defaultModules[pillarId] }));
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

  const scrollToBuilder = () => {
    setActiveView('scoper');
    window.setTimeout(() => {
      builderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        activeView={activeView}
        onChangeView={setActiveView}
        currency={currency}
        onChangeCurrency={setCurrency}
        blueprintCount={blueprints.length}
      />

      <main className="flex-1">
        {bootstrapError ? (
          <div className="mx-auto max-w-xl px-4 py-20 text-center">
            <div className="glass-panel rounded-2xl p-8">
              <AlertTriangle className="mx-auto h-8 w-8 text-amber-300" />
              <h1 className="mt-4 font-display text-xl font-bold text-white">
                Backend API Unreachable
              </h1>
              <p className="mt-2 text-sm text-slate-400">{bootstrapError}</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-5 rounded-xl bg-cyan-400 px-5 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
              >
                Retry Connection
              </button>
            </div>
          </div>
        ) : !catalog ? (
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-slate-400">
            <Loader2 className="h-7 w-7 animate-spin text-cyan-400" />
            <p className="text-sm">Loading Cynbit Blueprint Engine...</p>
          </div>
        ) : activeView === 'scoper' ? (
          <>
            <Hero
              onJumpToBuilder={scrollToBuilder}
              onOpenTriage={() => setActiveView('triage')}
            />
            <div
              ref={builderRef}
              className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7 xl:col-span-8">
                  <ScopeBuilder
                    catalog={catalog}
                    scope={scope}
                    currency={currency}
                    onSelectPillar={handleSelectPillar}
                    onToggleModule={handleToggleModule}
                    onSelectTier={handleSelectTier}
                    onSelectPace={handleSelectPace}
                  />
                </div>
                <div className="lg:col-span-5 xl:col-span-4">
                  <EstimatePanel
                    estimate={estimate}
                    loading={estimating}
                    currency={currency}
                    exchangeRate={catalog.exchangeRate}
                    onProceedToBrief={() => setModalOpen(true)}
                  />
                </div>
              </div>
            </div>

            {estimate && (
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
                onOpenTriage={() => setActiveView('triage')}
              />
            )}
          </>
        ) : (
          <TriageDashboard
            blueprints={blueprints}
            currency={currency}
            exchangeRate={catalog.exchangeRate}
            loading={loadingBlueprints}
            onRefresh={loadBlueprints}
            onUpdated={(updated) => {
              setBlueprints((prev) => prev.map((bp) => (bp.id === updated.id ? updated : bp)));
            }}
            onDeleted={(id) => {
              setBlueprints((prev) => prev.filter((bp) => bp.id !== id));
            }}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
