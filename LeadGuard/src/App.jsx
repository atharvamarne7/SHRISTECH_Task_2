import React, { useState, useEffect } from 'react';

// --- Constants ---
const ADMIN_PASSWORD = 'marne123';
const STORAGE_KEY = 'lead_capture_pro_data';

// --- Styles (Maintaining the SaaS Aesthetic) ---
const styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif',
    backgroundColor: '#f6f7fb',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  topNav: {
    height: '60px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e1e4e8',
    display: 'flex',
    alignItems: 'center',
    padding: '0 24px',
    justifyContent: 'space-between',
  },
  mainContent: {
    padding: '24px 40px',
    flex: 1,
    position: 'relative'
  },
  pageHeader: {
    fontSize: '32px',
    fontWeight: '600',
    marginBottom: '20px',
    color: '#323338'
  },
  tabRow: {
    display: 'flex',
    gap: '24px',
    borderBottom: '1px solid #e1e4e8',
    marginBottom: '24px'
  },
  tab: {
    padding: '8px 4px 12px 4px',
    fontSize: '14px',
    color: '#676879',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    borderBottom: '2px solid transparent'
  },
  activeTab: {
    color: '#0073ea',
    borderBottom: '2px solid #0073ea'
  },
  groupHeader: {
    fontSize: '18px',
    fontWeight: '500',
    marginBottom: '12px',
    marginTop: '32px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  table: {
    width: '100%',
    backgroundColor: '#fff',
    borderCollapse: 'collapse',
    borderRadius: '4px',
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  th: {
    textAlign: 'left',
    padding: '12px 16px',
    fontSize: '13px',
    color: '#676879',
    fontWeight: '400',
    borderBottom: '1px solid #f0f0f0',
    backgroundColor: '#fff'
  },
  td: {
    padding: '12px 16px',
    fontSize: '14px',
    color: '#323338',
    borderBottom: '1px solid #f0f0f0'
  },
  statusBadge: (status) => {
    const colors = {
      'New Lead': { bg: '#ccefff', color: '#0073ea' },
      'Contacted': { bg: '#0086c0', color: '#ffffff' },
      'Follow up': { bg: '#ff642e', color: '#ffffff' },
      'Qualified': { bg: '#00c875', color: '#ffffff' },
      'default': { bg: '#e1e4e8', color: '#323338' }
    };
    const style = colors[status] || colors.default;
    return {
      padding: '6px 12px',
      borderRadius: '4px',
      fontSize: '12px',
      fontWeight: '500',
      backgroundColor: style.bg,
      color: style.color,
      display: 'inline-block',
      width: '100px',
      textAlign: 'center'
    };
  },
  formOverlay: {
    width: '100%',
    maxWidth: '400px',
    backgroundColor: '#ffffff',
    borderRadius: '8px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    padding: '32px',
    margin: '40px auto',
    border: '1px solid #e1e4e8'
  },
  loginBox: {
    width: '320px',
    backgroundColor: '#fff',
    padding: '24px',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    margin: '100px auto',
    textAlign: 'center'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    marginBottom: '16px',
    border: '1px solid #c3c6d1',
    borderRadius: '4px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box'
  },
  label: {
    display: 'block',
    fontSize: '12px',
    fontWeight: '600',
    marginBottom: '6px',
    color: '#323338',
    textAlign: 'left'
  },
  primaryBtn: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#0073ea',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontWeight: '500',
    cursor: 'pointer'
  },
  adminBtn: {
    backgroundColor: '#323338',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    fontSize: '13px',
    cursor: 'pointer',
    fontWeight: '500'
  }
};

export default function App() {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [view, setView] = useState('user'); // 'user', 'login', 'admin'
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState(false);
  
  const [leads, setLeads] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // --- Initialize data from LocalStorage (Simulating a Database) ---
  useEffect(() => {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      setLeads(JSON.parse(savedData));
    }
  }, []);

  // --- Save to LocalStorage whenever leads change ---
  const updateLeads = (newLeadsList) => {
    setLeads(newLeadsList);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newLeadsList));
  };

  const handleSubmitLead = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    
    setIsSubmitting(true);
    
    // Simulate network delay
    setTimeout(() => {
      const newLead = {
        id: Date.now().toString(),
        ...formData,
        status: 'New Lead',
        createdAt: new Date().toISOString()
      };
      
      const updatedList = [newLead, ...leads];
      updateLeads(updatedList);
      
      setSuccess(true);
      setFormData({ name: '', email: '', company: '' });
      setIsSubmitting(false);
      
      setTimeout(() => setSuccess(false), 4000);
    }, 600);
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAdminAuthenticated(true);
      setView('admin');
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    setView('user');
    setPasswordInput('');
  };

  // --- Sub-Renders ---

  const renderTopNav = () => (
    <header style={styles.topNav}>
      <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
        <div style={{width: '24px', height: '24px', backgroundColor: '#0073ea', borderRadius: '4px'}}></div>
        <span style={{fontWeight: '700', fontSize: '18px', cursor: 'pointer'}} onClick={() => setView('user')}>LeadStream</span>
      </div>
      <div>
        {isAdminAuthenticated ? (
          <button style={styles.adminBtn} onClick={handleLogout}>Logout Admin</button>
        ) : view === 'user' ? (
          <button style={styles.adminBtn} onClick={() => setView('login')}>Admin Login</button>
        ) : (
          <button style={styles.adminBtn} onClick={() => setView('user')}>Back to Form</button>
        )}
      </div>
    </header>
  );

  if (view === 'login') {
    return (
      <div style={styles.container}>
        {renderTopNav()}
        <div style={styles.loginBox}>
          <h2 style={{marginTop: 0}}>Admin Access</h2>
          <form onSubmit={handleAdminLogin}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              style={{...styles.input, borderColor: loginError ? '#ff642e' : '#c3c6d1'}} 
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              autoFocus
            />
            {loginError && <p style={{color: '#ff642e', fontSize: '12px', marginTop: '-10px', marginBottom: '15px'}}>Incorrect password</p>}
            <button style={styles.primaryBtn} type="submit">Unlock Dashboard</button>
          </form>
        </div>
      </div>
    );
  }

  if (view === 'admin' && isAdminAuthenticated) {
    const newLeads = leads.filter(l => l.status !== 'Qualified');
    const qualifiedLeads = leads.filter(l => l.status === 'Qualified');

    return (
      <div style={styles.container}>
        {renderTopNav()}
        <main style={styles.mainContent}>
          <h1 style={styles.pageHeader}>Leads Dashboard</h1>
          <div style={styles.tabRow}>
            <div style={{...styles.tab, ...styles.activeTab}}><span>⊞ Main table</span></div>
            <div style={styles.tab}><span>📋 Kanban</span></div>
          </div>

          <div style={{...styles.groupHeader, color: '#00cff4'}}><span>▼</span> New leads ({newLeads.length})</div>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={{...styles.th, width: '30%'}}>Name</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Company</th>
              </tr>
            </thead>
            <tbody>
              {newLeads.length === 0 ? (
                <tr><td colSpan="4" style={{...styles.td, textAlign: 'center', color: '#676879'}}>No new leads found.</td></tr>
              ) : (
                newLeads.map(lead => (
                  <tr key={lead.id}>
                    <td style={{...styles.td, borderLeft: '4px solid #00cff4'}}>{lead.name}</td>
                    <td style={styles.td}><div style={styles.statusBadge(lead.status)}>{lead.status}</div></td>
                    <td style={{...styles.td, color: '#0073ea'}}>{lead.email}</td>
                    <td style={styles.td}>{lead.company || '-'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <div style={{...styles.groupHeader, color: '#00c875'}}><span>▼</span> Qualified leads ({qualifiedLeads.length})</div>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={{...styles.th, width: '30%'}}>Name</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Company</th>
              </tr>
            </thead>
            <tbody>
              {qualifiedLeads.length === 0 ? (
                <tr><td colSpan="4" style={{...styles.td, textAlign: 'center', color: '#676879'}}>No qualified leads found.</td></tr>
              ) : (
                qualifiedLeads.map(lead => (
                  <tr key={lead.id}>
                    <td style={{...styles.td, borderLeft: '4px solid #00c875'}}>{lead.name}</td>
                    <td style={styles.td}><div style={styles.statusBadge('Qualified')}>Qualified</div></td>
                    <td style={{...styles.td, color: '#0073ea'}}>{lead.email}</td>
                    <td style={styles.td}>{lead.company || '-'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </main>
      </div>
    );
  }

  // DEFAULT VIEW: USER REQUEST FORM
  return (
    <div style={styles.container}>
      {renderTopNav()}
      <main style={styles.mainContent}>
        <div style={styles.formOverlay}>
          <h1 style={{marginTop: 0, fontSize: '24px', fontWeight: '600'}}>Request Information</h1>
          <p style={{color: '#676879', fontSize: '14px', marginBottom: '24px'}}>Complete the form below and our team will reach out shortly.</p>
          
          {success ? (
            <div style={{backgroundColor: '#dff6e1', color: '#008b10', padding: '20px', borderRadius: '4px', textAlign: 'center'}}>
              <h3>✓ Submission Successful</h3>
              <p>We have received your request.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmitLead}>
              <label style={styles.label}>Full Name</label>
              <input 
                style={styles.input} 
                placeholder="Nitya More" 
                value={formData.name}
                required
                onChange={e => setFormData({...formData, name: e.target.value})}
              />

              <label style={styles.label}>Email Address</label>
              <input 
                style={styles.input} 
                placeholder="nitya@company.com" 
                type="email"
                required
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />

              <label style={styles.label}>Company Name</label>
              <input 
                style={styles.input} 
                placeholder="Godrej Ltd." 
                value={formData.company}
                onChange={e => setFormData({...formData, company: e.target.value})}
              />

              <button style={{...styles.primaryBtn, marginTop: '10px'}} disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : 'Submit Request'}
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}