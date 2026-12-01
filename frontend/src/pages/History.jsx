import { useState, useEffect } from 'react';

import HistoryTable from '../components/history/HistoryTable';
import {
    getStockHistory,
    getPriceHistory,
    getCustomerHistory,
    getUserHistory
} from '../api/history';

import '../styles/History.css';

function History({ type = 'stock' }) {

    const [search, setSearch] = useState('');
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const pageDetails = {
        stock: {
            title: 'Stock History',
            description: 'View changes made to product stock quantities.',
            fetchData: getStockHistory
        },
        price: {
            title: 'Price History',
            description: 'View changes made to product cost and sale prices.',
            fetchData: getPriceHistory
        },
        customer: {
            title: 'Customer History',
            description: 'View customer creation and update records.',
            fetchData: getCustomerHistory
        },
        user: {
            title: 'User History',
            description: 'View user creation, update and password change records.',
            fetchData: getUserHistory
        }
    };

    const details = pageDetails[type] || pageDetails.stock;

    useEffect(() => {

        async function loadHistory() {

            try {
                setLoading(true);
                setError('');

                const data = await details.fetchData();

                // Supports either a direct array or an { items: [] } response
                const historyRecords = Array.isArray(data)
                    ? data
                    : data.items || [];

                setRecords(historyRecords);

            } catch (err) {
                console.error('Failed to load history:', err);

                setError(
                    err.response?.data?.detail ||
                    'Unable to load history records.'
                );

                setRecords([]);

            } finally {
                setLoading(false);
            }
        }

        loadHistory();

    }, [type]);

    const filteredRecords = records.filter((record) =>
        Object.values(record).some((value) =>
            String(value ?? '')
                .toLowerCase()
                .includes(search.toLowerCase())
        )
    );

    return (
        <div className="history-page">

            <h2>{details.title}</h2>

            <p>{details.description}</p>

            <div className="history-actions">

                <input
                    type="text"
                    placeholder="Search history..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {loading && <p>Loading history...</p>}

            {error && <p className="error-message">{error}</p>}

            {!loading && !error && (
                <HistoryTable
                    type={type}
                    records={filteredRecords}
                />
            )}

        </div>
    );
}

export default History;