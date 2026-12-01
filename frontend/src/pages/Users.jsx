import { useState, useEffect } from 'react';

import UserTable from '../components/users/UserTable';
import AddUser from '../components/users/AddUser';
import EditUser from '../components/users/EditUser';

import {
    getUsers,
    getUser,
    createUser,
    updateUser
} from '../api/users';

import '../styles/Users.css';

function Users() {
    const [users, setUsers] = useState([]);

    const [showAddForm, setShowAddForm] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Fetch users from backend
    async function loadUsers() {
        try {
            setLoading(true);
            setError('');

            const data = await getUsers();

            const userRecords = Array.isArray(data)
                ? data
                : data.items || [];

            setUsers(userRecords);

        } catch (err) {
            console.error('Failed to fetch users:', err);

            setError(
                err.response?.data?.detail ||
                'Unable to load users.'
            );

        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadUsers();
    }, []);

    // Add user
    async function handleAddUser(data) {
        try {
            setError('');

            const userData = {
                name: data.name.trim(),
                phone: data.phone.trim(),
                email: data.email.trim(),
                role: data.role,
                login_id: data.login_id.trim(),
                password: data.password
            };

            await createUser(userData);

            setShowAddForm(false);

            await loadUsers();

        } catch (err) {
            console.error('Failed to create user:', err);

            setError(
                err.response?.data?.detail ||
                'Unable to create user.'
            );
        }
    }

    // Fetch full user details before editing
    async function handleEditUser(user) {
        try {
            setError('');

            setShowAddForm(false);

            const userDetails = await getUser(user.user_id);

            setEditingUser(userDetails);

        } catch (err) {
            console.error('Failed to fetch user details:', err);

            setError(
                err.response?.data?.detail ||
                'Unable to load user details.'
            );
        }
    }

    // Update user
    async function handleUpdateUser(userId, updateData) {
        try {
            setError('');

            await updateUser(userId, updateData);

            setEditingUser(null);

            await loadUsers();

        } catch (err) {
            console.error('Failed to update user:', err);

            setError(
                err.response?.data?.detail ||
                'Unable to update user.'
            );
        }
    }

    // Search and filter
    const filteredUsers = users.filter((user) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            (user.name || '').toLowerCase().includes(searchText) ||
            (user.email || '').toLowerCase().includes(searchText) ||
            (user.login_id || '').toLowerCase().includes(searchText);

        const matchesRole =
            roleFilter === 'all' || user.role === roleFilter;

        const matchesStatus =
            statusFilter === 'all' || user.status === statusFilter;

        return matchesSearch && matchesRole && matchesStatus;
    });

    return (
        <div className="users-page">

            <h2>Users</h2>

            <div className="user-actions">

                <input
                    type="text"
                    placeholder="Search name, email or login ID"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                >
                    <option value="all">All Roles</option>
                    <option value="admin">Admin</option>
                    <option value="staff">Staff</option>
                </select>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>

                <button onClick={() => {
                    setEditingUser(null);
                    setShowAddForm(true);
                }}>
                    Add User
                </button>

            </div>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {showAddForm && (
                <AddUser
                    onAdd={handleAddUser}
                    onCancel={() => setShowAddForm(false)}
                />
            )}

            {editingUser && (
                <EditUser
                    user={editingUser}
                    onUpdate={handleUpdateUser}
                    onCancel={() => setEditingUser(null)}
                />
            )}

            {loading ? (
                <p>Loading users...</p>
            ) : (
                <UserTable
                    users={filteredUsers}
                    onEdit={handleEditUser}
                />
            )}

        </div>
    );
}

export default Users;