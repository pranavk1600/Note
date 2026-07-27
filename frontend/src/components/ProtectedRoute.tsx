import React from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactElement;
}

// Decode and check token expiration (PostgreSQL/JWT best practice)
const isTokenExpired = (token: string): boolean => {
  try {
    const payloadBase64 = token.split('.')[1];
    const decodedPayload = JSON.parse(atob(payloadBase64));
    const exp = decodedPayload.exp;
    if (exp) {
      // exp is in seconds, Date.now() is in milliseconds
      return Date.now() >= exp * 1000;
    }
    return false;
  } catch {
    return true; // treat corrupt token format as expired
  }
};

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const token = localStorage.getItem('admin_token');
  
  console.log('🛡️ [ProtectedRoute] Checking Admin token:', token ? 'Found' : 'Missing');

  if (!token || isTokenExpired(token)) {
    console.log('🛡️ [ProtectedRoute] Access Denied. Redirecting to login.');
    if (token) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_email');
    }
    return <Navigate to="/system/admin/login" replace />;
  }

  console.log('🛡️ [ProtectedRoute] Access Granted. Rendering dashboard component.');
  return children;
};
export default ProtectedRoute;
