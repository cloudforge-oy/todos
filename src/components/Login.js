import React, { useState } from 'react';
import apiClient from '../services/api';

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Calls the RPC function 'login' defined in init.sql
      const { data } = await apiClient.post('/rpc/login', {
        email: email,
        pass: password 
      });

      // Store credentials
      localStorage.setItem('jwt_token', data.token);
      localStorage.setItem('tenant_id', data.tenant);
      
      alert(`Welcome back to ${data.tenant}!`);
      onLoginSuccess(); // Redirect or update state
    } catch (error) {
      console.error(error);
      alert('Login failed: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <form onSubmit={handleLogin} style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Login</h3>
      <div style={{ marginBottom: '15px' }}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email}
          onChange={e => setEmail(e.target.value)} 
          required 
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <div style={{ marginBottom: '15px' }}>
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={e => setPassword(e.target.value)} 
          required 
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <button 
        type="submit" 
        style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        Log In
      </button>
    </form>
  );
};

export default Login;
