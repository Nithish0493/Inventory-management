import { useState, useEffect } from 'react';

function EditUser({ user, onUpdate, onCancel }) {
    const [formData, setFormData] = useState({
        name: user.name || '',
        phone: user.phone || '',
        email: user.email || '',
        role: user.role,
        password: '',
        status: user.status
    });

    // Update form if a different user is selected
    useEffect(() => {
        setFormData({
            name: user.name || '',
            phone: user.phone || '',
            email: user.email || '',
            role: user.role,
            password: '',
            status: user.status
        });
    }, [user]);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        const updateData = {};

        const fields = [
            'name',
            'phone',
            'email',
            'role',
            'status'
        ];

        fields.forEach((key) => {
            const newValue = ['name', 'phone', 'email'].includes(key)
                ? formData[key].trim()
                : formData[key];

            if (newValue !== user[key]) {
                updateData[key] = newValue;
            }
        });

        if (formData.password.trim() !== '') {
            updateData.password = formData.password;
        }

        if (Object.keys(updateData).length === 0) {
            alert('No changes made');
            return;
        }

        onUpdate(user.user_id, updateData);
    }

    return (
        <div className="user-form">
            <h3>Edit User</h3>

            <form onSubmit={handleSubmit}>
                <label>Name</label>
                <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    minLength="2"
                    maxLength="255"
                    required
                />

                <label>Phone</label>
                <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength="10"
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength="255"
                    required
                />

                <label>Role</label>
                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="admin">Admin</option>
                    <option value="staff">Staff</option>
                </select>

                <label>New Password (optional)</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength="8"
                    placeholder="Leave blank to keep current password"
                />

                <label>Status</label>
                <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>

                <div className="form-buttons">
                    <button type="submit">Save Changes</button>

                    <button type="button" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditUser;