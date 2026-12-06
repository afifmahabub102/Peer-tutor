import { useState } from 'react';

export function Login({ setView, setCurrentUser }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        alert("Login Successful");

        if (email.includes('admin')) {
            setCurrentUser({ name: 'System Admin', role: 'Admin', email });
            setView('admin-dashboard');
        } else if (email.includes('tutor')) {
            setCurrentUser({ name: 'Alex Johnson', role: 'Tutor', email });
            setView('tutor-dashboard');
        } else {
            setCurrentUser({ name: 'Jane Doe', role: 'Student', email });
            setView('student-dashboard');
        }
    };

    return (
        <div className="container" style={{ maxWidth: '400px' }}>
            <div className="card">
                <h2 style={{ marginBottom: '15px' }}>Login</h2>
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@university.edu" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px', cursor: 'pointer', borderRadius: '8px' }}>Login</button>
                </form>
                <p style={{ marginTop: '15px', fontSize: '0.9rem', textAlign: 'center' }}>
                    Don't have an account? <span style={{ color: '#2563EB', cursor: 'pointer' }} onClick={() => setView('register')}>Register Here</span>
                </p>
            </div>
        </div>
    );
}

export function Register({ setView }) {
    const [role, setRole] = useState('Student');

    const handleRegister = (e) => {
        e.preventDefault();
        alert("Registration Successful. Please Login.");
        setView('login');
    };

    return (
        <div className="container" style={{ maxWidth: '500px' }}>
            <div className="card">
                <h2 style={{ marginBottom: '15px' }}>Register</h2>
                <form onSubmit={handleRegister}>
                    <div className="form-group">
                        <label>Select Role</label>
                        <select value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="Student">Student</option>
                            <option value="Tutor">Tutor</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input type="text" required placeholder="John Doe" />
                    </div>
                    <div className="form-group">
                        <label>Student ID</label>
                        <input type="text" required placeholder="233014000" />
                    </div>
                    <div className="form-group">
                        <label>Department</label>
                        <input type="text" required placeholder="CSE" />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" required placeholder="user@university.edu" />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" required />
                    </div>

                    {role === 'Tutor' && (
                        <>
                            <div className="form-group">
                                <label>Subjects</label>
                                <input type="text" placeholder="Algorithms, Database, React" />
                            </div>
                            <div className="form-group">
                                <label>Experience</label>
                                <input type="text" placeholder="2 years peer teaching" />
                            </div>
                            <div className="form-group">
                                <label>Availability</label>
                                <input type="text" placeholder="Mon-Wed (4 PM - 6 PM)" />
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px', cursor: 'pointer', borderRadius: '8px' }}>Register</button>
                </form>
            </div>
        </div>
    );
}