import { useEffect, useState } from 'react';

import SaleOrderTable from '../components/sale-orders/SaleOrderTable';
import AddSaleOrder from '../components/sale-orders/AddSaleOrder';
import EditSaleOrder from '../components/sale-orders/EditSaleOrder';
import SaleOrderDetails from '../components/sale-orders/SaleOrderDetails';

import { getCustomers } from '../api/customers';
import { getProducts } from '../api/products';

import {
    getSaleOrders,
    getSaleOrder,
    createSaleOrder,
    updateSaleOrder,
    updateSaleOrderItems,
    completeSaleOrder
} from '../api/saleOrders';

import '../styles/SaleOrders.css';

function SaleOrders() {

    // Backend data
    const [customers, setCustomers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    // Page states
    const [showAddForm, setShowAddForm] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [editingOrder, setEditingOrder] = useState(null);

    // Search and filter
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    // Loading and error states
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    function getErrorMessage(err) {
        const detail = err.response?.data?.detail;

        if (typeof detail === 'string') {
            return detail;
        }

        if (Array.isArray(detail)) {
            return detail.map(item => item.msg).join(', ');
        }

        return 'Something went wrong. Please try again.';
    }

    function getArray(data) {
        if (Array.isArray(data)) return data;
        if (Array.isArray(data?.items)) return data.items;
        return [];
    }

    // Load customers and products
    async function loadReferenceData() {

        try {
            const [customerData, productData] = await Promise.all([
                getCustomers(),
                getProducts({ limit: 100, offset: 0 })
            ]);

            setCustomers(getArray(customerData));
            setProducts(getArray(productData));

        } catch (err) {
            setError(getErrorMessage(err));
        }
    }

    // Load sales orders
    async function loadOrders() {

        try {
            setLoading(true);
            setError('');

            const params = {};

            if (statusFilter !== 'all') {
                params.status = statusFilter;
            }

            const data = await getSaleOrders(params);

            const customerMap = new Map(
                customers.map(customer => [
                    customer.customer_id,
                    customer.customer_name
                ])
            );

            const orderList = getArray(data).map(order => ({
                ...order,
                customer_name:
                    order.customer_name ||
                    customerMap.get(order.customer_id) ||
                    'Unknown Customer'
            }));

            setOrders(orderList);

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }

    // Load reference data once
    useEffect(() => {
        loadReferenceData();
    }, []);

    // Load orders when status filter or customers change
    useEffect(() => {
        loadOrders();
    }, [statusFilter, customers]);

    // Refresh one order's details
    async function refreshOrder(saleId) {

        const data = await getSaleOrder(saleId);

        const customer = customers.find(
            item => item.customer_id === data.customer_id
        );

        const order = {
            ...data,
            customer_name:
                data.customer_name ||
                customer?.customer_name ||
                'Unknown Customer'
        };

        setSelectedOrder(order);

        return order;
    }

    // Create sales order
    async function handleAddOrder(orderData) {

        try {
            setSaving(true);
            setError('');

            const payload = {
                customer_id: orderData.customer_id,
                items: orderData.items.map(item => ({
                    sku: item.sku,
                    quantity: Number(item.quantity)
                }))
            };

            await createSaleOrder(payload);

            setShowAddForm(false);

            await loadOrders();

            alert('Draft sales order created successfully');

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    }

    // View sales order
    async function handleViewOrder(order) {

        try {
            setError('');

            setEditingOrder(null);
            setShowAddForm(false);

            const data = await getSaleOrder(order.sale_id);

            const customer = customers.find(
                item => item.customer_id === data.customer_id
            );

            setSelectedOrder({
                ...data,
                customer_name:
                    data.customer_name ||
                    customer?.customer_name ||
                    order.customer_name
            });

        } catch (err) {
            setError(getErrorMessage(err));
        }
    }

    // Open edit form
    async function handleEditOrder(order) {

        if (order.status !== 'draft') {
            alert('Only draft sales orders can be edited');
            return;
        }

        try {
            setError('');

            setSelectedOrder(null);
            setShowAddForm(false);

            const data = await getSaleOrder(order.sale_id);

            const customer = customers.find(
                item => item.customer_id === data.customer_id
            );

            setEditingOrder({
                ...data,
                customer_name:
                    data.customer_name ||
                    customer?.customer_name ||
                    order.customer_name
            });

        } catch (err) {
            setError(getErrorMessage(err));
        }
    }

    // Update draft sales order
    async function handleUpdateOrder(updatedOrder) {

        try {
            setSaving(true);
            setError('');

            const originalOrder = editingOrder;

            // Update customer only if it has changed
            if (
                updatedOrder.customer_id !== originalOrder.customer_id
            ) {
                await updateSaleOrder(updatedOrder.sale_id, {
                    customer_id: updatedOrder.customer_id
                });
            }

            // Update order items
            const items = updatedOrder.items.map(item => {
                const updatedItem = {
                    sku: item.sku,
                    quantity: Number(item.quantity)
                };

                if (item.sale_item_id) {
                    updatedItem.sale_item_id = item.sale_item_id;
                }

                return updatedItem;
            });

            await updateSaleOrderItems(updatedOrder.sale_id, items);

            setEditingOrder(null);

            await loadOrders();

            alert('Sales order updated successfully');

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    }

    // Place draft sales order
    async function handlePlaceOrder(saleId) {

        try {
            setSaving(true);
            setError('');

            await updateSaleOrder(saleId, {
                status: 'order_placed'
            });

            await refreshOrder(saleId);
            await loadOrders();

            alert('Sales order placed successfully');

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    }

    // Cancel sales order
    async function handleCancelOrder(saleId) {

        const confirmed = window.confirm(
            'Are you sure you want to cancel this sales order?'
        );

        if (!confirmed) return;

        try {
            setSaving(true);
            setError('');

            await updateSaleOrder(saleId, {
                status: 'cancelled'
            });

            setSelectedOrder(null);

            await loadOrders();

            alert('Sales order cancelled successfully');

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    }

    // Complete sale
    async function handleCompleteSale(saleId) {

        const confirmed = window.confirm(
            'Are you sure you want to complete this sale? Stock will be reduced.'
        );

        if (!confirmed) return;

        try {
            setSaving(true);
            setError('');

            await completeSaleOrder(saleId);

            await refreshOrder(saleId);
            await loadOrders();

            alert('Sale completed successfully');

        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    }

    // Close details
    function handleCloseDetails() {
        setSelectedOrder(null);
    }

    // Search sales orders
    const filteredOrders = orders.filter(order => {

        const customerName = (
            order.customer_name || ''
        ).toLowerCase();

        const searchValue = search.toLowerCase();

        return (
            customerName.includes(searchValue) ||
            String(order.sale_id).includes(searchValue)
        );
    });

    return (
        <div className="sale-orders-page">

            {/* Header */}
            <div className="sale-header">

                <h2>Sales Orders</h2>

                <button
                    className="add-sale-button"
                    onClick={() => {
                        setShowAddForm(true);
                        setSelectedOrder(null);
                        setEditingOrder(null);
                        setError('');
                    }}
                >
                    + Create Sales Order
                </button>

            </div>

            {/* Error message */}
            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}

            {/* Search and Filter */}
            <div className="sale-toolbar">

                <input
                    type="text"
                    placeholder="Search by sales ID or customer"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="draft">Draft</option>
                    <option value="order_placed">Order Placed</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                </select>

            </div>

            {/* Sales Orders Table */}
            {loading ? (
                <p>Loading sales orders...</p>
            ) : (
                <SaleOrderTable
                    orders={filteredOrders}
                    onView={handleViewOrder}
                    onEdit={handleEditOrder}
                />
            )}

            {/* Create Sales Order */}
            {showAddForm && (
                <AddSaleOrder
                    customers={customers}
                    products={products}
                    onAdd={handleAddOrder}
                    onCancel={() => setShowAddForm(false)}
                />
            )}

            {/* Edit Sales Order */}
            {editingOrder && (
                <EditSaleOrder
                    order={editingOrder}
                    customers={customers}
                    products={products}
                    onUpdate={handleUpdateOrder}
                    onClose={() => setEditingOrder(null)}
                />
            )}

            {/* View Sales Order */}
            {selectedOrder && (
                <SaleOrderDetails
                    order={selectedOrder}
                    onPlace={handlePlaceOrder}
                    onCancelOrder={handleCancelOrder}
                    onComplete={handleCompleteSale}
                    onClose={handleCloseDetails}
                />
            )}

            {saving && (
                <p>Saving changes...</p>
            )}

        </div>
    );
}

export default SaleOrders;