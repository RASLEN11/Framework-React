import React from 'react';
import { Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const FormateurRoute = ({ children }) => {
  const { user } = useUser();

  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "formateur") return <Navigate to="/" replace />;

  return <>{children}</>;
};

export default FormateurRoute;