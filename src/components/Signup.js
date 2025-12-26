import React, { useState } from 'react';
import apiClient from '../services/api';

const Signup = ({ onSignupSuccess }) => {
  const [formData, setFormData] = useState({ email: '', password: '', company: '' });

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      // Calls the RPC function 'signup'
      const { data } = await apiClient.post('/rpc/signup', {
        email: formData.email,
        pass: formData.password,
        company_name: formData.company
      });

      localStorage.setItem('jwt_token', data.token);
      localStorage.setItem('tenant_id', data.tenant);

      alert(`Organization ${data.tenant} created successfully!`);
      onSignupSuccess();
    } catch (error) {
      console.error(error);
      alert('Signup failed: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <form onSubmit={handleSignup} style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h3>Register New Organization</h3>
      <div style={{ marginBottom: '15px' }}>
        <input 
          type="text" 
          placeholder="Company Name" 
          value={formData.company}
          onChange={e => setFormData({...formData, company: e.target.value})} 
          required
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <div style={{ marginBottom: '15px' }}>
        <input 
          type="email" 
          placeholder="Email" 
          value={formData.email}
          onChange={e => setFormData({...formData, email: e.target.value})} 
          required
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <div style={{ marginBottom: '15px' }}>
        <input 
          type="password" 
          placeholder="Password" 
          value={formData.password}
          onChange={e => setFormData({...formData, password: e.target.value})} 
          required
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <button 
        type="submit" 
        style={{ width: '100%', padding: '10px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        Create Tenant
      </button>
    </form>
  );
};

export default Signup;
