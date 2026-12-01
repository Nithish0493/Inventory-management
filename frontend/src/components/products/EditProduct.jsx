
import { useEffect, useState } from 'react';

function EditProduct({ product, categories, onUpdate, onCancel }) {

    const [form, setForm] = useState({
        product_name: '',
        product_description: '',
        category_id: '',
        cost_price: '',
        sale_price: '',
        reorder_level: 0,
        status: 'active'
    });

    useEffect(() => {
        if (product) {
            setForm({
                product_name: product.product_name || '',
                product_description: product.product_description || '',
                category_id: String(product.category_id),
                cost_price: product.cost_price,
                sale_price: product.sale_price,
                reorder_level: product.reorder_level,
                status: product.status
            });
        }
    }, [product]);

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
            product_name: form.product_name.trim(),
            product_description: form.product_description.trim() || null,
            category_id: Number(form.category_id),
            cost_price: Number(form.cost_price),
            sale_price: Number(form.sale_price),
            reorder_level: Number(form.reorder_level),
            status: form.status
        });
    }

    if (!product) {
        return null;
    }

    return (
        <div className="product-form-container">

            <h3>Edit Product - {product.sku}</h3>

            <form onSubmit={handleSubmit}>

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

                <div className="form-buttons">

                    <button type="submit" className="save-button">
                        Update Product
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

export default EditProduct;
