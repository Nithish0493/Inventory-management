
import { useState } from 'react';

function AddPurchaseOrder({ suppliers, products, onAdd, onCancel }) {

    const [supplierId, setSupplierId] = useState('');

    const [items, setItems] = useState([
        { sku: '', quantity: 1 }
    ]);

    function handleItemChange(index, field, value) {

        const updatedItems = [...items];

        updatedItems[index] = {
            ...updatedItems[index],
            [field]: value
        };

        setItems(updatedItems);
    }

    function addItemRow() {
        setItems([
            ...items,
            { sku: '', quantity: 1 }
        ]);
    }

    function removeItemRow(index) {

        if (items.length === 1) {
            return;
        }

        setItems(items.filter((_, i) => i !== index));
    }

    function handleSubmit(e) {

        e.preventDefault();

        onAdd({
            supplier_id: Number(supplierId),
            items: items.map((item) => ({
                sku: item.sku,
                quantity: Number(item.quantity)
            }))
        });
    }

    function getProduct(sku) {
        return products.find((product) => product.sku === sku);
    }

    function getItemTotal(item) {

        const product = getProduct(item.sku);

        if (!product) return 0;

        return product.cost_price * Number(item.quantity);
    }

    const grandTotal = items.reduce(
        (total, item) => total + getItemTotal(item),
        0
    );

    return (
        <div className="purchase-form-container">

            <h3>Create Purchase Order</h3>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Supplier</label>

                    <select
                        value={supplierId}
                        onChange={(e) => setSupplierId(e.target.value)}
                        required
                    >
                        <option value="">Select Supplier</option>

                        {suppliers
                            .filter((supplier) => supplier.status === 'active')
                            .map((supplier) => (
                                <option
                                    key={supplier.supplier_id}
                                    value={supplier.supplier_id}
                                >
                                    {supplier.supplier_name}
                                </option>
                            ))}
                    </select>
                </div>

                <h4>Products</h4>

                {items.map((item, index) => {

                    const product = getProduct(item.sku);

                    return (
                        <div className="purchase-item-row" key={index}>

                            <div className="form-group">
                                <label>Product</label>

                                <select
                                    value={item.sku}
                                    onChange={(e) =>
                                        handleItemChange(index, 'sku', e.target.value)
                                    }
                                    required
                                >
                                    <option value="">Select Product</option>

                                    {products
                                        .filter((p) => p.status === 'active')
                                        .map((p) => (
                                            <option key={p.sku} value={p.sku}>
                                                {p.sku} - {p.product_name}
                                            </option>
                                        ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Quantity</label>

                                <input
                                    type="number"
                                    min="1"
                                    value={item.quantity}
                                    onChange={(e) =>
                                        handleItemChange(index, 'quantity', e.target.value)
                                    }
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Unit Cost</label>

                                <input
                                    type="text"
                                    value={product ? product.cost_price : ''}
                                    readOnly
                                />
                            </div>

                            <div className="form-group">
                                <label>Total</label>

                                <input
                                    type="text"
                                    value={getItemTotal(item).toFixed(2)}
                                    readOnly
                                />
                            </div>

                            <button
                                type="button"
                                className="remove-item-button"
                                onClick={() => removeItemRow(index)}
                            >
                                Remove
                            </button>

                        </div>
                    );
                })}

                <button
                    type="button"
                    className="add-item-button"
                    onClick={addItemRow}
                >
                    + Add Product
                </button>

                <div className="purchase-grand-total">
                    Estimated Total: ₹{grandTotal.toFixed(2)}
                </div>

                <div className="form-buttons">

                    <button type="submit" className="save-button">
                        Create Draft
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

export default AddPurchaseOrder;
