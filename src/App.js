import React, { useCallback, useEffect, useReducer } from 'react';
import './App.css';

import { fetchAndSaveRate, getLatestRate, getRateHistory } from './api';
// import StatCard from './components/StatCard';
import LatestRatePanel from './components/LatestRatePanel';
import HistoryPanel from './components/HistoryPanel';

// ─── State shape ──────────────────────────────────────────────────────────────
const initialState = {
  latest: null,
  latestLoading: true,
  latestError: null,
  fetching: false,      // "Fetch Fresh Rate" button in-flight
  fetchError: null,

  history: null,
  historyLoading: true,
  historyError: null,
  historyPage: 1,
};

function reducer(state, action) {
  switch (action.type) {
    // ── latest ──
    case 'LATEST_REQUEST':
      return { ...state, latestLoading: true, latestError: null };
    case 'LATEST_SUCCESS':
      return { ...state, latestLoading: false, latest: action.payload };
    case 'LATEST_ERROR':
      return { ...state, latestLoading: false, latestError: action.payload };

    // ── fetch fresh ──
    case 'FETCH_REQUEST':
      return { ...state, fetching: true, fetchError: null };
    case 'FETCH_SUCCESS':
      return { ...state, fetching: false, latest: action.payload };
    case 'FETCH_ERROR':
      return { ...state, fetching: false, fetchError: action.payload };

    // ── history ──
    case 'HISTORY_REQUEST':
      return { ...state, historyLoading: true, historyError: null };
    case 'HISTORY_SUCCESS':
      return { ...state, historyLoading: false, history: action.payload };
    case 'HISTORY_ERROR':
      return { ...state, historyLoading: false, historyError: action.payload };
    case 'HISTORY_PAGE':
      return { ...state, historyPage: action.payload };

    default:
      return state;
  }
}

// ─── App ──────────────────────────────────────────────────────────────────────
function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  // ── Load latest rate from DB ───────────────────────────────────────────────
  const loadLatest = useCallback(async () => {
    dispatch({ type: 'LATEST_REQUEST' });
    try {
      const data = await getLatestRate('TZS');
      dispatch({ type: 'LATEST_SUCCESS', payload: data });
    } catch (err) {
      // 404 → no records yet, not a real error worth surfacing as error state
      if (err.message?.includes('404') || err.message?.toLowerCase().includes('no exchange')) {
        dispatch({ type: 'LATEST_SUCCESS', payload: null });
      } else {
        dispatch({ type: 'LATEST_ERROR', payload: err.message });
      }
    }
  }, []);

  // ── Load history ───────────────────────────────────────────────────────────
  const loadHistory = useCallback(async (page = 1) => {
    dispatch({ type: 'HISTORY_REQUEST' });
    try {
      const data = await getRateHistory({ currency: 'TZS', page, limit: 10 });
      dispatch({ type: 'HISTORY_SUCCESS', payload: data });
    } catch (err) {
      dispatch({ type: 'HISTORY_ERROR', payload: err.message });
    }
  }, []);

  // ── Fetch fresh rate from external API ────────────────────────────────────
  const handleFetchFresh = useCallback(async () => {
    dispatch({ type: 'FETCH_REQUEST' });
    try {
      const saved = await fetchAndSaveRate('USD', 'TZS');
      dispatch({ type: 'FETCH_SUCCESS', payload: saved });
      // Refresh history to include the new record
      loadHistory(1);
      dispatch({ type: 'HISTORY_PAGE', payload: 1 });
    } catch (err) {
      dispatch({ type: 'FETCH_ERROR', payload: err.message });
    }
  }, [loadHistory]);

  // ── Page change ───────────────────────────────────────────────────────────
  const handlePageChange = useCallback(
    (page) => {
      dispatch({ type: 'HISTORY_PAGE', payload: page });
      loadHistory(page);
    },
    [loadHistory],
  );

  // ── Mount: load latest + history ──────────────────────────────────────────
  useEffect(() => {
    loadLatest();
    loadHistory(1);
  }, [loadLatest, loadHistory]);

  const { latest } = state;

  return (
    <div className="app">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header className="header">
        {/* <div className="header__brand">
          <div className="header__icon">💱</div>
          <div>
            <div className="header__title">Exchange Rate Dashboard</div>
            <div className="header__subtitle">USD → TZS · Powered by exchangerate-api</div>
          </div>
        </div> */}

        {/* <div className="header__right">
          <div className="live-badge">
            <span className="live-badge__dot" />
            LIVE
          </div>
        </div> */}
      </header>

      {/* ── Main ───────────────────────────────────────────────────────────── */}
      <main className="main">

        {/* ── Stat cards ─────────────────────────────────────────────────── */}
        {/* {(latest || !state.latestLoading) && (
          <>
            <p className="section-title">Overview</p>
            <div className="stat-grid">
              <StatCard
                variant="base"
                icon="📈"
                label="Market Rate"
                value={latest?.baseRate}
                currency={latest?.currency ?? 'TZS'}
                updatedAt={latest?.updatedAt}
              />
              <StatCard
                variant="buying"
                icon="🟢"
                label="Buying Price"
                value={latest?.buyingPrice}
                currency={latest?.currency ?? 'TZS'}
                updatedAt={latest?.updatedAt}
              />
              <StatCard
                variant="selling"
                icon="🟡"
                label="Selling Price"
                value={latest?.sellingPrice}
                currency={latest?.currency ?? 'TZS'}
                updatedAt={latest?.updatedAt}
              />
            </div>
          </>
        )} */}

        {/* ── Latest rate detail ─────────────────────────────────────────── */}
        <p className="section-title">Current Rate</p>
        <LatestRatePanel
          rate={state.latest}
          loading={state.latestLoading}
          error={state.latestError ?? state.fetchError}
          fetching={state.fetching}
          onFetch={handleFetchFresh}
          onRefresh={loadLatest}
        />

        {/* ── History ────────────────────────────────────────────────────── */}
        <p className="section-title">History</p>
        <HistoryPanel
          history={state.history}
          loading={state.historyLoading}
          error={state.historyError}
          page={state.historyPage}
          onPageChange={handlePageChange}
          onRetry={() => loadHistory(state.historyPage)}
        />
      </main>

      {/* ── Footer ─────────────────────────────────────────────────────────── */}
      <footer className="footer">
        Exchange Rate Dashboard ·{' '}
        <a href="http://localhost:3000/api/docs" target="_blank" rel="noreferrer">
          API Docs (Swagger)
        </a>{' '}
        · Data from{' '}
        <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">
          exchangerate-api.com
        </a>
      </footer>
    </div>
  );
}

export default App;
