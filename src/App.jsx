import { useState } from 'react';
import Navbar from './components/Navbar';
import { Login, Register } from './components/Auth';
import {
  StudentDashboard,
  TutorDashboard,
  AdminDashboard,
  MyBookings,
  PendingRequests,
  AcceptedSessions
} from './components/Dashboards';
import { SearchTutor, TutorProfile } from './components/SearchTutor';
import Messaging from './components/Messaging';
import { BookingModal, PaymentModal, FeedbackModal, AvailabilityModal } from './components/BookingModal';
import './App.css';

function Home({ setView }) {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '60px 20px' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>Find & Book University Peer Tutors</h1>
      <p style={{ color: '#64748b', maxWidth: '600px', margin: '0 auto 30px' }}>
        A centralized web platform providing verified tutor selection, online session bookings, secure messaging, and structured academic feedback.
      </p>
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <button className="btn-primary" style={{ padding: '12px 24px', fontSize: '1rem', cursor: 'pointer', borderRadius: '8px' }} onClick={() => setView('search')}>
          Search Tutors
        </button>
        <button style={{ padding: '12px 24px', fontSize: '1rem', cursor: 'pointer', borderRadius: '8px', border: '1px solid #cbd5e1', background: 'white' }} onClick={() => setView('register')}>
          Join as Tutor
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [currentView, setView] = useState('home');
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedTutor, setSelectedTutor] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  return (
    <div>
      <Navbar
        setView={setView}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
      />

      {currentView === 'home' && <Home setView={setView} />}
      {currentView === 'login' && <Login setView={setView} setCurrentUser={setCurrentUser} />}
      {currentView === 'register' && <Register setView={setView} />}

      {/* Dashboards & Specific Views */}
      {currentView === 'student-dashboard' && <StudentDashboard setView={setView} openModal={setActiveModal} />}
      {currentView === 'tutor-dashboard' && <TutorDashboard setView={setView} openModal={setActiveModal} />}
      {currentView === 'admin-dashboard' && <AdminDashboard />}

      {currentView === 'my-bookings' && <MyBookings openModal={setActiveModal} />}
      {currentView === 'pending-requests' && <PendingRequests setView={setView} />}
      {currentView === 'accepted-sessions' && <AcceptedSessions setView={setView} />}

      {currentView === 'search' && <SearchTutor setSelectedTutor={setSelectedTutor} setView={setView} />}
      {currentView === 'tutor-profile' && <TutorProfile tutor={selectedTutor} openModal={setActiveModal} />}
      {currentView === 'messaging' && <Messaging />}

      {/* Modal Overlays */}
      {activeModal === 'booking' && <BookingModal closeModal={() => setActiveModal(null)} />}
      {activeModal === 'payment' && <PaymentModal closeModal={() => setActiveModal(null)} />}
      {activeModal === 'feedback' && <FeedbackModal closeModal={() => setActiveModal(null)} />}
      {activeModal === 'availability' && <AvailabilityModal closeModal={() => setActiveModal(null)} />}
    </div>
  );
}