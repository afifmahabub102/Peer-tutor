import { useState } from 'react';

const mockTutors = [
    { id: 1, name: "Alex Johnson", subject: "Algorithms & Data Structures", rating: 4.8, availability: "Mon/Wed", mode: "Online", exp: "2 Years" },
    { id: 2, name: "Sarah Khan", subject: "Database Management System", rating: 4.9, availability: "Tue/Thu", mode: "In-person", exp: "1.5 Years" },
];

export function SearchTutor({ setSelectedTutor, setView }) {
    const [filterSubject, setFilterSubject] = useState('');

    const filtered = mockTutors.filter(t => t.subject.toLowerCase().includes(filterSubject.toLowerCase()));

    return (
        <div className="container">
            <h2>Search Tutors</h2>
            <div className="card" style={{ display: 'flex', gap: '15px' }}>
                <input
                    type="text"
                    placeholder="Search by Subject..."
                    style={{ flexGrow: 1, padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
                    value={filterSubject}
                    onChange={(e) => setFilterSubject(e.target.value)}
                />
            </div>

            <div className="grid-cards">
                {filtered.map(tutor => (
                    <div key={tutor.id} className="card">
                        <h3>{tutor.name}</h3>
                        <p><strong>Subject:</strong> {tutor.subject}</p>
                        <p><strong>Rating:</strong> ★ {tutor.rating}</p>
                        <p><strong>Availability:</strong> {tutor.availability}</p>
                        <button
                            className="btn-primary"
                            style={{ marginTop: '15px', width: '100%', padding: '8px', cursor: 'pointer', borderRadius: '8px' }}
                            onClick={() => { setSelectedTutor(tutor); setView('tutor-profile'); }}
                        >
                            View Profile
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function TutorProfile({ tutor, openModal }) {
    if (!tutor) return <div className="container">No Tutor Selected.</div>;

    return (
        <div className="container" style={{ maxWidth: '600px' }}>
            <div className="card">
                <h2>{tutor.name}</h2>
                <hr style={{ margin: '15px 0' }} />
                <p style={{ marginBottom: '8px' }}><strong>Subjects:</strong> {tutor.subject}</p>
                <p style={{ marginBottom: '8px' }}><strong>Experience:</strong> {tutor.exp}</p>
                <p style={{ marginBottom: '8px' }}><strong>Availability:</strong> {tutor.availability}</p>
                <p style={{ marginBottom: '8px' }}><strong>Mode:</strong> {tutor.mode}</p>
                <p style={{ marginBottom: '8px' }}><strong>Rating:</strong> ★ {tutor.rating}</p>
                <button
                    className="btn-primary"
                    style={{ marginTop: '20px', padding: '10px 20px', width: '100%', cursor: 'pointer', borderRadius: '8px' }}
                    onClick={() => openModal('booking')}
                >
                    Book Session
                </button>
            </div>
        </div>
    );
}