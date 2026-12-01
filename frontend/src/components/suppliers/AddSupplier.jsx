import { useState } from 'react';

function AddSupplier({ onAdd, onCancel }) {

    const [form, setForm] = useState({
        supplier_name: '',
        contact_person: '',
        address: '',
        phone: '',
        email: ''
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
            supplier_name: form.supplier_name.trim(),
            contact_person: form.contact_person.trim(),
            address: form.address.trim(),
            phone: form.phone.trim(),
            email: form.email.trim()
        });
    }

    return (
        <div className="supplier-form-container">

            <h3>Add New Supplier</h3>

            <form onSubmit={handleSubmit}>

                <div className="supplier-form-grid">

                    <div className="form-group">
                        <label>Supplier Name</label>

                        <input
                            type="text"
                            name="supplier_name"
                            value={form.supplier_name}
                            onChange={handleChange}
                            maxLength={255}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Contact Person</label>

                        <input
                            type="text"
                            name="contact_person"
                            value={form.contact_person}
                            onChange={handleChange}
                            maxLength={150}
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

                    <div className="form-group supplier-full-width">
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
                        Save Supplier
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

export default AddSupplier;