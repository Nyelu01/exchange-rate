import React from 'react';
import Spinner from './Spinner';
import ErrorBanner from './ErrorBanner';

const PAGE_SIZE = 10;

/**
 * HistoryPanel — paginated table of all historical exchange rate records.
 *
 * Props:
 *   history    — { data: ExchangeRate[], total, page, limit } | null
 *   loading    — boolean
 *   error      — string | null
 *   page       — current page number (1-indexed)
 *   onPageChange — (newPage: number) => void
 *   onRetry    — callback for error retry
 */
function HistoryPanel({ history, loading, error, page, onPageChange, onRetry }) {
    const totalPages = history ? Math.ceil(history.total / PAGE_SIZE) : 0;
    const start = history ? (page - 1) * PAGE_SIZE + 1 : 0;
    const end = history ? Math.min(page * PAGE_SIZE, history.total) : 0;

    return (
        <div className="history-panel">
            <div className="history-panel__header">
                <div>
                    <div className="history-panel__title">Rate History</div>
                    {history && (
                        <div className="history-panel__count">
                            {history.total} record{history.total !== 1 ? 's' : ''} total
                        </div>
                    )}
                </div>
            </div>

            {error && (
                <div style={{ padding: '16px 24px' }}>
                    <ErrorBanner message={error} onRetry={onRetry} />
                </div>
            )}

            {loading ? (
                <Spinner message="Loading history…" />
            ) : !history || history.data.length === 0 ? (
                <div className="state-box">
                    <div className="state-box__icon">📂</div>
                    <div className="state-box__title">No history yet</div>
                    <div className="state-box__desc">
                        Fetched rates will appear here. Use the <strong>⚡ Fetch Fresh Rate</strong>{' '}
                        button above to get started.
                    </div>
                </div>
            ) : (
                <>
                    <div className="rate-table-wrap">
                        <table className="rate-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Pair</th>
                                    {/* <th>Market Rate</th> */}
                                    <th>Buying</th>
                                    <th>Selling</th>
                                    {/* <th>Spread</th> */}
                                    <th>Timestamp</th>
                                </tr>
                            </thead>
                            <tbody>
                                {history.data.map((rec, idx) => (
                                    <tr key={rec.uuid ?? rec.id}>
                                        <td style={{ color: 'var(--text-3)', fontSize: '0.75rem' }}>
                                            {(page - 1) * PAGE_SIZE + idx + 1}
                                        </td>
                                        <td>
                                            <span className="badge badge--currency">
                                                USD → {rec.currency}
                                            </span>
                                        </td>
                                        {/* <td>
                                            <span className="num num--base">
                                                {Number(rec.baseRate).toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 4,
                                                })}
                                            </span>
                                        </td> */}
                                        <td>
                                            <span className="num num--buy">
                                                {Number(rec.buyingPrice).toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 4,
                                                })}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="num num--sell">
                                                {Number(rec.sellingPrice).toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 4,
                                                })}
                                            </span>
                                        </td>
                                        {/* <td>
                                            <span className="num" style={{ color: 'var(--text-2)' }}>
                                                {(
                                                    Number(rec.sellingPrice) - Number(rec.buyingPrice)
                                                ).toLocaleString('en-US', {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 4,
                                                })}
                                            </span>
                                        </td> */}
                                        <td style={{ color: 'var(--text-3)', fontSize: '0.75rem' }}>
                                            {new Date(rec.updatedAt).toLocaleString('en-US', {
                                                dateStyle: 'short',
                                                timeStyle: 'short',
                                            })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {totalPages > 1 && (
                        <div className="pagination">
                            <span className="pagination__info">
                                Showing <strong>{start}–{end}</strong> of{' '}
                                <strong>{history.total}</strong> records
                            </span>

                            <div className="pagination__controls">
                                <button
                                    id="btn-page-prev"
                                    className="btn btn--ghost btn--sm"
                                    onClick={() => onPageChange(page - 1)}
                                    disabled={page <= 1}
                                >
                                    ← Prev
                                </button>

                                {Array.from({ length: totalPages }, (_, i) => i + 1)
                                    .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                                    .reduce((acc, p, i, arr) => {
                                        if (i > 0 && arr[i - 1] !== p - 1) {
                                            acc.push('…');
                                        }
                                        acc.push(p);
                                        return acc;
                                    }, [])
                                    .map((item, i) =>
                                        item === '…' ? (
                                            <span key={`ellipsis-${i}`} style={{ color: 'var(--text-3)', padding: '0 4px' }}>…</span>
                                        ) : (
                                            <button
                                                key={item}
                                                id={`btn-page-${item}`}
                                                className={`btn btn--ghost btn--sm page-num ${item === page ? 'page-num--active' : ''}`}
                                                onClick={() => onPageChange(item)}
                                                disabled={item === page}
                                            >
                                                {item}
                                            </button>
                                        )
                                    )}

                                <button
                                    id="btn-page-next"
                                    className="btn btn--ghost btn--sm"
                                    onClick={() => onPageChange(page + 1)}
                                    disabled={page >= totalPages}
                                >
                                    Next →
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

export default HistoryPanel;
