
import { useEffect, useState } from 'react';

import ProductTable from '../components/products/ProductTable';
import AddProduct from '../components/products/AddProduct';
import EditProduct from '../components/products/EditProduct';
import AdjustStock from '../components/products/AdjustStock';

import {
    getProducts,
    getCategories,
    createProduct,
    updateProduct,
    adjustStock
} from '../api/products';

import '../styles/Products.css';

function Products() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [search, setSearch] = useState('');

    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [showStockForm, setShowStockForm] = useState(false);

    const [selectedProduct, setSelectedProduct] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Convert backend errors into readable messages.
    function getErrorMessage(error) {
        const detail = error.response?.data?.detail;

        if (Array.isArray(detail)) {
            return detail.map((item) => item.msg).join(', ');
        }

        return detail || 'Something went wrong. Please try again.';
    }

    // Load products and categories from backend.
    async function loadData() {
        setLoading(true);
        setError('');

        try {
            const [productData, categoryData] = await Promise.all([
                getProducts(),
                getCategories()
            ]);

            setCategories(categoryData);

            // Find category name using category_id.
            const categoryMap = new Map(
                categoryData.map((category) => [
                    category.category_id,
                    category.category_name
                ])
            );

            const formattedProducts = productData.map((product) => ({
                ...product,
                category_name: categoryMap.get(product.category_id) || 'Unknown'
            }));

            setProducts(formattedProducts);

        } catch (error) {
            setError(getErrorMessage(error));
        } finally {
            setLoading(false);
        }
    }

    // Load data when Products page opens.
    useEffect(() => {
        loadData();
    }, []);

    // Search products by SKU or product name.
    const filteredProducts = products.filter((product) =>
        product.sku.toLowerCase().includes(search.toLowerCase()) ||
        product.product_name.toLowerCase().includes(search.toLowerCase())
    );

    // Open Add Product form.
    function handleAdd() {
        setShowAddForm(true);
        setShowEditForm(false);
        setShowStockForm(false);
        setSelectedProduct(null);
    }

    // Add product through backend.
    async function handleAddProduct(productData) {
        try {
            await createProduct(productData);

            alert('Product added successfully');

            setShowAddForm(false);

            await loadData();

        } catch (error) {
            alert(getErrorMessage(error));
        }
    }

    // Open Edit Product form.
    function handleEdit(product) {
        setSelectedProduct(product);
        setShowEditForm(true);
        setShowAddForm(false);
        setShowStockForm(false);
    }

    // Update product through backend.
    async function handleUpdateProduct(updatedData) {
        try {
            await updateProduct(selectedProduct.sku, updatedData);

            alert('Product updated successfully');

            setShowEditForm(false);
            setSelectedProduct(null);

            await loadData();

        } catch (error) {
            alert(getErrorMessage(error));
        }
    }

    // Open Adjust Stock form.
    function handleStockAdjustment(product) {
        setSelectedProduct(product);
        setShowStockForm(true);
        setShowAddForm(false);
        setShowEditForm(false);
    }

    // Adjust stock through backend.
    async function handleStockUpdate(stockData) {
        try {
            await adjustStock(
                selectedProduct.sku,
                stockData.quantity_change,
                stockData.remarks
            );

            alert('Stock updated successfully');

            setShowStockForm(false);
            setSelectedProduct(null);

            await loadData();

        } catch (error) {
            alert(getErrorMessage(error));
        }
    }

    // Close all forms.
    function handleCancel() {
        setShowAddForm(false);
        setShowEditForm(false);
        setShowStockForm(false);
        setSelectedProduct(null);
    }

    return (
        <div className="products-page">

            {/* Page heading */}
            <div className="products-header">

                <h2>Products</h2>

                <button
                    className="add-product-button"
                    onClick={handleAdd}
                >
                    + Add Product
                </button>

            </div>

            {/* Search */}
            <div className="products-toolbar">

                <input
                    type="text"
                    placeholder="Search by SKU or product name"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {/* Loading and error messages */}
            {loading && <p>Loading products...</p>}

            {!loading && error && (
                <div>
                    <p className="login-error">{error}</p>

                    <button onClick={loadData}>
                        Retry
                    </button>
                </div>
            )}

            {/* Products table */}
            {!loading && !error && (
                <ProductTable
                    products={filteredProducts}
                    onEdit={handleEdit}
                    onAdjustStock={handleStockAdjustment}
                />
            )}

            {/* Add Product form */}
            {showAddForm && (
                <AddProduct
                    categories={categories}
                    onAdd={handleAddProduct}
                    onCancel={handleCancel}
                />
            )}

            {/* Edit Product form */}
            {showEditForm && (
                <EditProduct
                    product={selectedProduct}
                    categories={categories}
                    onUpdate={handleUpdateProduct}
                    onCancel={handleCancel}
                />
            )}

            {/* Adjust Stock form */}
            {showStockForm && (
                <AdjustStock
                    product={selectedProduct}
                    onUpdate={handleStockUpdate}
                    onCancel={handleCancel}
                />
            )}

        </div>
    );
}

export default Products;
