import { useState } from 'react';

export function StudentDashboard({ setView, openModal }) {
    return (
        <div className="container">
            <h2>Student Dashboard</h2>
            <div className="grid-cards">
                <div className="dashboard-card" onClick={() => setView('search')}>
                    <h3>Search Tutors</h3>
                    <p>Find tutors by subject, availability, and rating.</p>
                </div>
                <div className="dashboard-card" onClick={() => setView('my-bookings')}>
                    <h3>My Bookings</h3>
                    <p>Check scheduled and past tutoring sessions.</p>
                </div>
                <div className="dashboard-card" onClick={() => setView('messaging')}>
                    <h3>Messages</h3>
                    <p>Chat with your booked tutors.</p>
                </div>
                <div className="dashboard-card" onClick={() => openModal('payment')}>
                    <h3>Payments</h3>
                    <p>Manage and clear session payments.</p>
                </div>
                <div className="dashboard-card" onClick={() => openModal('feedback')}>
                    <h3>Feedback</h3>
                    <p>Submit reviews for completed sessions.</p>
                </div>
            </div>
        </div>
    );
}

export function MyBookings({ openModal }) {
    const bookings = [
        { id: 1, tutor: "Alex Johnson", subject: "Algorithms", date: "2026-03-15", time: "04:00 PM", status: "Approved" },
        { id: 2, tutor: "Sarah Khan", subject: "Database System", date: "2026-03-18", time: "02:00 PM", status: "Pending" }
    ];

    return (
        <div className="container">
            <h2>My Scheduled Bookings</h2>
            <div style={{ marginTop: '20px' }}>
                {bookings.map(b => (
                    <div key={b.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3>{b.subject} with {b.tutor}</h3>
                            <p style={{ color: '#64748b' }}>Date: {b.date} at {b.time}</p>
                            <p><strong>Status:</strong> <span style={{ color: b.status === 'Approved' ? '#16a34a' : '#d97706' }}>{b.status}</span></p>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button className="btn-primary" onClick={() => openModal('payment')}>Pay Now</button>
                            <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: 'white', cursor: 'pointer' }} onClick={() => openModal('feedback')}>Review</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

/* --- TUTOR DASHBOARD COMPONENTS --- */

export function TutorDashboard({ setView, openModal }) {
    return (
        <div className="container">
            <h2>Tutor Dashboard</h2>
            <div className="grid-cards">
                <div className="dashboard-card" onClick={() => setView('pending-requests')}>
                    <h3>Pending Requests</h3>
                    <p>Approve or reject student booking requests.</p>
                </div>
                <div className="dashboard-card" onClick={() => setView('accepted-sessions')}>
                    <h3>Accepted Sessions</h3>
                    <p>View upcoming sessions and mark status.</p>
                </div>
                <div className="dashboard-card" onClick={() => setView('messaging')}>
                    <h3>Messages</h3>
                    <p>Communicate directly with students.</p>
                </div>
                <div className="dashboard-card" onClick={() => openModal('availability')}>
                    <h3>Availability</h3>
                    <p>Update your available days and time slots.</p>
                </div>
            </div>
        </div>
    );
}

export function PendingRequests({ setView }) {
    const [requests, setRequests] = useState([
        { id: 1, student: "Jane Doe", subject: "Algorithms", date: "2026-03-16", time: "05:00 PM" },
        { id: 2, student: "Rahim Ahmed", subject: "Data Structures", date: "2026-03-17", time: "03:00 PM" }
    ]);

    const handleAction = (id, action) => {
        alert(`Request ${action}ed!`);
        setRequests(requests.filter(req => req.id !== id));
    };

    return (
        <div className="container">
            <h2>Pending Booking Requests</h2>
            <div style={{ marginTop: '20px' }}>
                {requests.length === 0 ? <p>No pending requests.</p> : requests.map(r => (
                    <div key={r.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3>Student: {r.student}</h3>
                            <p><strong>Subject:</strong> {r.subject}</p>
                            <p style={{ color: '#64748b' }}>Date: {r.date} at {r.time}</p>
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button className="btn-primary" style={{ backgroundColor: '#16a34a' }} onClick={() => handleAction(r.id, 'Accept')}>Accept</button>
                            <button style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', background: '#ef4444', color: 'white', cursor: 'pointer' }} onClick={() => handleAction(r.id, 'Reject')}>Reject</button>
                            <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid #cbd5e1', background: 'white', cursor: 'pointer' }} onClick={() => setView('messaging')}>Chat</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function AcceptedSessions({ setView }) {
    const sessions = [
        { id: 1, student: "John Smith", subject: "Database Systems", date: "2026-03-15", time: "02:00 PM", status: "Upcoming" }
    ];

    return (
        <div className="container">
            <h2>Accepted / Upcoming Sessions</h2>
            <div style={{ marginTop: '20px' }}>
                {sessions.map(s => (
                    <div key={s.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3>Session with {s.student}</h3>
                            <p><strong>Subject:</strong> {s.subject}</p>
                            <p style={{ color: '#64748b' }}>Time: {s.date} ({s.time})</p>
                        </div>
                        <div>
                            <button className="btn-primary" onClick={() => setView('messaging')}>Open Chat Workspace</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function AdminDashboard() {
    return (
        <div className="container">
            <h2>Admin Dashboard</h2>
            <div className="grid-cards">
                <div className="dashboard-card">
                    <h3>Approve Tutors</h3>
                    <p>Review and verify pending tutor applications.</p>
                </div>
                <div className="dashboard-card">
                    <h3>Manage Users</h3>
                    <p>Deactivate or manage student & tutor accounts.</p>
                </div>
                <div className="dashboard-card">
                    <h3>Disputes & Reports</h3>
                    <p>Handle reported issues and view system logs.</p>
                </div>
            </div>
        </div>
    );
}