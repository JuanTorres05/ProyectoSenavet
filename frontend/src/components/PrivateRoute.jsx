import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * Protege rutas que requieren autenticación.
 * - Sin token → redirige a /login
 * - Con roles permitidos especificados → verifica el rol del usuario
 */
export default function PrivateRoute({ children, roles }) {
    const { isAuthenticated, user } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (roles && !roles.includes(user?.rol)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children;
}
