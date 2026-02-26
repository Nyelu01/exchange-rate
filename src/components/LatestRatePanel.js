import React from 'react';
import Spinner from './Spinner';
import ErrorBanner from './ErrorBanner';

/**
 * LatestRatePanel — shows the most recent rate record in a structured card
 * with a refresh button.
 *
 * Props:
 *   rate       — ExchangeRate record | null
 *   loading    — boolean
 *   error      — string | null
 *   fetching   — boolean (refresh in progress)
 *   onFetch    — callback to trigger a new fetch from the external API
 *   onRefresh  — callback to reload the latest record from DB
 */
function LatestRatePanel({ rate, loading, error, fetching, onFetch, onRefresh }) {
    const updatedStr = rate?.updatedAt
        ? new Date(rate.updatedAt).toLocaleString('en-US', {
            dateStyle: 'medium',
            timeStyle: 'short',
        })
        : null;

    return (
        <div className="rate-panel">
            <div className="rate-panel__header">
                <div className="rate-panel__title-group">
                    <div className="rate-panel__title">Current Exchange Rate</div>
                    {updatedStr && (
                        <div className="rate-panel__updated">
                            Last updated: <strong>{updatedStr}</strong>
                        </div>
                    )}
                </div>

                <div className="rate-panel__actions">
                    <button
                        id="btn-refresh-db"
                        className="btn btn--ghost btn--sm"
                        onClick={onRefresh}
                        disabled={loading || fetching}
                        title="Reload latest record from database"
                    >
                        Reload
                    </button>

                    <button
                        id="btn-fetch-rate"
                        className="btn btn--primary"
                        onClick={onFetch}
                        disabled={fetching || loading}
                        title="Fetch a fresh rate from exchangerate-api.com and save to DB"
                    >
                        {fetching ? (
                            <>
                                <span className="btn__spinner" />
                                Fetching…
                            </>
                        ) : (
                            <>⚡ Fetch Fresh Rate</>
                        )}
                    </button>
                </div>
            </div>

            {error && <div style={{ padding: '16px 24px' }}><ErrorBanner message={error} onRetry={onRefresh} /></div>}

            {loading ? (
                <Spinner message="Loading latest rate from database…" />
            ) : !rate ? (
                <div className="state-box">
                    <div className="state-box__icon">📭</div>
                    <div className="state-box__title">No records yet</div>
                    <div className="state-box__desc">
                        Click <strong>⚡ Fetch Fresh Rate</strong> to pull the current
                        USD → TZS rate from the external API and save it to the database.
                    </div>
                </div>
            ) : (
                <div className="rate-table-wrap">
                    <table className="rate-table">
                        <thead>
                            <tr>
                                <th>Currency Pair</th>
                                {/* <th>Market Rate</th> */}
                                <th>Buying Price</th>
                                <th>Selling Price</th>
                                {/* <th>Spread</th> */}
                                {/* <th>Record ID</th> */}
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <span className="badge badge--currency">
                                        USD → {rate.currency}
                                    </span>
                                </td>
                                {/* <td>
                                    <span className="num num--base">
                                        {Number(rate.baseRate).toLocaleString('en-US', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 4,
                                        })}
                                    </span>
                                </td> */}
                                <td>
                                    <span className="num num--buy">
                                        {Number(rate.buyingPrice).toLocaleString('en-US', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 4,
                                        })}
                                    </span>
                                </td>
                                <td>
                                    <span className="num num--sell">
                                        {Number(rate.sellingPrice).toLocaleString('en-US', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 4,
                                        })}
                                    </span>
                                </td>
                                {/* <td>
                                    <span className="num" style={{ color: 'var(--text-2)' }}>
                                        {(
                                            Number(rate.sellingPrice) - Number(rate.buyingPrice)
                                        ).toLocaleString('en-US', {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 4,
                                        })}
                                    </span>
                                </td> */}
                                {/* <td style={{ color: 'var(--text-3)', fontSize: '0.75rem' }}>
                                    #{rate.id}
                                </td> */}
                                <td style={{ color: 'var(--text-3)', fontSize: '0.75rem' }}>
                                    {new Date(rate.updatedAt).toLocaleString('en-US', {
                                        dateStyle: 'short',
                                        timeStyle: 'short',
                                    })}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default LatestRatePanel;
