import { useEffect, useState } from 'react';

import CustomerTable from '../components/customers/CustomerTable';
import AddCustomer from '../components/customers/AddCustomer';
import EditCustomer from '../components/customers/EditCustomer';

import {
    getCustomers,
    createCustomer,
    updateCustomer
} from '../api/customers';

import '../styles/Customers.css';

function Customers() {

    // Customers fetched from backend
    const [customers, setCustomers] = useState([]);

    // Search state
    const [search, setSearch] = useState('');

    // Form visibility
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);

    // Selected customer
    const [selectedCustomer, setSelectedCustomer] = useState(null);

    // Loading and error states
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Fetch customers from backend
    async function loadCustomers() {

        try {
            setLoading(true);
            setError('');

            const data = await getCustomers({
                q: search.trim()
            });

            setCustomers(data);

        } catch (error) {

            console.error('Error fetching customers:', error);

            setError(
                error.response?.data?.detail ||
                'Unable to load customers'
            );

        } finally {
            setLoading(false);
        }
    }

    // Fetch customers when page loads or search changes
    useEffect(() => {

        const timer = setTimeout(() => {
            loadCustomers();
        }, 300);

        return () => clearTimeout(timer);

    }, [search]);

    // Open Add Customer form
    function handleAdd() {

        setShowAddForm(true);
        setShowEditForm(false);
        setSelectedCustomer(null);
        setError('');
    }

    // Add customer to database
    async function handleAddCustomer(customerData) {

        try {

            setError('');

            await createCustomer(customerData);

            setShowAddForm(false);

            await loadCustomers();

            alert('Customer added successfully');

        } catch (error) {

            console.error('Error adding customer:', error);

            setError(
                error.response?.data?.detail ||
                'Unable to add customer'
            );
        }
    }

    // Open Edit Customer form
    function handleEdit(customer) {

        setSelectedCustomer(customer);
        setShowEditForm(true);
        setShowAddForm(false);
        setError('');
    }

    // Update customer in database
    async function handleUpdateCustomer(updatedData) {

        try {

            setError('');

            await updateCustomer(
                selectedCustomer.customer_id,
                updatedData
            );

            setShowEditForm(false);
            setSelectedCustomer(null);

            await loadCustomers();

            alert('Customer updated successfully');

        } catch (error) {

            console.error('Error updating customer:', error);

            setError(
                error.response?.data?.detail ||
                'Unable to update customer'
            );
        }
    }

    // Close forms
    function handleCancel() {

        setShowAddForm(false);
        setShowEditForm(false);
        setSelectedCustomer(null);
    }

    return (
        <div className="customers-page">

            {/* Page heading */}
            <div className="customers-header">

                <h2>Customers</h2>

                <button
                    className="add-customer-button"
                    onClick={handleAdd}
                >
                    + Add Customer
                </button>

            </div>

            {/* Search */}
            <div className="customers-toolbar">

                <input
                    type="text"
                    placeholder="Search by customer name, phone or email"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {/* Error message */}
            {error && (
                <p className="customer-error">
                    {error}
                </p>
            )}

            {/* Customer table */}
            {loading ? (

                <p>Loading customers...</p>

            ) : (

                <CustomerTable
                    customers={customers}
                    onEdit={handleEdit}
                />

            )}

            {/* Add Customer form */}
            {showAddForm && (
                <AddCustomer
                    onAdd={handleAddCustomer}
                    onCancel={handleCancel}
                />
            )}

            {/* Edit Customer form */}
            {showEditForm && (
                <EditCustomer
                    customer={selectedCustomer}
                    onUpdate={handleUpdateCustomer}
                    onCancel={handleCancel}
                />
            )}

        </div>
    );
}

export default Customers;