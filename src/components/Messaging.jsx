import { useState } from 'react';

export default function Messaging() {
    const [messages, setMessages] = useState([
        { sender: 'Tutor', text: 'Hello! Are we meeting online for the algorithms review?' }
    ]);
    const [text, setText] = useState('');

    const handleSend = () => {
        if (!text.trim()) return;
        setMessages([...messages, { sender: 'Student', text }]);
        setText('');
    };

    return (
        <div className="container">
            <h2>Messaging (Secure Chat)</h2>
            <div className="chat-container">
                <div className="chat-sidebar">
                    <div className="chat-user-item active">Alex Johnson (Tutor)</div>
                </div>
                <div className="chat-main">
                    <div className="chat-messages">
                        {messages.map((m, idx) => (
                            <div key={idx} className={`message-bubble ${m.sender === 'Student' ? 'sent' : 'received'}`}>
                                {m.text}
                            </div>
                        ))}
                    </div>
                    <div className="chat-input">
                        <input
                            type="text"
                            placeholder="Type message..."
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                        <button className="btn-primary" style={{ padding: '0 20px', borderRadius: '8px', cursor: 'pointer' }} onClick={handleSend}>Send</button>
                    </div>
                </div>
            </div>
        </div>
    );
}