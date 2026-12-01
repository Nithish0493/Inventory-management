
function CategoryTable({ categories, onEdit }) {

    return (
        <div className="category-table-container">
            <table className="category-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Category Name</th>
                        <th>Description</th>
                        <th>Created By</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {categories.length === 0 ? (
                        <tr>
                            <td colSpan="5">No categories found.</td>
                        </tr>
                    ) : (
                        categories.map((category) => (
                            <tr key={category.category_id}>
                                <td>{category.category_id}</td>
                                <td>{category.category_name}</td>
                                <td>{category.description || '-'}</td>
                                <td>{category.created_by || '-'}</td>
                                <td>
                                    <button
                                        className="category-edit-button"
                                        onClick={() => onEdit(category)}
                                    >
                                        Edit
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default CategoryTable;
