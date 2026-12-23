
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen bg-[#080b12] text-white flex items-center justify-center">
                Checking authentication...
            </div>
        );
    }

    return user ? children : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
