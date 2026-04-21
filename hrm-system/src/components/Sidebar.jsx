import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const modules = [
  { path: '/doctors', label: 'Doctors', icon: 'doctor' },
  { path: '/patients', label: 'Patients', icon: 'patient' },
  { path: '/rooms', label: 'Rooms', icon: 'room' },
  { path: '/appointments', label: 'Appointments', icon: 'appointment' },
  { path: '/chat', label: 'Chat', icon: 'chat' },
];

const icons = {
  doctor: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
    </svg>
  ),
  patient: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.25 15 15 0 002.625.25M15 19.128v-.003c0-1.113-.67-2.11-1.71-2.59a9.09 9.09 0 01-2.128-5.06c-.387-1.02-.516-2.108-.376-3.18.153-1.168.772-2.243 1.767-2.966l.554-.636a8 8 0 012.127-1.18A15.88 15.88 0 0121.45 7.6a9.16 9.16 0 01-1.062 4.32m-2.42.636a8 8 0 01-2.127 1.18m-5.18 3.558c.14-.91.01-2.16-.376-3.18a9.09 9.09 0 01-2.128-5.06A9.38 9.38 0 007.5 6.75a15 15 0 002.625-.25v-.003c0 1.113.67 2.11 1.71 2.59a9.09 9.09 0 012.128 5.06c.387 1.02.516 2.108.376 3.18-.153 1.168-.772 2.243-1.767 2.966l-.554.636a8 8 0 01-2.127 1.18" />
    </svg>
  ),
  room: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h1.666m-16.332 0h11.98m0 0h3.998m0 0h5.99m-5.99 0H14.66m0 0h5.98m-5.98 0H10.33m0 0h3.998M5.25 9.75h11.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6.75v9.75a2.25 2.25 0 002.25 2.25z" />
    </svg>
  ),
  appointment: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 015.25 21h13.5A2.25 2.25 0 0121 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-6h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15zm0 2.25h.008v.008H16.5v-.008z" />
    </svg>
  ),
  chat: (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h4.5m-4.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h.375c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H8.25c-.621 0-1.159.504-1.118 1.124a17.899 17.899 0 003.213 9.193c.156.863.59 1.625 1.272 1.875l.927-.464m5.727-4.424a23.19 23.19 0 00-.927.464M14.75 9c-.53 1.692-1.415 3.175-2.627 4.45m0 0l-.927.464m-.927-.464a23.222 23.222 0 01-2.627-4.45" />
    </svg>
  ),
};

export function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v.375M6 7.5h.008v.008H6V7.5zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM20.25 7.5h.008v.008h-.008V7.5zm0 2.25h.008v.008h-.008V9.75zm0 2.25h.008v.008h-.008v-.008zm-2.25 1.5h.008v.008h-.008v-.008zm0-2.25h.008v.008h-.008v-.008zm-2.25 2.25h.008v.008h-.008v-.008zm0-2.25h.008v.008h-.008v-.008zM6.75 7.5h.008v.008H6.75V7.5zm0 2.25h.008v.008H6.75V9.75z" />
          </svg>
          <span>HRM System</span>
        </div>
        <nav className="sidebar-nav">
          {modules.map((mod) => (
            <NavLink
              key={mod.path}
              to={mod.path}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'nav-item-active' : ''}`
              }
              onClick={onClose}
            >
              {icons[mod.icon]}
              <span>{mod.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}