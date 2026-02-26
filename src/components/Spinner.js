import React from 'react';

/**
 * Spinner — centred loading indicator shown while data is fetching.
 * Props:
 *   message — optional label below the spinner
 */
function Spinner({ message = 'Loading…' }) {
    return (
        <div className="state-box">
            <div className="spinner-ring" role="status" aria-label="Loading" />
            <p className="state-box__desc">{message}</p>
        </div>
    );
}

export default Spinner;
