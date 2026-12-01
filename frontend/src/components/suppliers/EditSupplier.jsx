import { useEffect, useState } from 'react';

function EditSupplier({ supplier, onUpdate, onCancel }) {

    const [form, setForm] = useState({
        supplier_name: '',
        contact_person: '',
        address: '',
        phone: '',
        email: '',
        status: 'active'
    });

    // Load selected supplier details into the form
    useEffect(() => {

        if (supplier) {

            setForm({
                supplier_name: supplier.supplier_name,
                contact_person: supplier.contact_person,
                address: supplier.address,
                phone: supplier.phone,
                email: supplier.email,
                status: supplier.status
            });
        }

    }, [supplier]);

    function handleChange(e) {

        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    }

    function handleSubmit(e) {

        e.preventDefault();

        onUpdate({
            supplier_name: form.supplier_name.trim(),
            contact_person: form.contact_person.trim(),
            address: form.address.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
            status: form.status
        });
    }

    if (!supplier) {
        return null;
    }

    return (
        <div className="supplier-form-container">

            <h3>Edit Supplier - ID: {supplier.supplier_id}</h3>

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

                    <div className="form-group">
                        <label>Status</label>

                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                        >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                </div>

                <div className="form-buttons">

                    <button
                        type="submit"
                        className="save-button"
                    >
                        Update Supplier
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

export default EditSupplier;