import { useCallback, useEffect, useState } from 'react';
import { clip, type FinancialView } from './lib';
import { useCompanyStory } from './hooks/useCompanyStory';
import { Header } from './components/layout/Header';
import { ErrorBoundary } from './components/layout/ErrorBoundary';
import { Summary } from './components/summary/Summary';
import { FinancialsChart } from './components/chart/FinancialsChart';
import { DataSourceDrawer } from './components/loader/DataSourceDrawer';

export default function App() {
  const { story, error, source, loadText, resetToSample } = useCompanyStory();
  const [view, setView] = useState<FinancialView>('corrected');
  const [loaderOpen, setLoaderOpen] = useState(false);

  // New data always starts in the corrected view.
  useEffect(() => setView('corrected'), [story]);

  useEffect(() => {
    if (story) document.title = `${clip(story.company, 60)} · A company's story · FileSure`;
  }, [story]);

  const closeLoader = useCallback(() => setLoaderOpen(false), []);

  if (!story) {
    return (
      <main className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-xl font-semibold">{error?.title ?? 'Something went wrong'}</h1>
        <p className="mt-2 text-slate-600">{error?.message}</p>
      </main>
    );
  }

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:shadow"
      >
        Skip to content
      </a>
      <Header story={story} source={source} onOpenLoader={() => setLoaderOpen(true)} />

      <main id="main" className="mx-auto max-w-[1120px] space-y-10 px-4 py-8 sm:space-y-12 sm:px-6 sm:py-10 lg:px-8">
        <ErrorBoundary name="the summary" resetKey={story}>
          <Summary story={story} />
        </ErrorBoundary>
        <ErrorBoundary name="the chart" resetKey={story}>
          <FinancialsChart story={story} view={view} onViewChange={setView} />
        </ErrorBoundary>
      </main>

      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-[1120px] px-4 py-8 text-xs leading-relaxed text-slate-500 sm:px-6 lg:px-8">
          {source.kind === 'sample' && <p>Sample data: this company and every figure are made up.</p>}
          <p>
            Built from company filings. "Not found" means not in our records, not that it wasn't filed. For information only,
            not legal or financial advice. Verify on the MCA portal before relying on any filing.
          </p>
        </div>
      </footer>

      <DataSourceDrawer open={loaderOpen} onClose={closeLoader} onLoad={loadText} onReset={resetToSample} />
    </>
  );
}
