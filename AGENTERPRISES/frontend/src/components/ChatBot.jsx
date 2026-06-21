import { useState, useEffect, useRef } from 'react'

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hello! I'm AgSolar Assistant. How can I help you with solar solutions today?" }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  useEffect(() => {
    const handleEscape = (e) => { if (e.key === 'Escape' && open) setOpen(false) }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [open])

  const sendToBackend = async (userMessage) => {
    setIsLoading(true)
    console.log('📤 Sending message:', userMessage);

    try {
      const response = await fetch('http://localhost:5000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: userMessage
        })
      })

      console.log('📡 Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ HTTP Error:', response.status, errorText);
        throw new Error(`HTTP Error: ${response.status} - ${errorText}`)
      }

      const data = await response.json()
      console.log('✅ Backend Response:', data);

      // Get the reply from backend
      const botReply = data.reply || "I'd love to help! Please call us at +91 7011669314 for detailed assistance."
      
      setMessages(prev => [
        ...prev,
        {
          from: 'bot',
          text: botReply
        }
      ])
    } catch (error) {
      console.error('❌ Backend Error Details:', error)
      
      // Simple fallback - NO detailed responses here
      const fallbackMessage = "I'm having trouble connecting to my knowledge base. Please contact us directly at +91 7011669314 or agsolarsolutions008@gmail.com for immediate assistance."
      
      setMessages(prev => [
        ...prev,
        {
          from: 'bot',
          text: fallbackMessage
        }
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const send = async () => {
    if (!input.trim() || isLoading) return
    const userMsg = input.trim()
    setMessages(prev => [...prev, { from: 'user', text: userMsg }])
    setInput('')
    await sendToBackend(userMsg)
  }

  return (
    <>
      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0% { opacity: 0.3; } 50% { opacity: 1; } 100% { opacity: 0.3; } }
        .pulse { animation: pulse 1.5s infinite; }
        .chat-messages::-webkit-scrollbar { width: 4px; }
        .chat-messages::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); }
        .chat-messages::-webkit-scrollbar-thumb { background: #F97316; border-radius: 4px; }
        .quick-btn {
          transition: all 0.2s ease;
          background: #222;
          color: #F97316;
          border: 1px solid #F97316;
          border-radius: 20px;
          cursor: pointer;
          font-size: 11px;
          font-weight: 500;
          padding: 6px 12px;
          white-space: nowrap;
        }
        .quick-btn:hover {
          background: #F97316;
          color: white;
          transform: scale(1.05);
        }
        .message-bubble {
          animation: fadeUp 0.3s ease;
        }
        .message-bubble span {
          white-space: pre-wrap;
          word-wrap: break-word;
        }
      `}</style>

      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Chat with us"
        style={{
          position: 'fixed',
          bottom: 'clamp(16px, 4vw, 28px)',
          right: 'clamp(16px, 4vw, 28px)',
          width: 'clamp(50px, 12vw, 60px)',
          height: 'clamp(50px, 12vw, 60px)',
          borderRadius: '50%',
          background: '#F97316',
          border: 'none',
          cursor: 'pointer',
          color: 'white',
          fontSize: 'clamp(20px, 5vw, 24px)',
          zIndex: 9999,
          boxShadow: '0 4px 20px rgba(249,115,22,0.4)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.boxShadow = '0 6px 25px rgba(249,115,22,0.6)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(249,115,22,0.4)' }}
      >
        {open ? '✕' : '☀️'}
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div onClick={() => setOpen(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 9997 }} />

          {/* Chat window */}
          <div style={{
            position: 'fixed',
            bottom: 'clamp(80px, 15vw, 100px)',
            right: 'clamp(16px, 4vw, 28px)',
            left: 'clamp(16px, 4vw, auto)',
            width: 'min(400px, calc(100vw - 32px))',
            height: 'min(580px, calc(100vh - 120px))',
            background: '#111',
            borderRadius: 'clamp(12px, 3vw, 16px)',
            display: 'flex', flexDirection: 'column',
            overflow: 'hidden',
            zIndex: 9998,
            boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
            border: '1px solid rgba(255,255,255,0.1)',
            animation: 'fadeUp 0.3s ease',
          }}>

            {/* Header */}
            <div style={{
              background: '#F97316',
              padding: 'clamp(10px, 3vw, 12px)',
              color: 'white',
              fontWeight: 'bold',
              fontSize: 'clamp(14px, 3.5vw, 16px)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span>AgSolar Assistant {isLoading && ' (Typing...)'}</span>
              <button onClick={() => setOpen(false)} style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '18px', cursor: 'pointer', padding: '4px 8px' }}>✕</button>
            </div>

            {/* Messages */}
            <div className="chat-messages" style={{ flex: 1, padding: 'clamp(10px, 3vw, 12px)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {messages.map((msg, i) => (
                <div key={i} className="message-bubble" style={{ 
                  textAlign: msg.from === 'user' ? 'right' : 'left', 
                  maxWidth: '85%', 
                  alignSelf: msg.from === 'user' ? 'flex-end' : 'flex-start',
                  width: '100%'
                }}>
                  <span style={{
                    display: 'inline-block',
                    padding: '10px 14px',
                    borderRadius: '12px',
                    background: msg.from === 'user' ? '#F97316' : '#333',
                    color: 'white',
                    fontSize: 'clamp(12px, 3vw, 13px)',
                    lineHeight: 1.6,
                    wordBreak: 'break-word',
                    whiteSpace: 'pre-wrap',
                    maxWidth: '100%',
                    overflowWrap: 'break-word',
                  }}>
                    {msg.text}
                  </span>
                </div>
              ))}
              {isLoading && (
                <div style={{ textAlign: 'left' }}>
                  <span style={{ display: 'inline-block', padding: '10px 14px', borderRadius: '12px', background: '#333', color: 'white', fontSize: '13px' }}>
                    <span className="pulse">Typing...</span>
                  </span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick buttons */}
            <div style={{ padding: '8px 10px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['What is Solar?', 'Price', 'Subsidy', 'Installation', 'Maintenance', 'Warranty', 'Contact'].map(q => (
                <button key={q}
                  className="quick-btn"
                  onClick={() => { if (isLoading) return; setMessages(prev => [...prev, { from: 'user', text: q }]); sendToBackend(q) }}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div style={{ display: 'flex', padding: '12px', gap: 10, background: '#111' }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
                placeholder="Ask about solar energy..."
                style={{ flex: 1, padding: '10px 12px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'white', fontSize: '14px', outline: 'none' }}
              />
              <button onClick={send} style={{ background: '#F97316', color: 'white', border: 'none', padding: '10px 14px', borderRadius: 10, cursor: 'pointer', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 48 }}>→</button>
            </div>

            {/* Quick contact */}
            <div style={{ padding: '8px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
              <a href="tel:+917011669314" style={{ color: '#F97316', textDecoration: 'none', fontSize: '12px', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                📞 Need immediate help? Call us
              </a>
            </div>
          </div>
        </>
      )}
    </>
  )
}