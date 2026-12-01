
function CustomerTable({ customers, onEdit }) {

    return (
        <div className="customer-table-container">

            <table className="customer-table">

                <thead>
                    <tr>
                        <th>Customer ID</th>
                        <th>Customer Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {customers.map((customer) => (

                        <tr key={customer.customer_id}>
                            <td>{customer.customer_id}</td>
                            <td>{customer.customer_name}</td>
                            <td>{customer.phone}</td>
                            <td>{customer.email}</td>
                            <td>{customer.address}</td>

                            <td>
                                <button
                                    className="customer-edit-button"
                                    onClick={() => onEdit(customer)}
                                >
                                    Edit
                                </button>
                            </td>
                        </tr>

                    ))}

                    {customers.length === 0 && (
                        <tr>
                            <td colSpan="6" className="no-customers">
                                No customers found
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default CustomerTable;
