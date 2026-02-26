import React from 'react';

/**
 * StatCard — displays a single key metric (base rate, buying, or selling price).
 *
 * Props:
 *   variant    — 'base' | 'buying' | 'selling'
 *   icon       — emoji icon string
 *   label      — card heading text
 *   value      — numeric rate value (or null while loading)
 *   currency   — e.g. "TZS"
 *   updatedAt  — ISO date string
 */
function StatCard({ variant, icon, label, value, currency, updatedAt }) {
    const formatted =
        value != null
            ? Number(value).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            })
            : '—';

    const timeStr = updatedAt
        ? new Date(updatedAt).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        })
        : '—';

    return (
        <div className={`stat-card stat-card--${variant}`}>
            <div className="stat-card__header">
                <span className="stat-card__label">{label}</span>
                <div className="stat-card__icon">{icon}</div>
            </div>

            <div className="currency-chip">
                <span>USD</span>
                <span style={{ opacity: 0.5 }}>→</span>
                <span>{currency ?? 'TZS'}</span>
            </div>

            <div className="stat-card__value">{formatted}</div>

            <div className="stat-card__meta">
                Updated at <span>{timeStr}</span>
            </div>
        </div>
    );
}

export default StatCard;
