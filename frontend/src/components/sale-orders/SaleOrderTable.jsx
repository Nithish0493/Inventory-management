
function SaleOrderTable({ orders, onView, onEdit }) {

    return (
        <div className="sale-table-container">

            <table className="sale-table">

                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Sale Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {orders.map((order) => (

                        <tr key={order.sale_id}>

                            <td>SO-{order.sale_id}</td>

                            <td>{order.customer_name}</td>

                            <td>{order.sale_date || '-'}</td>

                            <td>
                                <span className={`status ${order.status}`}>
                                    {order.status.replace('_', ' ')}
                                </span>
                            </td>

                            <td>
                                <div className="sale-row-actions">

                                    <button
                                        type="button"
                                        onClick={() => onView(order)}
                                    >
                                        View
                                    </button>

                                    {order.status === 'draft' && (
                                        <button
                                            type="button"
                                            className="edit-sale-button"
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
                                No sales orders found
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default SaleOrderTable;
