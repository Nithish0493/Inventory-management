
import { useState } from 'react';

function EditSaleOrder({
    order,
    customers,
    products,
    onUpdate,
    onClose
}) {

    const [customerId, setCustomerId] = useState(order.customer_id);

    const [items, setItems] = useState(
        order.items.map(item => ({ ...item }))
    );

    const [newSku, setNewSku] = useState('');
    const [newQuantity, setNewQuantity] = useState(1);


    const existingSkus = items.map(item => item.sku);


    const handleAddItem = () => {

        if (!newSku) {
            alert('Please select a product');
            return;
        }

        if (existingSkus.includes(newSku)) {
            alert('This product is already in the order');
            return;
        }

        const product = products.find(
            p => p.sku === newSku
        );

        if (!product || product.status !== 'active') {
            alert('Only active products can be added');
            return;
        }

        const quantity = Number(newQuantity);

        if (!Number.isInteger(quantity) || quantity < 1) {
            alert('Quantity must be at least 1');
            return;
        }

        const newItem = {
            sku: product.sku,
            product_name: product.product_name,
            quantity,
            unit_price: product.sale_price,
            total_price: product.sale_price * quantity
        };

        setItems([...items, newItem]);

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

        if (items.length === 0) {
            alert('Sales order must contain at least one item');
            return;
        }

        const selectedCustomer = customers.find(
            customer => customer.customer_id === customerId
        );

        if (!selectedCustomer) {
            alert('Please select a valid customer');
            return;
        }

        onUpdate({
            ...order,
            customer_id: customerId,
            customer_name: selectedCustomer.customer_name,
            items
        });
    };


    const grandTotal = items.reduce(
        (total, item) => total + item.total_price,
        0
    );


    return (
        <div className="sale-form-overlay">

            <div className="sale-form-container">

                <h2>Edit Sales Order #{order.sale_id}</h2>

                <form onSubmit={handleSubmit}>

                    {/* Customer */}
                    <div className="sale-form-group">

                        <label>Customer</label>

                        <select
                            value={customerId}
                            onChange={(e) => setCustomerId(e.target.value)}
                            required
                        >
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


                    {/* Existing items */}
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

                                    <tr key={item.sale_item_id || item.sku}>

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
                                            No items added
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>


                    {/* Add new item */}
                    <h3>Add New Product</h3>

                    <div className="add-sale-item">

                        <select
                            value={newSku}
                            onChange={(e) => setNewSku(e.target.value)}
                        >
                            <option value="">Select Product</option>

                            {products
                                .filter(product =>
                                    product.status === 'active' &&
                                    !existingSkus.includes(product.sku)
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


                    <h3 className="sale-total">
                        Total: ₹{grandTotal.toFixed(2)}
                    </h3>


                    <div className="sale-form-buttons">

                        <button type="submit">
                            Update Order
                        </button>

                        <button
                            type="button"
                            className="cancel-sale-form"
                            onClick={onClose}
                        >
                            Close
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditSaleOrder;
