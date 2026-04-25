import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, Clock, CheckCircle } from 'lucide-react';
import Brand from '../components/ui/Brand';

const INFO = [
  { Icon: Mail,  title: 'Email Us',     value: 'support@kashcvbuilder.com', sub: 'We reply within 24 hours'  },
  { Icon: Phone, title: 'Call Us',      value: '+1 (555) 123-4567',         sub: 'Mon-Fri, 9am-6pm EST'      },
  { Icon: MapPin,title: 'Our Office',   value: 'San Francisco, CA',         sub: 'United States'              },
  { Icon: Clock, title: 'Support Hours',value: '24/7 Online Support',       sub: 'Always here to help'        },
];

export default function ContactPage() {
  const navigate = useNavigate();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));

  const inp = {
    width: '100%', padding: '10px 14px', borderRadius: 10,
    border: '1px solid #E5E7EB', fontSize: 14, outline: 'none',
    boxSizing: 'border-box', fontFamily: 'inherit', color: '#111',
  };

  return (
    <div style={{ fontFamily: "'Inter',sans-serif", background: '#F5F6FA', minHeight: '100vh' }}>

      {/* Navbar */}
      <header style={{ background: 'white', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 50, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Brand size="md" linkTo="/" />
          <button
            onClick={() => navigate('/')}
            style={{ padding: '8px 16px', fontSize: 14, fontWeight: 600, color: '#374151', border: '1px solid #E5E7EB', borderRadius: 10, background: 'white', cursor: 'pointer' }}
          >
            Back to Home
          </button>
        </div>
      </header>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '64px 24px' }}>

        {/* Heading */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <h1 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 900, color: '#111', marginBottom: 12 }}>
            Contact Us
          </h1>
          <p style={{ fontSize: 17, color: '#6B7280', maxWidth: 500, margin: '0 auto', lineHeight: 1.7 }}>
            Have a question or need help? We are here for you. Reach out and we will get back to you within 24 hours.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 40 }}>

          {/* Contact info */}
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111', marginBottom: 28 }}>Get in touch</h2>
            {INFO.map(({ Icon, title, value, sub }, i) => (
              <div key={i} style={{ display: 'flex', gap: 16, marginBottom: 28 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={22} color="#2563EB" />
                </div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14, color: '#111', marginBottom: 3 }}>{title}</p>
                  <p style={{ fontSize: 14, color: '#374151', marginBottom: 2 }}>{value}</p>
                  <p style={{ fontSize: 12, color: '#9CA3AF' }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div style={{ background: 'white', borderRadius: 20, padding: 32, boxShadow: '0 4px 24px rgba(0,0,0,0.06)', border: '1px solid #F3F4F6' }}>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '48px 0' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                  <CheckCircle size={32} color="#059669" />
                </div>
                <h3 style={{ fontSize: 22, fontWeight: 800, color: '#111', marginBottom: 10 }}>Message Sent!</h3>
                <p style={{ color: '#6B7280', fontSize: 15, lineHeight: 1.6 }}>
                  Thank you for reaching out. We will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  style={{ marginTop: 24, padding: '10px 24px', fontSize: 14, fontWeight: 600, color: '#2563EB', border: '1px solid #BFDBFE', borderRadius: 10, background: '#EFF6FF', cursor: 'pointer' }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: '#111', marginBottom: 24 }}>Send a message</h2>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Your Name</label>
                  <input type="text" placeholder="John Doe" required value={form.name} onChange={set('name')} style={inp} />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Email Address</label>
                  <input type="email" placeholder="john@example.com" required value={form.email} onChange={set('email')} style={inp} />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Subject</label>
                  <input type="text" placeholder="How can we help?" required value={form.subject} onChange={set('subject')} style={inp} />
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>Message</label>
                  <textarea
                    placeholder="Tell us more about your question..."
                    required
                    rows={5}
                    value={form.message}
                    onChange={set('message')}
                    style={{ ...inp, resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  style={{ width: '100%', padding: 14, fontSize: 15, fontWeight: 700, color: 'white', border: 'none', borderRadius: 12, background: 'linear-gradient(135deg,#2563EB,#1E3A8A)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
                >
                  <Send size={16} /> Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
