
function PurchaseOrderDetails({
    order,
    onPlace,
    onCancelOrder,
    onReceive,
    onClose
}) {

    if (!order) return null;

    const grandTotal = order.items.reduce(
        (total, item) =>
            total + Number(item.total_price),
        0
    );

    return (
        <div className="purchase-details-container">

            {/* Header */}
            <div className="purchase-details-header">

                <h3>Purchase Order #{order.purchase_id}</h3>

                <button
                    className="close-details-button"
                    onClick={onClose}
                >
                    Close
                </button>

            </div>


            {/* Order Information */}
            <div className="purchase-info">

                <p>
                    <strong>Supplier:</strong> {order.supplier_name}
                </p>

                <p>
                    <strong>Purchase Date:</strong>
                    {' '}{order.purchase_date || '-'}
                </p>

                <p>
                    <strong>Status:</strong>
                    {' '}
                    {order.status.replace('_', ' ')}
                </p>

            </div>


            {/* Order Items */}
            <h4>Order Items</h4>

            <div className="purchase-table-container">

                <table className="purchase-table">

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

                            <tr key={item.purchase_item_id || index}>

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


            {/* Grand Total */}
            <h3 className="purchase-total">
                Total: ₹{grandTotal.toFixed(2)}
            </h3>


            {/* Update Order Status */}
            <div className="purchase-status-section">

                <h3>Update Order Status</h3>

                {order.status === 'draft' && (

                    <div className="purchase-action-buttons">

                        <button
                            className="place-order-button"
                            onClick={() => onPlace(order.purchase_id)}
                        >
                            Place Order
                        </button>

                        <button
                            className="cancel-order-button"
                            onClick={() => onCancelOrder(order.purchase_id)}
                        >
                            Cancel Order
                        </button>

                    </div>

                )}

                {order.status === 'order_placed' && (

                    <div className="purchase-action-buttons">

                        <button
                            className="receive-order-button"
                            onClick={() => onReceive(order.purchase_id)}
                        >
                            Receive Goods (Mark Delivered)
                        </button>

                        <button
                            className="cancel-order-button"
                            onClick={() => onCancelOrder(order.purchase_id)}
                        >
                            Cancel Order
                        </button>

                    </div>

                )}

                {['delivered', 'cancelled'].includes(order.status) && (

                    <p className="no-status-action">
                        This purchase order is {order.status}.
                        No further status updates are available.
                    </p>

                )}

            </div>

        </div>
    );
}

export default PurchaseOrderDetails;
