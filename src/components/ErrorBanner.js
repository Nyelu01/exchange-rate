import React from 'react';

/**
 * ErrorBanner — displays an API or network error inline.
 * Props:
 *   message — error text to display
 *   onRetry — optional retry callback
 */
function ErrorBanner({ message, onRetry }) {
    return (
        <div className="error-box" role="alert">
            <span className="error-box__icon">⚠️</span>
            <span className="error-box__msg">{message}</span>
            {onRetry && (
                <button className="btn btn--ghost btn--sm" onClick={onRetry}>
                    Retry
                </button>
            )}
        </div>
    );
}

export default ErrorBanner;
