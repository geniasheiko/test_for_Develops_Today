import { useState } from 'react';
import { Sidebar } from './components/SidebarMenu/Sidebar';
import { Input } from './components/Input/Input';
import { Toast } from './components/Toast/Toast';
import './App.css';

export const App = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [menuItem] = useState([
    { title: 'Home' },
    {
      title: 'About Us',
      children: [{ title: 'Team' }, { title: 'Mission' }, { title: 'History' }],
    },
    { title: 'Services' },
    { title: 'Contact' },
  ]);

  return (
    <div className="app-container">
      <button
        className="open-sidebar-btn"
        onClick={() => setIsSidebarOpen(true)}
      >
        Open Menu
      </button>

      <Sidebar
        isCollapsed={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        items={menuItem}
      />

      {/* Контент */}
      <main className="main-content">
        <h1>My Dashboard</h1>

        {/* Input */}
        <div className="input-section">
          <div className="input-section">
            <Input
              name="email"
              label="Email"
              placeholder="Enter your email"
              clearable
            />
            <Input
              name="password"
              label="Password"
              placeholder="Enter your password"
              type="password"
              clearable
            />
          </div>
        </div>

        {/* Toast */}
        <div className="toast-section">
          <Toast message="This is a toast notification!" />
        </div>
      </main>
    </div>
  );
};

export default App;
