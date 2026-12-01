
import { useState } from 'react';

function EditPurchaseOrder({
    order,
    suppliers,
    products,
    onUpdate,
    onClose
}) {
    const [supplierId, setSupplierId] = useState(order.supplier_id);

    const [items, setItems] = useState(
        order.items.map(item => ({
            ...item
        }))
    );

    const [newSku, setNewSku] = useState('');
    const [newQuantity, setNewQuantity] = useState(1);

    if (!order) {
        return null;
    }

    // Only active suppliers can be selected
    const activeSuppliers = suppliers.filter(
        supplier => supplier.status === 'active'
    );

    // Products already added to this order
    const existingSkus = items.map(item => item.sku);

    // Add a new product to the order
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
            product => product.sku === newSku
        );

        if (!product) {
            alert('Product not found');
            return;
        }

        if (product.status !== 'active') {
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
            quantity: quantity,
            unit_price: product.cost_price,
            total_price: product.cost_price * quantity
        };

        setItems([...items, newItem]);

        setNewSku('');
        setNewQuantity(1);
    };

    // Update quantity of an existing item
    const handleQuantityChange = (index, value) => {
        const quantity = Number(value);

        if (!Number.isInteger(quantity) || quantity < 1) {
            return;
        }

        const updatedItems = [...items];

        updatedItems[index] = {
            ...updatedItems[index],
            quantity: quantity,
            total_price:
                updatedItems[index].unit_price * quantity
        };

        setItems(updatedItems);
    };

    // Remove an item
    const handleRemoveItem = (index) => {
        const updatedItems = items.filter(
            (_, itemIndex) => itemIndex !== index
        );

        setItems(updatedItems);
    };

    // Save changes
    const handleSubmit = (event) => {
        event.preventDefault();

        if (items.length === 0) {
            alert('Purchase order must contain at least one item');
            return;
        }

        const selectedSupplier = suppliers.find(
            supplier => supplier.supplier_id === Number(supplierId)
        );

        if (!selectedSupplier || selectedSupplier.status !== 'active') {
            alert('Please select an active supplier');
            return;
        }

        onUpdate({
            ...order,
            supplier_id: Number(supplierId),
            supplier_name: selectedSupplier.supplier_name,
            items: items
        });
    };

    const grandTotal = items.reduce(
        (total, item) => total + item.total_price,
        0
    );

    return (
        <div className="purchase-form-overlay">
            <div className="purchase-form-container">

                <h2>Edit Purchase Order #{order.purchase_id}</h2>

                <form onSubmit={handleSubmit}>

                    {/* Supplier */}
                    <div className="form-group">
                        <label>Supplier</label>

                        <select
                            value={supplierId}
                            onChange={(e) =>
                                setSupplierId(Number(e.target.value))
                            }
                            required
                        >
                            {activeSuppliers.map(supplier => (
                                <option
                                    key={supplier.supplier_id}
                                    value={supplier.supplier_id}
                                >
                                    {supplier.supplier_name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Existing order items */}
                    <h3>Order Items</h3>

                    <div className="purchase-table-container">
                        <table className="purchase-table">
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
                                    <tr key={item.purchase_item_id || item.sku}>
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
                                                className="remove-item-button"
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
                    <h3>Add New Item</h3>

                    <div className="add-purchase-item">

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
                            onChange={(e) =>
                                setNewQuantity(e.target.value)
                            }
                            placeholder="Quantity"
                        />

                        <button
                            type="button"
                            onClick={handleAddItem}
                        >
                            Add Item
                        </button>

                    </div>

                    <h3 className="purchase-total">
                        Total: ₹{grandTotal.toFixed(2)}
                    </h3>

                    {/* Form actions */}
                    <div className="purchase-form-buttons">

                        <button type="submit">
                            Update Order
                        </button>

                        <button
                            type="button"
                            onClick={onClose}
                            className="cancel-form-button"
                        >
                            Close
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}

export default EditPurchaseOrder;
