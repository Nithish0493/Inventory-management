
import { useEffect, useState } from 'react';

import SupplierTable from '../components/suppliers/SupplierTable';
import AddSupplier from '../components/suppliers/AddSupplier';
import EditSupplier from '../components/suppliers/EditSupplier';

import {
    getSuppliers,
    createSupplier,
    updateSupplier
} from '../api/suppliers';

import '../styles/Suppliers.css';

function Suppliers() {

    const [suppliers, setSuppliers] = useState([]);

    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');

    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);

    const [selectedSupplier, setSelectedSupplier] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Fetch suppliers from backend
    const loadSuppliers = async () => {

        try {
            setError('');

            const params = {};

            if (search.trim()) {
                params.q = search.trim();
            }

            if (status) {
                params.status = status;
            }

            const data = await getSuppliers(params);

            setSuppliers(Array.isArray(data) ? data : []);

        } catch (error) {
            console.error('Error fetching suppliers:', error);

            setError(
                error.response?.data?.detail ||
                'Unable to load suppliers.'
            );

        } finally {
            setLoading(false);
        }
    };

    // Load suppliers when page opens or filters change
    useEffect(() => {

        const timer = setTimeout(() => {
            loadSuppliers();
        }, 300);

        return () => clearTimeout(timer);

    }, [search, status]);

    // Open Add Supplier form
    function handleAdd() {
        setShowAddForm(true);
        setShowEditForm(false);
        setSelectedSupplier(null);
        setError('');
    }

    // Create supplier
    const handleAddSupplier = async (supplierData) => {

        try {
            setError('');

            await createSupplier(supplierData);

            setShowAddForm(false);

            await loadSuppliers();

            alert('Supplier added successfully');

        } catch (error) {
            console.error('Error creating supplier:', error);

            const detail = error.response?.data?.detail;

            setError(
                Array.isArray(detail)
                    ? detail.map((item) => item.msg).join(', ')
                    : detail || 'Unable to create supplier.'
            );
        }
    };

    // Open Edit Supplier form
    function handleEdit(supplier) {

        setSelectedSupplier(supplier);
        setShowEditForm(true);
        setShowAddForm(false);
        setError('');
    }

    // Update supplier
    const handleUpdateSupplier = async (updatedData) => {

        try {
            setError('');

            await updateSupplier(
                selectedSupplier.supplier_id,
                updatedData
            );

            setShowEditForm(false);
            setSelectedSupplier(null);

            await loadSuppliers();

            alert('Supplier updated successfully');

        } catch (error) {
            console.error('Error updating supplier:', error);

            const detail = error.response?.data?.detail;

            setError(
                Array.isArray(detail)
                    ? detail.map((item) => item.msg).join(', ')
                    : detail || 'Unable to update supplier.'
            );
        }
    };

    // Close forms
    function handleCancel() {
        setShowAddForm(false);
        setShowEditForm(false);
        setSelectedSupplier(null);
    }

    return (
        <div className="suppliers-page">

            <div className="suppliers-header">

                <h2>Suppliers</h2>

                {!showAddForm && !showEditForm && (
                    <button
                        className="add-supplier-button"
                        onClick={handleAdd}
                    >
                        + Add Supplier
                    </button>
                )}

            </div>

            {/* Search and Status Filter */}
            {!showAddForm && !showEditForm && (
                <div className="suppliers-toolbar">

                    <input
                        type="text"
                        placeholder="Search by supplier name, contact person or phone"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="">All Statuses</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>

                </div>
            )}

            {/* Error Message */}
            {error && (
                <p className="supplier-error">
                    {error}
                </p>
            )}

            {/* Loading */}
            {loading ? (
                <p>Loading suppliers...</p>
            ) : (
                !showAddForm && !showEditForm && (
                    <SupplierTable
                        suppliers={suppliers}
                        onEdit={handleEdit}
                    />
                )
            )}

            {/* Add Supplier */}
            {showAddForm && (
                <AddSupplier
                    onAdd={handleAddSupplier}
                    onCancel={handleCancel}
                />
            )}

            {/* Edit Supplier */}
            {showEditForm && (
                <EditSupplier
                    supplier={selectedSupplier}
                    onUpdate={handleUpdateSupplier}
                    onCancel={handleCancel}
                />
            )}

        </div>
    );
}

export default Suppliers;
