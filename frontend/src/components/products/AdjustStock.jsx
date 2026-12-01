
import { useState } from 'react';

function AdjustStock({ product, onUpdate, onCancel }) {

    const [form, setForm] = useState({
        quantity_change: '',
        remarks: ''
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

        const quantityChange = Number(form.quantity_change);

        if (!Number.isInteger(quantityChange) || quantityChange === 0) {
            alert('Enter a non-zero whole number');
            return;
        }

        if (!form.remarks.trim()) {
            alert('Remarks are required');
            return;
        }

        onUpdate({
            quantity_change: quantityChange,
            remarks: form.remarks.trim()
        });
    }

    if (!product) {
        return null;
    }

    return (
        <div className="product-form-container">

            <h3>Adjust Stock - {product.product_name}</h3>

            <p>Current Stock: {product.stock_quantity}</p>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Quantity Change</label>

                    <input
                        type="number"
                        name="quantity_change"
                        step="1"
                        value={form.quantity_change}
                        onChange={handleChange}
                        placeholder="Example: 10 or -5"
                        required
                    />

                    <small>
                        Use a positive number to increase stock and a
                        negative number to decrease stock.
                    </small>
                </div>

                <div className="form-group">
                    <label>Remarks</label>

                    <textarea
                        name="remarks"
                        value={form.remarks}
                        onChange={handleChange}
                        placeholder="Enter reason for stock adjustment"
                        maxLength="1000"
                        required
                    />
                </div>

                <div className="form-buttons">

                    <button type="submit" className="save-button">
                        Update Stock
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

export default AdjustStock;
