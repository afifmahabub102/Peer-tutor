

export function BookingModal({ closeModal }) {
    const handleBooking = (e) => {
        e.preventDefault();
        alert("Session Booked Successfully");
        closeModal();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3 style={{ marginBottom: '15px' }}>Book Tutoring Session</h3>
                <form onSubmit={handleBooking}>
                    <div className="form-group"><label>Date</label><input type="date" required /></div>
                    <div className="form-group"><label>Time</label><input type="time" required /></div>
                    <div className="form-group">
                        <label>Mode</label>
                        <select><option>Online</option><option>In-person</option></select>
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}>Book Now</button>
                    <button type="button" onClick={closeModal} style={{ width: '100%', padding: '10px', marginTop: '5px', border: 'none', background: 'none', cursor: 'pointer' }}>Cancel</button>
                </form>
            </div>
        </div>
    );
}

export function PaymentModal({ closeModal }) {
    const handlePayment = (e) => {
        e.preventDefault();
        alert("Payment Successful");
        closeModal();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3 style={{ marginBottom: '15px' }}>Make Payment</h3>
                <form onSubmit={handlePayment}>
                    <div className="form-group">
                        <label>Payment Method</label>
                        <select><option>Online Payment (Card / bKash / Nagad)</option><option>Cash / In-person</option></select>
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}>Pay Now</button>
                    <button type="button" onClick={closeModal} style={{ width: '100%', padding: '10px', marginTop: '5px', border: 'none', background: 'none', cursor: 'pointer' }}>Cancel</button>
                </form>
            </div>
        </div>
    );
}

export function FeedbackModal({ closeModal }) {
    const handleFeedback = (e) => {
        e.preventDefault();
        alert("Thank you for your feedback.");
        closeModal();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3 style={{ marginBottom: '15px' }}>Submit Feedback</h3>
                <form onSubmit={handleFeedback}>
                    <div className="form-group">
                        <label>Rating</label>
                        <select><option>★★★★★ (5/5)</option><option>★★★★☆ (4/5)</option><option>★★★☆☆ (3/5)</option></select>
                    </div>
                    <div className="form-group"><label>Comments</label><textarea rows="3"></textarea></div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}>Submit</button>
                    <button type="button" onClick={closeModal} style={{ width: '100%', padding: '10px', marginTop: '5px', border: 'none', background: 'none', cursor: 'pointer' }}>Cancel</button>
                </form>
            </div>
        </div>
    );
}

export function AvailabilityModal({ closeModal }) {
    const handleUpdate = (e) => {
        e.preventDefault();
        alert("Availability Updated Successfully");
        closeModal();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3 style={{ marginBottom: '15px' }}>Update Availability Schedule</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label>Available Days</label>
                        <input type="text" defaultValue="Mon, Wed, Fri" required />
                    </div>
                    <div className="form-group">
                        <label>Time Slot</label>
                        <input type="text" defaultValue="04:00 PM - 07:00 PM" required />
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}>Save Changes</button>
                    <button type="button" onClick={closeModal} style={{ width: '100%', padding: '10px', marginTop: '5px', border: 'none', background: 'none', cursor: 'pointer' }}>Cancel</button>
                </form>
            </div>
        </div>
    );
}