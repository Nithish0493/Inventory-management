function SupplierTable({ suppliers, onEdit }) {

    return (
        <div className="supplier-table-container">

            <table className="supplier-table">

                <thead>
                    <tr>
                        <th>Supplier ID</th>
                        <th>Supplier Name</th>
                        <th>Contact Person</th>
                        <th>Phone</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {suppliers.map((supplier) => (

                        <tr key={supplier.supplier_id}>

                            <td>{supplier.supplier_id}</td>
                            <td>{supplier.supplier_name}</td>
                            <td>{supplier.contact_person}</td>
                            <td>{supplier.phone}</td>
                            <td>{supplier.email}</td>

                            <td>
                                <span className={`supplier-status ${supplier.status}`}>
                                    {supplier.status}
                                </span>
                            </td>

                            <td>
                                <button
                                    className="supplier-edit-button"
                                    onClick={() => onEdit(supplier)}
                                >
                                    Edit
                                </button>
                            </td>

                        </tr>

                    ))}

                    {suppliers.length === 0 && (
                        <tr>
                            <td colSpan="7" className="no-suppliers">
                                No suppliers found
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default SupplierTable;