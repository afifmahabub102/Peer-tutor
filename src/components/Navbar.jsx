
export default function Navbar({ setView, currentUser, setCurrentUser }) {
    return (
        <nav className="navbar">
            <div className="nav-logo" style={{ cursor: 'pointer' }} onClick={() => setView('home')}>
                PeerTutor System
            </div>
            <div className="nav-links">
                <button onClick={() => setView('home')}>Home</button>
                <button onClick={() => setView('search')}>Search Tutors</button>

                {!currentUser ? (
                    <>
                        <button onClick={() => setView('login')}>Login</button>
                        <button className="primary" onClick={() => setView('register')}>Register</button>
                    </>
                ) : (
                    <>
                        {currentUser.role === 'Student' && <button onClick={() => setView('student-dashboard')}>Dashboard</button>}
                        {currentUser.role === 'Tutor' && <button onClick={() => setView('tutor-dashboard')}>Dashboard</button>}
                        {currentUser.role === 'Admin' && <button onClick={() => setView('admin-dashboard')}>Admin Panel</button>}
                        <button onClick={() => setView('messaging')}>Messages</button>
                        <button className="primary" onClick={() => { setCurrentUser(null); setView('home'); }}>Logout</button>
                    </>
                )}
            </div>
        </nav>
    );
}