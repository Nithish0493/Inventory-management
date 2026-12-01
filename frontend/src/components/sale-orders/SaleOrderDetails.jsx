
function SaleOrderDetails({
    order,
    onPlace,
    onCancelOrder,
    onComplete,
    onClose
}) {

    if (!order) return null;

    const grandTotal = order.items.reduce(
        (total, item) =>
            total + Number(item.total_price),
        0
    );

    return (
        <div className="sale-details-container">

            <div className="sale-details-header">

                <h3>Sales Order #{order.sale_id}</h3>

                <button
                    className="close-sale-details"
                    onClick={onClose}
                >
                    Close
                </button>

            </div>


            {/* Order information */}
            <div className="sale-info">

                <p>
                    <strong>Customer:</strong> {order.customer_name}
                </p>

                <p>
                    <strong>Sale Date:</strong> {order.sale_date || '-'}
                </p>

                <p>
                    <strong>Status:</strong> {order.status.replace('_', ' ')}
                </p>

            </div>


            {/* Order items */}
            <h4>Order Items</h4>

            <div className="sale-table-container">

                <table className="sale-table">

                    <thead>
                        <tr>
                            <th>SKU</th>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Unit Price</th>
                            <th>Total</th>
                        </tr>
                    </thead>

                    <tbody>

                        {order.items.map((item, index) => (

                            <tr key={item.sale_item_id || index}>

                                <td>{item.sku}</td>

                                <td>{item.product_name}</td>

                                <td>{item.quantity}</td>

                                <td>
                                    ₹{Number(item.unit_price).toFixed(2)}
                                </td>

                                <td>
                                    ₹{Number(item.total_price).toFixed(2)}
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>


            <h3 className="sale-total">
                Total: ₹{grandTotal.toFixed(2)}
            </h3>


            {/* Status actions */}
            <div className="sale-status-section">

                <h3>Update Order Status</h3>

                {order.status === 'draft' && (

                    <div className="sale-action-buttons">

                        <button
                            className="place-sale-button"
                            onClick={() => onPlace(order.sale_id)}
                        >
                            Place Order
                        </button>

                        <button
                            className="cancel-sale-button"
                            onClick={() => onCancelOrder(order.sale_id)}
                        >
                            Cancel Order
                        </button>

                    </div>

                )}

                {order.status === 'order_placed' && (

                    <div className="sale-action-buttons">

                        <button
                            className="complete-sale-button"
                            onClick={() => onComplete(order.sale_id)}
                        >
                            Complete Sale
                        </button>

                        <button
                            className="cancel-sale-button"
                            onClick={() => onCancelOrder(order.sale_id)}
                        >
                            Cancel Order
                        </button>

                    </div>

                )}

                {['delivered', 'cancelled'].includes(order.status) && (

                    <p className="no-sale-status-action">
                        This order is {order.status}.
                        No further status updates are available.
                    </p>

                )}

            </div>

        </div>
    );
}

export default SaleOrderDetails;
