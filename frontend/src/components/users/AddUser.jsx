import { useState } from 'react';

function AddUser({ onAdd, onCancel }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        role: 'staff',
        login_id: '',
        password: ''
    });

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        onAdd({
            ...formData,
            name: formData.name.trim(),
            phone: formData.phone.trim(),
            email: formData.email.trim(),
            login_id: formData.login_id.trim()
        });
    }

    return (
        <div className="user-form">
            <h3>Add User</h3>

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

                <label>Login ID</label>
                <input
                    name="login_id"
                    value={formData.login_id}
                    onChange={handleChange}
                    minLength="3"
                    maxLength="255"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength="8"
                    required
                />

                <label>Role</label>
                <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                >
                    <option value="staff">Staff</option>
                    <option value="admin">Admin</option>
                </select>

                <div className="form-buttons">
                    <button type="submit">Add User</button>

                    <button type="button" onClick={onCancel}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default AddUser;