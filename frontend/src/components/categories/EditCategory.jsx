
import { useEffect, useState } from 'react';

function EditCategory({ category, onUpdate, onCancel }) {

    const [categoryName, setCategoryName] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        setCategoryName(category.category_name || '');
        setDescription(category.description || '');
    }, [category]);

    const handleSubmit = (event) => {
        event.preventDefault();

        onUpdate(category.category_id, {
            category_name: categoryName.trim(),
            description: description.trim() || null
        });
    };

    return (
        <div className="category-form-container">
            <h3>Edit Category</h3>

            <form onSubmit={handleSubmit}>
                <label>Category Name</label>
                <input
                    type="text"
                    value={categoryName}
                    onChange={(event) => setCategoryName(event.target.value)}
                    required
                    maxLength="100"
                />

                <label>Description</label>
                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />

                <div className="category-form-buttons">
                    <button type="submit">Update Category</button>
                    <button type="button" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditCategory;
