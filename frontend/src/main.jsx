import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import PasswordReset from './components/PasswordReset.jsx';
import './index.css';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 32, fontFamily: 'sans-serif', background: '#0f172a', color: '#f8fafc', minHeight: '100vh' }}>
          <h2 style={{ color: '#fbbf24', fontSize: 22, fontWeight: 800 }}>Runtime Error Caught:</h2>
          <pre style={{ background: '#1e293b', padding: 16, borderRadius: 12, marginTop: 12, color: '#f87171', whiteSpace: 'pre-wrap' }}>
            {this.state.error.message}
          </pre>
          <button
            onClick={() => { localStorage.clear(); window.location.reload(); }}
            style={{ marginTop: 16, padding: '10px 20px', background: '#fbbf24', color: '#0f172a', border: 'none', borderRadius: 10, fontWeight: 800, cursor: 'pointer' }}
          >
            Reset Cache & Reload Studio
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const resetToken = new URLSearchParams(window.location.hash.slice(1)).get('reset-password');
const isResetPage = window.location.pathname === '/reset-password' || resetToken !== null;

ReactDOM.createRoot(document.getElementById('root')).render(
  <ErrorBoundary>
    {isResetPage
      ? <PasswordReset standalone token={resetToken} lang={localStorage.getItem('chitrokona_lang')} />
      : <App />}
  </ErrorBoundary>
);
