
import { useState } from 'react';

function AddSaleOrder({ customers, products, onAdd, onCancel }) {

    const [customerId, setCustomerId] = useState('');
    const [items, setItems] = useState([]);

    const [newSku, setNewSku] = useState('');
    const [newQuantity, setNewQuantity] = useState(1);

    const handleAddItem = () => {

        if (!newSku) {
            alert('Please select a product');
            return;
        }

        if (items.some(item => item.sku === newSku)) {
            alert('This product is already added');
            return;
        }

        const product = products.find(
            p => p.sku === newSku
        );

        if (!product || product.status !== 'active') {
            alert('Please select an active product');
            return;
        }

        const quantity = Number(newQuantity);

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert('Quantity must be at least 1');
            return;
        }

        setItems([
            ...items,
            {
                sku: product.sku,
                product_name: product.product_name,
                quantity,
                unit_price: product.sale_price,
                total_price: product.sale_price * quantity
            }
        ]);

        setNewSku('');
        setNewQuantity(1);
    };


    const handleQuantityChange = (index, value) => {

        const quantity = Number(value);

        if (!Number.isInteger(quantity) || quantity < 1) {
            return;
        }

        const updatedItems = [...items];

        updatedItems[index] = {
            ...updatedItems[index],
            quantity,
            total_price:
                updatedItems[index].unit_price * quantity
        };

        setItems(updatedItems);
    };


    const handleRemoveItem = (index) => {

        setItems(items.filter((_, i) => i !== index));
    };


    const handleSubmit = (event) => {

        event.preventDefault();

        if (!customerId) {
            alert('Please select a customer');
            return;
        }

        if (items.length === 0) {
            alert('Please add at least one product');
            return;
        }

        // Backend accepts customer UUID, SKU and quantity
        const orderData = {
            customer_id: customerId,
            items: items.map(item => ({
                sku: item.sku,
                quantity: item.quantity
            }))
        };

        onAdd(orderData);
    };


    const grandTotal = items.reduce(
        (total, item) => total + item.total_price,
        0
    );


    return (
        <div className="sale-form-overlay">

            <div className="sale-form-container">

                <h2>Create Sales Order</h2>

                <form onSubmit={handleSubmit}>

                    {/* Customer */}
                    <div className="sale-form-group">

                        <label>Customer</label>

                        <select
                            value={customerId}
                            onChange={(e) => setCustomerId(e.target.value)}
                            required
                        >
                            <option value="">Select Customer</option>

                            {customers.map(customer => (
                                <option
                                    key={customer.customer_id}
                                    value={customer.customer_id}
                                >
                                    {customer.customer_name}
                                </option>
                            ))}

                        </select>

                    </div>


                    {/* Add Product */}
                    <h3>Add Products</h3>

                    <div className="add-sale-item">

                        <select
                            value={newSku}
                            onChange={(e) => setNewSku(e.target.value)}
                        >
                            <option value="">Select Product</option>

                            {products
                                .filter(product =>
                                    product.status === 'active' &&
                                    !items.some(item => item.sku === product.sku)
                                )
                                .map(product => (
                                    <option
                                        key={product.sku}
                                        value={product.sku}
                                    >
                                        {product.sku} - {product.product_name}
                                    </option>
                                ))}

                        </select>

                        <input
                            type="number"
                            min="1"
                            value={newQuantity}
                            onChange={(e) => setNewQuantity(e.target.value)}
                            placeholder="Quantity"
                        />

                        <button
                            type="button"
                            onClick={handleAddItem}
                        >
                            Add Item
                        </button>

                    </div>


                    {/* Items Table */}
                    <h3>Order Items</h3>

                    <div className="sale-table-container">

                        <table className="sale-table">

                            <thead>
                                <tr>
                                    <th>SKU</th>
                                    <th>Product</th>
                                    <th>Quantity</th>
                                    <th>Unit Price</th>
                                    <th>Total</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {items.map((item, index) => (

                                    <tr key={item.sku}>

                                        <td>{item.sku}</td>

                                        <td>{item.product_name}</td>

                                        <td>
                                            <input
                                                type="number"
                                                min="1"
                                                value={item.quantity}
                                                onChange={(e) =>
                                                    handleQuantityChange(
                                                        index,
                                                        e.target.value
                                                    )
                                                }
                                            />
                                        </td>

                                        <td>
                                            ₹{Number(item.unit_price).toFixed(2)}
                                        </td>

                                        <td>
                                            ₹{Number(item.total_price).toFixed(2)}
                                        </td>

                                        <td>
                                            <button
                                                type="button"
                                                className="remove-sale-item"
                                                onClick={() =>
                                                    handleRemoveItem(index)
                                                }
                                            >
                                                Remove
                                            </button>
                                        </td>

                                    </tr>

                                ))}

                                {items.length === 0 && (
                                    <tr>
                                        <td colSpan="6">
                                            No products added
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>


                    <h3 className="sale-total">
                        Total: ₹{grandTotal.toFixed(2)}
                    </h3>


                    {/* Actions */}
                    <div className="sale-form-buttons">

                        <button type="submit">
                            Create Draft Order
                        </button>

                        <button
                            type="button"
                            className="cancel-sale-form"
                            onClick={onCancel}
                        >
                            Close
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default AddSaleOrder;
