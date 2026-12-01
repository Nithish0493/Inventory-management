
import { useState } from 'react';

function AddCustomer({ onAdd, onCancel }) {

    const [form, setForm] = useState({
        customer_name: '',
        phone: '',
        email: '',
        address: ''
    });

    function handleChange(e) {

        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    }

    function handleSubmit(e) {

        e.preventDefault();

        onAdd({
            customer_name: form.customer_name.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
            address: form.address.trim()
        });
    }

    return (
        <div className="customer-form-container">

            <h3>Add New Customer</h3>

            <form onSubmit={handleSubmit}>

                <div className="customer-form-grid">

                    <div className="form-group">
                        <label>Customer Name</label>

                        <input
                            type="text"
                            name="customer_name"
                            value={form.customer_name}
                            onChange={handleChange}
                            maxLength={255}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Phone Number</label>

                        <input
                            type="tel"
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            maxLength={10}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Email</label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            maxLength={255}
                            required
                        />
                    </div>

                    <div className="form-group customer-full-width">
                        <label>Address</label>

                        <textarea
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            rows="3"
                            required
                        />
                    </div>

                </div>

                <div className="form-buttons">

                    <button
                        type="submit"
                        className="save-button"
                    >
                        Save Customer
                    </button>

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                </div>

            </form>

        </div>
    );
}

export default AddCustomer;
