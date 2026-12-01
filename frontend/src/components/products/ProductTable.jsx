
function ProductTable({ products, onEdit, onAdjustStock }) {

    return (
        <div className="product-table-container">

            <table className="product-table">

                <thead>
                    <tr>
                        <th>SKU</th>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Cost Price</th>
                        <th>Sale Price</th>
                        <th>Stock</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {products.map((product) => (

                        <tr key={product.sku}>

                            <td>{product.sku}</td>

                            <td>{product.product_name}</td>

                            <td>{product.category_name || 'Unknown'}</td>

                            <td>
                                ₹{Number(product.cost_price).toLocaleString('en-IN')}
                            </td>

                            <td>
                                ₹{Number(product.sale_price).toLocaleString('en-IN')}
                            </td>

                            <td>{product.stock_quantity}</td>

                            <td>
                                <span className="product-status">
                                    {product.status === 'active' ? 'Active' : 'Inactive'}
                                </span>
                            </td>

                            <td>
                                <div className="product-row-actions">

                                    <button
                                        className="edit-button"
                                        onClick={() => onEdit(product)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="stock-button"
                                        onClick={() => onAdjustStock(product)}
                                    >
                                        Adjust Stock
                                    </button>

                                </div>
                            </td>

                        </tr>

                    ))}

                    {products.length === 0 && (
                        <tr>
                            <td colSpan="8" className="no-products">
                                No products found
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default ProductTable;
