import { createContext, useContext, useEffect, useState } from 'react';
import { authAPI } from '../services/api';

const CustomerAuthContext = createContext();

export const CustomerAuthProvider = ({ children }) => {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('customerToken');
      if (token) {
        try {
          const { data } = await authAPI.getMe();
          if (data.role === 'customer') {
            setCustomer(data);
          } else {
            localStorage.removeItem('customerToken');
          }
        } catch {
          localStorage.removeItem('customerToken');
          setCustomer(null);
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (email, password) => {
    const { data } = await authAPI.login({ email, password });
    if (data.role !== 'customer') {
      throw { response: { data: { message: 'Please use admin login for admin account' } } };
    }
    localStorage.setItem('customerToken', data.token);
    setCustomer({ _id: data._id, name: data.name, email: data.email, phone: data.phone, role: data.role });
    return data;
  };

  const register = async (formData) => {
    const { data } = await authAPI.register(formData);
    localStorage.setItem('customerToken', data.token);
    setCustomer({ _id: data._id, name: data.name, email: data.email, phone: data.phone, role: data.role });
    return data;
  };

  const logout = () => {
    localStorage.removeItem('customerToken');
    setCustomer(null);
  };

  return (
    <CustomerAuthContext.Provider
      value={{
        customer,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!customer,
      }}
    >
      {children}
    </CustomerAuthContext.Provider>
  );
};

export const useCustomerAuth = () => {
  const context = useContext(CustomerAuthContext);
  if (!context) throw new Error('useCustomerAuth must be used within CustomerAuthProvider');
  return context;
};
