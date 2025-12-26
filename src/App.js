import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';
import TodoList from './components/TodoList';

function App() {
  const [currentView, setCurrentView] = useState('login'); // 'login', 'signup', 'todos'

  useEffect(() => {
    // Check if user is already logged in
    const token = localStorage.getItem('jwt_token');
    const tenant = localStorage.getItem('tenant_id');
    if (token && tenant) {
      setCurrentView('todos');
    }
  }, []);

  const handleLoginSuccess = () => {
    setCurrentView('todos');
  };

  const handleSignupSuccess = () => {
    setCurrentView('todos');
  };

  const handleLogout = () => {
    setCurrentView('login');
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'login':
        return (
          <div>
            <Login onLoginSuccess={handleLoginSuccess} />
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <p>
                Don't have an organization?{' '}
                <button 
                  onClick={() => setCurrentView('signup')}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#007bff', 
                    textDecoration: 'underline', 
                    cursor: 'pointer' 
                  }}
                >
                  Sign up here
                </button>
              </p>
            </div>
          </div>
        );
      case 'signup':
        return (
          <div>
            <Signup onSignupSuccess={handleSignupSuccess} />
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <p>
                Already have an account?{' '}
                <button 
                  onClick={() => setCurrentView('login')}
                  style={{ 
                    background: 'none', 
                    border: 'none', 
                    color: '#007bff', 
                    textDecoration: 'underline', 
                    cursor: 'pointer' 
                  }}
                >
                  Login here
                </button>
              </p>
            </div>
          </div>
        );
      case 'todos':
        return <TodoList onLogout={handleLogout} />;
      default:
        return <Login onLoginSuccess={handleLoginSuccess} />;
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f5f5f5',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans", "Helvetica Neue", sans-serif'
    }}>
      <header style={{ 
        backgroundColor: '#282c34', 
        padding: '20px', 
        textAlign: 'center', 
        color: 'white' 
      }}>
        <h1 style={{ margin: 0, fontSize: '2rem' }}>Todo App</h1>
        <p style={{ margin: '10px 0 0 0', opacity: 0.8 }}>
          Multi-tenant Task Management
        </p>
      </header>
      
      <main>
        {renderCurrentView()}
      </main>
      
      <footer style={{ 
        textAlign: 'center', 
        padding: '20px', 
        backgroundColor: '#282c34', 
        color: 'white',
        marginTop: '50px'
      }}>
        <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.8 }}>
          Powered by PostgREST & React
        </p>
      </footer>
    </div>
  );
}

export default App;
