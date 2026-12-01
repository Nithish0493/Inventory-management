
import { useState } from 'react';

function AddProduct({ categories, onAdd, onCancel }) {

    const [form, setForm] = useState({
        sku: '',
        product_name: '',
        product_description: '',
        category_id: '',
        cost_price: '',
        sale_price: '',
        reorder_level: 0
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
            ...form,
            sku: form.sku.trim(),
            product_name: form.product_name.trim(),
            category_id: Number(form.category_id),
            cost_price: Number(form.cost_price),
            sale_price: Number(form.sale_price),
            reorder_level: Number(form.reorder_level)
        });
    }

    return (
        <div className="product-form-container">

            <h3>Add New Product</h3>

            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>SKU</label>
                    <input
                        type="text"
                        name="sku"
                        value={form.sku}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Product Name</label>
                    <input
                        type="text"
                        name="product_name"
                        value={form.product_name}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Product Description</label>
                    <textarea
                        name="product_description"
                        value={form.product_description}
                        onChange={handleChange}
                    />
                </div>

                <div className="form-group">
                    <label>Category</label>
                    <select
                        name="category_id"
                        value={form.category_id}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Category</option>

                        {categories.map((category) => (
                            <option
                                key={category.category_id}
                                value={category.category_id}
                            >
                                {category.category_name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Cost Price</label>
                    <input
                        type="number"
                        name="cost_price"
                        min="0"
                        step="0.01"
                        value={form.cost_price}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Sale Price</label>
                    <input
                        type="number"
                        name="sale_price"
                        min="0"
                        step="0.01"
                        value={form.sale_price}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Reorder Level</label>
                    <input
                        type="number"
                        name="reorder_level"
                        min="0"
                        step="1"
                        value={form.reorder_level}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-buttons">

                    <button type="submit" className="save-button">
                        Save Product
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

export default AddProduct;
