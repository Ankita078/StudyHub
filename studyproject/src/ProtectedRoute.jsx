import { Navigate, useLocation } from "react-router-dom";
import { isLoggedIn } from "./utils/userUtils";

function ProtectedRoute({ children }) {

    const location = useLocation();

    if (!isLoggedIn()) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: location.pathname }}
            />
        );
    }

    return children;
}

export default ProtectedRoute;