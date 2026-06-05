import AppLayout from '../../components/layout/AppLayout';
import { useAuth } from '../../context/AuthContext';

export default function ProfilePage() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <AppLayout title="My Profile">
      <div style={{ maxWidth: 920, margin: '0 auto', padding: '24px 0' }}>
        <div style={{ display: 'grid', gap: 24 }}>
          <div style={{ padding: 24, borderRadius: 18, background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 12 }}>Profile Settings</div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>Update your account details and review your profile data.</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
              <div style={{ display: 'grid', gap: 10 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Name</label>
                <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>{user.name}</div>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Email</label>
                <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>{user.email}</div>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Role</label>
                <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>{user.role.replace('_', ' ').toUpperCase()}</div>
              </div>
              <div style={{ display: 'grid', gap: 10 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Hospital</label>
                <div style={{ padding: 14, borderRadius: 12, background: 'var(--bg-input)', border: '1px solid var(--border)' }}>{user.hospital || 'N/A'}</div>
              </div>
            </div>
          </div>
          <div style={{ padding: 24, borderRadius: 18, background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Account details</div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>
              This page is a placeholder for profile edits, password changes, and account preferences.
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
