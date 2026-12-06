import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { ROUTES } from '@/shared/constants/routes';

/** Shows the current user's avatar and account actions. */
export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const initials = user?.name.split(' ').map((part) => part[0]).join('').slice(0, 2) ?? 'AJ';
  return <div className="profile-menu">
    <button type="button" className="profile-menu__avatar" onClick={() => setOpen((value) => !value)} aria-label="Open profile menu">{initials}</button>
    {open && <div className="profile-menu__popover"><strong>{user?.name}</strong><span>{user?.email}</span><button type="button" onClick={() => { signOut(); navigate(ROUTES.LOGIN); }}>Sign out</button></div>}
  </div>;
}
