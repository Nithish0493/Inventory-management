
import { useState, useEffect } from 'react';
import '../styles/Dashboard.css';

import api from '../api/axios';

import Products from './Products';
import Categories from './Categories';
import Suppliers from './Suppliers';
import Customers from './Customers';
import PurchaseOrders from './PurchaseOrders';
import SaleOrders from './SaleOrders';
import Users from './Users';
import History from './History';

function Dashboard({ onLogout }) {

    const [selectedPage, setSelectedPage] = useState('Dashboard');
    const [historyExpanded, setHistoryExpanded] = useState(false);

    const [totalProducts, setTotalProducts] = useState(0);
    const [totalPurchases, setTotalPurchases] = useState(0);
    const [totalSales, setTotalSales] = useState(0);
    const [lowStockProducts, setLowStockProducts] = useState([]);

    const [loading, setLoading] = useState(false);
    const [dashboardError, setDashboardError] = useState('');

    // Handle both direct array responses and paginated responses
    function getRecords(data) {
        if (Array.isArray(data)) {
            return data;
        }

        return data?.items || [];
    }

    // Use backend total count when available
    function getTotal(data, records) {
        if (Array.isArray(data)) {
            return records.length;
        }

        return data?.total ?? data?.total_count ?? data?.count ?? records.length;
    }

    // Fetch dashboard data
    async function loadDashboard() {

        try {
            setLoading(true);
            setDashboardError('');

            const [productsResponse, purchasesResponse, salesResponse] =
                await Promise.all([
                    api.get('/products', {
                        params: { limit: 100, offset: 0 }
                    }),

                    api.get('/purchase-orders', {
                        params: { limit: 100, offset: 0 }
                    }),

                    api.get('/sale-orders', {
                        params: { limit: 100, offset: 0 }
                    })
                ]);

            const products = getRecords(productsResponse.data);
            const purchases = getRecords(purchasesResponse.data);
            const sales = getRecords(salesResponse.data);

            setTotalProducts(
                getTotal(productsResponse.data, products)
            );

            setTotalPurchases(
                getTotal(purchasesResponse.data, purchases)
            );

            setTotalSales(
                getTotal(salesResponse.data, sales)
            );

            // Find products at or below their reorder level
            const lowStock = products.filter((product) => {
                return (
                    product.status === 'active' &&
                    Number(product.stock_quantity) <=
                    Number(product.reorder_level)
                );
            });

            setLowStockProducts(lowStock);

        } catch (err) {
            console.error('Failed to load dashboard:', err);

            setDashboardError(
                err.response?.data?.detail ||
                'Unable to load dashboard data.'
            );

        } finally {
            setLoading(false);
        }
    }

    // Reload dashboard whenever the user returns to Dashboard
    useEffect(() => {
        if (selectedPage === 'Dashboard') {
            loadDashboard();
        }
    }, [selectedPage]);

    return (
        <div className="dashboard-container">

            {/* Sidebar */}
            <div className="sidebar">

                <h2>Inventory</h2>

                <button onClick={() => setSelectedPage('Dashboard')}>
                    Dashboard
                </button>

                <button onClick={() => setSelectedPage('Products')}>
                    Products
                </button>

                <button onClick={() => setSelectedPage('Categories')}>
                    Categories
                </button>

                <button onClick={() => setSelectedPage('Suppliers')}>
                    Suppliers
                </button>

                <button onClick={() => setSelectedPage('Customers')}>
                    Customers
                </button>

                <button onClick={() => setSelectedPage('Purchase Orders')}>
                    Purchase Orders
                </button>

                <button onClick={() => setSelectedPage('Sales Orders')}>
                    Sales Orders
                </button>

                {/* History Menu */}
                <button
                    onClick={() => setHistoryExpanded(!historyExpanded)}
                    className="history-menu-button"
                >
                    History
                    <span>
                        {historyExpanded ? ' ▼' : ' ▶'}
                    </span>
                </button>

                {/* History Submenu */}
                {historyExpanded && (
                    <div className="history-submenu">

                        <button onClick={() => setSelectedPage('Stock History')}>
                            Stock History
                        </button>

                        <button onClick={() => setSelectedPage('Price History')}>
                            Price History
                        </button>

                        <button onClick={() => setSelectedPage('Customer History')}>
                            Customer History
                        </button>

                        <button onClick={() => setSelectedPage('User History')}>
                            User History
                        </button>

                    </div>
                )}

                <button onClick={() => setSelectedPage('Users')}>
                    Users
                </button>

            </div>

            {/* Main Content */}
            <div className="main-content">

                {/* Navbar */}
                <div className="navbar">

                    <h2>{selectedPage}</h2>

                    <div className="navbar-right">
                        <p>Hello, Admin</p>

                        <button
                            className="logout-button"
                            onClick={onLogout}
                        >
                            Logout
                        </button>
                    </div>

                </div>

                {/* Dashboard Content */}
                {selectedPage === 'Dashboard' ? (

                    <div className="content">

                        <h1>Welcome to Inventory Management</h1>
                        <p>Manage your inventory from here.</p>

                        {dashboardError && (
                            <p className="error-message">
                                {dashboardError}
                            </p>
                        )}

                        {loading ? (
                            <p>Loading dashboard data...</p>
                        ) : (
                            <>
                                {/* Summary Cards */}
                                <div className="summary-container">

                                    <div className="summary-card">
                                        <h3>Total Products</h3>
                                        <h2>{totalProducts}</h2>
                                    </div>

                                    <div className="summary-card">
                                        <h3>Total Purchases</h3>
                                        <h2>{totalPurchases}</h2>
                                    </div>

                                    <div className="summary-card">
                                        <h3>Total Sales</h3>
                                        <h2>{totalSales}</h2>
                                    </div>

                                    <div className="summary-card">
                                        <h3>Low Stock Items</h3>
                                        <h2>{lowStockProducts.length}</h2>
                                    </div>

                                </div>

                                {/* Low Stock Products */}
                                <div className="stock-section">

                                    <h2>Low Stock Products</h2>

                                    <table>
                                        <thead>
                                            <tr>
                                                <th>SKU</th>
                                                <th>Product Name</th>
                                                <th>Available Stock</th>
                                                <th>Reorder Level</th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            {lowStockProducts.length === 0 ? (
                                                <tr>
                                                    <td colSpan="4">
                                                        No low stock products found
                                                    </td>
                                                </tr>
                                            ) : (
                                                lowStockProducts.map((product) => (
                                                    <tr key={product.sku}>
                                                        <td>{product.sku}</td>
                                                        <td>{product.product_name}</td>
                                                        <td>{product.stock_quantity}</td>
                                                        <td>{product.reorder_level}</td>
                                                    </tr>
                                                ))
                                            )}

                                        </tbody>
                                    </table>

                                </div>
                            </>
                        )}

                    </div>

                ) : selectedPage === 'Products' ? (

                    <Products />

                ) : selectedPage === 'Categories' ? (

                    <Categories />

                ) : selectedPage === 'Suppliers' ? (

                    <Suppliers />

                ) : selectedPage === 'Customers' ? (

                    <Customers />

                ) : selectedPage === 'Purchase Orders' ? (

                    <PurchaseOrders />

                ) : selectedPage === 'Sales Orders' ? (

                    <SaleOrders />

                ) : selectedPage === 'Users' ? (

                    <Users />

                ) : selectedPage === 'Stock History' ? (

                    <History type="stock" />

                ) : selectedPage === 'Price History' ? (

                    <History type="price" />

                ) : selectedPage === 'Customer History' ? (

                    <History type="customer" />

                ) : selectedPage === 'User History' ? (

                    <History type="user" />

                ) : null}

            </div>

        </div>
    );
}

export default Dashboard;
