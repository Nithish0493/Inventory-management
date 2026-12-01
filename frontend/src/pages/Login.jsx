
import { useState } from 'react';
import '../styles/Login.css';

import { loginUser } from '../api/auth';
import { setAccessToken } from '../api/token';

function Login({ onLogin }) {

    const [loginId, setLoginId] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (event) => {
        event.preventDefault();

        setError('');
        setLoading(true);

        try {
            // Send login ID and password to FastAPI
            const data = await loginUser(loginId, password);

            // Store access token in memory
            setAccessToken(data.access_token);

            // Notify App.jsx that login succeeded
            onLogin();

        } catch (error) {

            const message =
                error.response?.data?.detail ||
                'Unable to connect to the server. Please try again.';

            setError(message);

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <h1>Inventory Management</h1>

                <p className="login-subtitle">
                    Sign in to your account
                </p>

                <form onSubmit={handleLogin}>

                    <div className="form-group">
                        <label htmlFor="loginId">Login ID</label>

                        <input
                            type="text"
                            id="loginId"
                            placeholder="Enter your login ID"
                            value={loginId}
                            onChange={(event) =>
                                setLoginId(event.target.value)
                            }
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>

                        <input
                            type="password"
                            id="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            required
                        />
                    </div>

                    {error && (
                        <p className="login-error">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;
