const BASE_URL = 'http://localhost:3000/api/v1';

/**
 * Trigger a fresh fetch from the external exchange-rate API
 * and persist the result. Returns the saved ExchangeRate record.
 */
export async function fetchAndSaveRate(baseCurrency = 'USD', targetCurrency = 'TZS') {
    const params = new URLSearchParams({ baseCurrency, targetCurrency });
    const res = await fetch(`${BASE_URL}/exchange-rate/fetch?${params}`, {
        method: 'POST',
    });
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message ?? `HTTP ${res.status}`);
    }
    return res.json();
}

/**
 * Get the latest saved exchange rate record (optional currency filter).
 */
export async function getLatestRate(currency = 'TZS') {
    const params = new URLSearchParams({ currency });
    const res = await fetch(`${BASE_URL}/exchange-rate/latest?${params}`);
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message ?? `HTTP ${res.status}`);
    }
    return res.json();
}

/**
 * Get paginated exchange rate history.
 */
export async function getRateHistory({ currency = 'TZS', page = 1, limit = 10 } = {}) {
    const params = new URLSearchParams({
        currency,
        page: String(page),
        limit: String(limit),
    });
    const res = await fetch(`${BASE_URL}/exchange-rate/history?${params}`);
    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message ?? `HTTP ${res.status}`);
    }
    return res.json(); // { data, total, page, limit }
}
