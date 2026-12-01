
import { useEffect, useState } from 'react';

import {
    getCategories,
    createCategory,
    updateCategory
} from '../api/categories';

import CategoryTable from '../components/categories/CategoryTable';
import AddCategory from '../components/categories/AddCategory';
import EditCategory from '../components/categories/EditCategory';

import '../styles/Categories.css';

function Categories() {

    const [categories, setCategories] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const loadCategories = async () => {
        try {
            setError('');

            const data = await getCategories();
            setCategories(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error('Error fetching categories:', error);
            setError(
                error.response?.data?.detail || 'Unable to load categories.'
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCategories();
    }, []);

    const handleAddCategory = async (categoryData) => {
        try {
            await createCategory(categoryData);

            setShowAddForm(false);
            await loadCategories();
        } catch (error) {
            console.error('Error creating category:', error);

            const detail = error.response?.data?.detail;
            setError(
                Array.isArray(detail)
                    ? detail.map((item) => item.msg).join(', ')
                    : detail || 'Unable to create category.'
            );
        }
    };

    const handleUpdateCategory = async (categoryId, categoryData) => {
        try {
            await updateCategory(categoryId, categoryData);

            setSelectedCategory(null);
            await loadCategories();
        } catch (error) {
            console.error('Error updating category:', error);

            const detail = error.response?.data?.detail;
            setError(
                Array.isArray(detail)
                    ? detail.map((item) => item.msg).join(', ')
                    : detail || 'Unable to update category.'
            );
        }
    };

    return (
        <div className="categories-page">

            <div className="categories-header">
                <h2>Categories</h2>

                {!showAddForm && !selectedCategory && (
                    <button
                        className="add-category-button"
                        onClick={() => setShowAddForm(true)}
                    >
                        + Add Category
                    </button>
                )}
            </div>

            {error && <p className="category-error">{error}</p>}

            {showAddForm && (
                <AddCategory
                    onAdd={handleAddCategory}
                    onCancel={() => setShowAddForm(false)}
                />
            )}

            {selectedCategory && (
                <EditCategory
                    category={selectedCategory}
                    onUpdate={handleUpdateCategory}
                    onCancel={() => setSelectedCategory(null)}
                />
            )}

            {loading ? (
                <p>Loading categories...</p>
            ) : (
                !showAddForm && !selectedCategory && (
                    <CategoryTable
                        categories={categories}
                        onEdit={setSelectedCategory}
                    />
                )
            )}

        </div>
    );
}

export default Categories;
