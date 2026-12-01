
function formatDate(value) {
    if (!value) return '-';

    return new Date(value).toLocaleString();
}

function formatData(value) {
    if (!value) return '-';

    return JSON.stringify(value, null, 2);
}

function HistoryTable({ type, records }) {
    let columns = [];

    if (type === 'stock') {
        columns = [
            ['stock_hist_id', 'History ID'],
            ['sku', 'SKU'],
            ['product_name', 'Product'],
            ['change_type', 'Change Type'],
            ['quantity_change', 'Quantity Change'],
            ['updated_by', 'Updated By'],
            ['updated_at', 'Date'],
            ['remarks', 'Remarks']
        ];
    } else if (type === 'price') {
        columns = [
            ['price_hist_id', 'History ID'],
            ['sku', 'SKU'],
            ['product_name', 'Product'],
            ['old_cost_price', 'Old Cost Price'],
            ['new_cost_price', 'New Cost Price'],
            ['old_sale_price', 'Old Sale Price'],
            ['new_sale_price', 'New Sale Price'],
            ['updated_by', 'Updated By'],
            ['updated_at', 'Date'],
            ['remarks', 'Remarks']
        ];
    } else if (type === 'customer') {
        columns = [
            ['customer_hist_id', 'History ID'],
            ['customer_name', 'Customer'],
            ['action', 'Action'],
            ['old_data', 'Old Data'],
            ['new_data', 'New Data'],
            ['updated_by', 'Updated By'],
            ['updated_at', 'Date'],
            ['remarks', 'Remarks']
        ];
    } else if (type === 'user') {
        columns = [
            ['user_hist_id', 'History ID'],
            ['user_name', 'User'],
            ['action', 'Action'],
            ['old_data', 'Old Data'],
            ['new_data', 'New Data'],
            ['updated_by', 'Updated By'],
            ['updated_at', 'Date'],
            ['remarks', 'Remarks']
        ];
    }

    function displayValue(key, value) {
        if (key === 'updated_at') {
            return formatDate(value);
        }

        if (key === 'old_data' || key === 'new_data') {
            return formatData(value);
        }

        return value ?? '-';
    }

    return (
        <div className="history-table-container">
            <table>
                <thead>
                    <tr>
                        {columns.map(([key, label]) => (
                            <th key={key}>{label}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {records.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length}>
                                No history records found
                            </td>
                        </tr>
                    ) : (
                        records.map((record, index) => (
                            <tr key={record.stock_hist_id
                                || record.price_hist_id
                                || record.customer_hist_id
                                || record.user_hist_id
                                || index}>
                                {columns.map(([key]) => (
                                    <td key={key}>
                                        {(key === 'old_data' || key === 'new_data') ? (
                                            <pre className="history-json">
                                                {displayValue(key, record[key])}
                                            </pre>
                                        ) : (
                                            displayValue(key, record[key])
                                        )}
                                    </td>
                                ))}
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default HistoryTable;
