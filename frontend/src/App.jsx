
import { useEffect, useState } from 'react';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

import {
    initializeAuth,
    logoutUser
} from './api/auth';

import {
    setAccessToken,
    clearAccessToken
} from './api/token';

function App() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    // Restore the session when the application opens or refreshes.
    useEffect(() => {
        let isMounted = true;

        initializeAuth()
            .then((data) => {
                setAccessToken(data.access_token);

                if (isMounted) {
                    setIsAuthenticated(true);
                }
            })
            .catch(() => {
                clearAccessToken();

                if (isMounted) {
                    setIsAuthenticated(false);
                }
            })
            .finally(() => {
                if (isMounted) {
                    setIsCheckingAuth(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, []);

    // Handle successful login.
    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    // Handle logout or an expired session.
    const handleLogout = async () => {
        try {
            await logoutUser();
        } catch (error) {
            console.error('Logout request failed:', error);
        } finally {
            clearAccessToken();
            setIsAuthenticated(false);
        }
    };

    // Listen for failed automatic token refresh.
    useEffect(() => {
        const handleSessionExpired = () => {
            clearAccessToken();
            setIsAuthenticated(false);
        };

        window.addEventListener('auth:expired', handleSessionExpired);

        return () => {
            window.removeEventListener('auth:expired', handleSessionExpired);
        };
    }, []);

    if (isCheckingAuth) {
        return <p>Checking login session...</p>;
    }

    return (
        <div>
            {isAuthenticated ? (
                <Dashboard onLogout={handleLogout} />
            ) : (
                <Login onLogin={handleLogin} />
            )}
        </div>
    );
}

export default App;
