import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, ROLES } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Bell, Search, Settings, LogOut, ChevronDown, User, RefreshCw, Zap, Moon, Sun } from 'lucide-react';
import { notifications } from '../../data/mockData';

export default function Topbar({ title }) {
  const { user, logout, switchRole, DEMO_USERS } = useAuth();
  const navigate = useNavigate();
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const unread = notifications.filter(n => !n.read).length;

  const handleLogout = () => { logout(); navigate('/'); };
  const handleProfileSettings = () => { setShowProfile(false); navigate('/profile'); };
  const handlePreferences = () => { setShowProfile(false); navigate('/settings'); };

  const roleColors = {
    [ROLES.SUPER_ADMIN]: '#6B21A8',
    [ROLES.HOSPITAL_ADMIN]: '#0066FF',
    [ROLES.DOCTOR]: '#10B981',
    [ROLES.NURSE]: '#F59E0B',
    [ROLES.PATIENT]: '#EF4444',
    [ROLES.PHARMACIST]: '#06B6D4',
    [ROLES.LAB_TECH]: '#8B5CF6',
  };

  return (
    <header style={{
      position: 'fixed', top: 0, right: 0,
      left: 'var(--sidebar-width)',
      height: 'var(--topbar-height)',
      background: 'var(--bg-card)',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center',
      padding: '0 24px', gap: 16, zIndex: 99,
      boxShadow: '0 1px 0 rgba(0,0,0,0.04)',
    }}>
      {/* Title */}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)' }}>{title}</div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Search */}
      <div className="search-bar" style={{ maxWidth: 260 }}>
        <Search size={14} color="var(--text-muted)" />
        <input placeholder="Search patients, doctors..." />
      </div>

      {/* Dark mode toggle */}
      <div style={{ position: 'relative' }}>
        <button className="btn btn-ghost btn-icon" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </div>

      {/* Role Switcher - Dev tool */}
      <div style={{ position: 'relative' }}>
        <button className="btn btn-ghost btn-sm" onClick={() => { setShowRoleSwitcher(!showRoleSwitcher); setShowNotif(false); setShowProfile(false); }}
          style={{ border: '1px dashed var(--border)', gap: 6 }}>
          <RefreshCw size={13} />
          <span style={{ fontSize: 11 }}>Switch Role</span>
        </button>
        {showRoleSwitcher && (
          <div style={{
            position: 'absolute', top: '100%', right: 0, marginTop: 6,
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', width: 240, zIndex: 200,
            boxShadow: 'var(--shadow-lg)', overflow: 'hidden',
          }}>
            <div style={{ padding: '8px 14px 6px', fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', background: '#F8FAFC', borderBottom: '1px solid var(--border)' }}>
              Demo Role Switcher
            </div>
            {DEMO_USERS.map(u => (
              <button key={u.role} onClick={() => { switchRole(u.role); setShowRoleSwitcher(false); navigate('/'); }}
                style={{
                  width: '100%', padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10,
                  background: user.role === u.role ? '#F0F4F8' : 'transparent',
                  border: 'none', cursor: 'pointer', textAlign: 'left',
                  borderBottom: '1px solid var(--border)',
                }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: u.avatarBg, color: u.avatarColor || '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, flexShrink: 0 }}>{u.avatar}</div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{u.name}</div>
                  <div style={{ fontSize: 10, color: roleColors[u.role], fontWeight: 500 }}>{u.role.replace('_', ' ').toUpperCase()}</div>
                </div>
                {user.role === u.role && <Zap size={12} color={roleColors[u.role]} style={{ marginLeft: 'auto' }} />}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Notifications */}
      <div style={{ position: 'relative' }}>
        <button className="btn btn-ghost btn-icon" onClick={() => { setShowNotif(!showNotif); setShowProfile(false); setShowRoleSwitcher(false); }}
          style={{ position: 'relative' }}>
          <Bell size={18} />
          {unread > 0 && (
            <span style={{
              position: 'absolute', top: 5, right: 5,
              width: 8, height: 8, borderRadius: '50%',
              background: 'var(--danger)', border: '2px solid #fff',
            }} />
          )}
        </button>
        {showNotif && (
          <div style={{
            position: 'absolute', top: '100%', right: 0, marginTop: 6,
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', width: 340, zIndex: 200,
            boxShadow: 'var(--shadow-lg)', maxHeight: 420, overflowY: 'auto',
          }}>
            <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, fontSize: 14 }}>Notifications</span>
              <span style={{ background: '#FEE2E2', color: '#991B1B', borderRadius: 99, padding: '1px 8px', fontSize: 11, fontWeight: 600 }}>{unread} new</span>
            </div>
            {notifications.map(n => (
              <div key={n.id} style={{
                padding: '12px 16px', borderBottom: '1px solid var(--border)',
                background: n.read ? 'transparent' : '#F8FAFF',
                cursor: 'pointer',
              }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: 8, flexShrink: 0,
                    background: n.type === 'emergency' ? '#FEE2E2' : n.type === 'pharmacy' ? '#CFFAFE' : n.type === 'billing' ? '#D1FAE5' : '#EBF3FF',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
                  }}>
                    {n.type === 'emergency' ? '🚨' : n.type === 'appointment' ? '📅' : n.type === 'pharmacy' ? '💊' : n.type === 'billing' ? '💰' : n.type === 'lab' ? '🧪' : '🏥'}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-primary)' }}>{n.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2, lineHeight: 1.4 }}>{n.message}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>{n.time}</div>
                  </div>
                  {!n.read && <div style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--primary)', marginTop: 4, flexShrink: 0 }} />}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Profile */}
      <div style={{ position: 'relative' }}>
        <button onClick={() => { setShowProfile(!showProfile); setShowNotif(false); setShowRoleSwitcher(false); }}
          style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'transparent', cursor: 'pointer' }}>
          <div style={{
            width: 28, height: 28, borderRadius: '50%',
            background: user.avatarBg, color: user.avatarColor || '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 700, flexShrink: 0,
          }}>{user.avatar}</div>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', maxWidth: 100, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{user.name.split(' ')[0]}</span>
          <ChevronDown size={14} color="var(--text-muted)" />
        </button>
        {showProfile && (
          <div style={{
            position: 'absolute', top: '100%', right: 0, marginTop: 6,
            background: 'var(--bg-card)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-lg)', width: 200, zIndex: 200,
            boxShadow: 'var(--shadow-lg)', overflow: 'hidden',
          }}>
            <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{user.name}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{user.email}</div>
            </div>
            <button className="btn btn-ghost" onClick={handleProfileSettings} style={{ width: '100%', justifyContent: 'flex-start', borderRadius: 0, padding: '10px 16px' }}>
              <User size={14} />Profile Settings
            </button>
            <button className="btn btn-ghost" onClick={handlePreferences} style={{ width: '100%', justifyContent: 'flex-start', borderRadius: 0, padding: '10px 16px' }}>
              <Settings size={14} />Preferences
            </button>
            <div style={{ borderTop: '1px solid var(--border)' }}>
              <button className="btn btn-ghost" onClick={handleLogout} style={{ width: '100%', justifyContent: 'flex-start', borderRadius: 0, padding: '10px 16px', color: 'var(--danger)' }}>
                <LogOut size={14} />Sign Out
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
