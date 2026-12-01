import { useEffect, useState } from 'react';

import PurchaseOrderTable from '../components/purchase-orders/PurchaseOrderTable';
import AddPurchaseOrder from '../components/purchase-orders/AddPurchaseOrder';
import PurchaseOrderDetails from '../components/purchase-orders/PurchaseOrderDetails';
import EditPurchaseOrder from '../components/purchase-orders/EditPurchaseOrder';

import { getSuppliers } from '../api/suppliers';
import { getProducts } from '../api/products';

import {
    getPurchaseOrders,
    getPurchaseOrder,
    createPurchaseOrder,
    updatePurchaseOrder,
    updatePurchaseOrderItems,
    receivePurchaseOrder
} from '../api/purchaseOrders';

import '../styles/PurchaseOrders.css';

function PurchaseOrders() {

    // Data from backend
    const [suppliers, setSuppliers] = useState([]);
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);

    // Page states
    const [showAddForm, setShowAddForm] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [editingOrder, setEditingOrder] = useState(null);

    // Search and filter
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    // Loading and error
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    // Get a readable error message
    function getErrorMessage(error) {

        const detail = error.response?.data?.detail;

        if (typeof detail === 'string') {
            return detail;
        }

        if (Array.isArray(detail)) {
            return detail.map(item => item.msg).join(', ');
        }

        return 'Something went wrong. Please try again.';
    }

    // Fetch suppliers and products
    async function loadReferenceData() {

        try {

            const [supplierData, productData] = await Promise.all([
                getSuppliers({ limit: 100, offset: 0 }),
                getProducts({ limit: 100, offset: 0 })
            ]);

            setSuppliers(
                Array.isArray(supplierData) ? supplierData : supplierData.items || []
            );

            setProducts(
                Array.isArray(productData) ? productData : productData.items || []
            );

        } catch (error) {

            console.error('Error loading suppliers/products:', error);
            setError(getErrorMessage(error));
        }
    }

    // Fetch purchase orders
    async function loadOrders() {

        try {

            setLoading(true);
            setError('');

            const params = {};

            // Request a particular status when selected
            if (statusFilter !== 'all') {
                params.status = statusFilter;
            }

            const data = await getPurchaseOrders(params);

            const orderList = Array.isArray(data)
                ? data
                : data.items || [];

            // Add supplier names if the API response only contains supplier_id
            const updatedOrders = orderList.map(order => {

                const supplier = suppliers.find(
                    s => s.supplier_id === order.supplier_id
                );

                return {
                    ...order,
                    supplier_name:
                        order.supplier_name ||
                        supplier?.supplier_name ||
                        `Supplier #${order.supplier_id}`
                };
            });

            setOrders(updatedOrders);

        } catch (error) {

            console.error('Error fetching purchase orders:', error);
            setError(getErrorMessage(error));

        } finally {
            setLoading(false);
        }
    }

    // Load suppliers and products when page opens
    useEffect(() => {
        loadReferenceData();
    }, []);

    // Load orders when status filter changes
    useEffect(() => {
        loadOrders();
    }, [statusFilter, suppliers]);

    // Search and filter orders
    const filteredOrders = orders.filter(order => {

        const searchText = search.toLowerCase();

        const matchesSearch =
            String(order.purchase_id).includes(searchText) ||
            (order.supplier_name || '').toLowerCase().includes(searchText);

        return matchesSearch;
    });

    // Open Add Purchase Order form
    function handleAdd() {

        setShowAddForm(true);
        setSelectedOrder(null);
        setEditingOrder(null);
        setError('');
    }

    // Create purchase order
    async function handleAddOrder(orderData) {

        try {

            setSaving(true);
            setError('');

            // Backend calculates unit prices and totals
            const payload = {
                supplier_id: Number(orderData.supplier_id),
                items: orderData.items.map(item => ({
                    sku: item.sku,
                    quantity: Number(item.quantity)
                }))
            };

            await createPurchaseOrder(payload);

            setShowAddForm(false);

            await loadOrders();

            alert('Draft purchase order created successfully');

        } catch (error) {

            console.error('Error creating purchase order:', error);
            setError(getErrorMessage(error));

        } finally {
            setSaving(false);
        }
    }

    // Open order details
    async function handleViewOrder(order) {

        try {

            setError('');

            const data = await getPurchaseOrder(order.purchase_id);

            const supplier = suppliers.find(
                s => s.supplier_id === data.supplier_id
            );

            setSelectedOrder({
                ...data,
                supplier_name:
                    data.supplier_name ||
                    supplier?.supplier_name ||
                    order.supplier_name
            });

            setEditingOrder(null);
            setShowAddForm(false);

        } catch (error) {

            console.error('Error fetching order details:', error);
            setError(getErrorMessage(error));
        }
    }

    // Open Edit Purchase Order form
    async function handleEditOrder(order) {

        if (order.status !== 'draft') {
            alert('Only draft orders can be edited');
            return;
        }

        try {

            setError('');

            const data = await getPurchaseOrder(order.purchase_id);

            const supplier = suppliers.find(
                s => s.supplier_id === data.supplier_id
            );

            setEditingOrder({
                ...data,
                supplier_name:
                    data.supplier_name ||
                    supplier?.supplier_name ||
                    order.supplier_name
            });

            setSelectedOrder(null);
            setShowAddForm(false);

        } catch (error) {

            console.error('Error fetching order for editing:', error);
            setError(getErrorMessage(error));
        }
    }

    // Update purchase order
    async function handleUpdateOrder(updatedOrder) {

        try {

            setSaving(true);
            setError('');

            const purchaseId = updatedOrder.purchase_id;

            // Update supplier only if it changed
            if (
                Number(updatedOrder.supplier_id) !==
                Number(editingOrder.supplier_id)
            ) {

                await updatePurchaseOrder(purchaseId, {
                    supplier_id: Number(updatedOrder.supplier_id)
                });
            }

            // Update order items
            const items = updatedOrder.items.map(item => {

                const payloadItem = {
                    sku: item.sku,
                    quantity: Number(item.quantity)
                };

                // Existing items retain their purchase_item_id
                if (item.purchase_item_id) {
                    payloadItem.purchase_item_id = item.purchase_item_id;
                }

                return payloadItem;
            });

            await updatePurchaseOrderItems(purchaseId, items);

            setEditingOrder(null);

            await loadOrders();

            alert('Purchase order updated successfully');

        } catch (error) {

            console.error('Error updating purchase order:', error);
            setError(getErrorMessage(error));

        } finally {
            setSaving(false);
        }
    }

    // Refresh selected order details after an action
    async function refreshSelectedOrder(purchaseId) {

        const data = await getPurchaseOrder(purchaseId);

        const supplier = suppliers.find(
            s => s.supplier_id === data.supplier_id
        );

        setSelectedOrder({
            ...data,
            supplier_name:
                data.supplier_name ||
                supplier?.supplier_name ||
                `Supplier #${data.supplier_id}`
        });

        await loadOrders();
    }

    // Place draft order
    async function handlePlaceOrder(purchaseId) {

        try {

            setError('');

            await updatePurchaseOrder(purchaseId, {
                status: 'order_placed'
            });

            await refreshSelectedOrder(purchaseId);

            alert('Purchase order placed successfully');

        } catch (error) {

            console.error('Error placing purchase order:', error);
            setError(getErrorMessage(error));
        }
    }

    // Cancel purchase order
    async function handleCancelOrder(purchaseId) {

        const confirmed = window.confirm(
            'Are you sure you want to cancel this purchase order?'
        );

        if (!confirmed) return;

        try {

            setError('');

            await updatePurchaseOrder(purchaseId, {
                status: 'cancelled'
            });

            await refreshSelectedOrder(purchaseId);

            alert('Purchase order cancelled successfully');

        } catch (error) {

            console.error('Error cancelling purchase order:', error);
            setError(getErrorMessage(error));
        }
    }

    // Receive goods
    async function handleReceiveOrder(purchaseId) {

        const confirmed = window.confirm(
            'Are you sure you have received these goods?'
        );

        if (!confirmed) return;

        try {

            setError('');

            await receivePurchaseOrder(purchaseId);

            await refreshSelectedOrder(purchaseId);

            alert('Goods received successfully. Stock has been updated.');

        } catch (error) {

            console.error('Error receiving purchase order:', error);
            setError(getErrorMessage(error));
        }
    }

    // Close details
    function handleCloseDetails() {
        setSelectedOrder(null);
    }

    return (
        <div className="purchase-orders-page">

            {/* Header */}
            <div className="purchase-header">

                <h2>Purchase Orders</h2>

                <button
                    className="add-purchase-button"
                    onClick={handleAdd}
                >
                    + Create Purchase Order
                </button>

            </div>

            {/* Search and Filter */}
            <div className="purchase-toolbar">

                <input
                    type="text"
                    placeholder="Search by purchase ID or supplier"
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

            {/* Error */}
            {error && (
                <p className="purchase-error">
                    {error}
                </p>
            )}

            {/* Loading */}
            {loading ? (

                <p>Loading purchase orders...</p>

            ) : (

                <PurchaseOrderTable
                    orders={filteredOrders}
                    onView={handleViewOrder}
                    onEdit={handleEditOrder}
                />

            )}

            {/* Add Purchase Order */}
            {showAddForm && (
                <AddPurchaseOrder
                    suppliers={suppliers}
                    products={products}
                    onAdd={handleAddOrder}
                    onCancel={() => setShowAddForm(false)}
                />
            )}

            {/* Edit Purchase Order */}
            {editingOrder && (
                <EditPurchaseOrder
                    order={editingOrder}
                    suppliers={suppliers}
                    products={products}
                    onUpdate={handleUpdateOrder}
                    onClose={() => setEditingOrder(null)}
                />
            )}

            {/* Purchase Order Details */}
            {selectedOrder && (
                <PurchaseOrderDetails
                    order={selectedOrder}
                    onPlace={handlePlaceOrder}
                    onCancelOrder={handleCancelOrder}
                    onReceive={handleReceiveOrder}
                    onClose={handleCloseDetails}
                />
            )}

        </div>
    );
}

export default PurchaseOrders;