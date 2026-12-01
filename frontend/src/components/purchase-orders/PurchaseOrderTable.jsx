
function PurchaseOrderTable({
    orders,
    onView,
    onEdit
}) {

    return (
        <div className="purchase-table-container">

            <table className="purchase-table">

                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Supplier</th>
                        <th>Purchase Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {orders.map((order) => (

                        <tr key={order.purchase_id}>

                            <td>PO-{order.purchase_id}</td>

                            <td>{order.supplier_name}</td>

                            <td>{order.purchase_date || '-'}</td>

                            <td>
                                <span className={`status ${order.status}`}>
                                    {order.status.replace('_', ' ')}
                                </span>
                            </td>

                            <td>
                                <div className="purchase-row-actions">

                                    {/* View button */}
                                    <button
                                        type="button"
                                        onClick={() => onView(order)}
                                    >
                                        View
                                    </button>

                                    {/* Edit button - draft orders only */}
                                    {order.status === 'draft' && (
                                        <button
                                            type="button"
                                            className="edit-order-button"
                                            onClick={() => onEdit(order)}
                                        >
                                            Edit
                                        </button>
                                    )}

                                </div>
                            </td>

                        </tr>

                    ))}

                    {orders.length === 0 && (
                        <tr>
                            <td colSpan="5">
                                No purchase orders found
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default PurchaseOrderTable;
