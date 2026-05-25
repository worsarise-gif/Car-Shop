import React, { useState } from 'react';
import { X, CheckCircle, AlertTriangle, Loader, ShieldAlert } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CheckoutModal = ({ isOpen, onClose }) => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    authority: 'direct',
    timeline: 'immediate',
    paymentMode: 'cash',
    customMessage: ''
  });

  const [status, setStatus] = useState('idle'); // idle | loading | success | partial | error
  const [errorMsg, setErrorMsg] = useState('');
  const [leadId, setLeadId] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const formatPHP = (amount) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      setStatus('error');
      setErrorMsg('Full Name and Email Address are required.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    // Format BANT fields to fit strict n8n payload structure
    const authorityLabels = {
      direct: 'User is the direct decision-maker and buyer.',
      rep: 'User is researching options for someone else.'
    };

    const timelineLabels = {
      immediate: 'Immediate (Ready to buy within 24-48 hours).',
      month: 'Within this month.',
      research: 'Just researching / No firm timeline.'
    };

    const paymentModeLabels = {
      cash: 'Cash Purchase / Full Downpayment Ready.',
      finance: 'Applying for Financing / Loan Options.'
    };

    // Calculate budget statement
    const formattedBudget = `${formatPHP(cartTotal)} (Payment Method: ${paymentModeLabels[formData.paymentMode]})`;

    // Construct structured BANT string for message payload
    const cartTextList = cartItems
      .map((item) => `- ${item.quantity}x ${item.make} ${item.model} (${formatPHP(item.price * item.quantity)})`)
      .join('\n');

    const formattedMessage = `--- CART CONTENTS ---
${cartTextList}
Total Price: ${formatPHP(cartTotal)}

--- BUYER INTENT DETAILS ---
Authority: ${authorityLabels[formData.authority]}
Timeline: ${timelineLabels[formData.timeline]}
Payment Mode: ${paymentModeLabels[formData.paymentMode]}

--- CUSTOM BUYER MESSAGE ---
"${formData.customMessage || 'No additional comments.'}"`;

    // Build sanitization payload matching exactly the n8n webhook expectation
    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim() || 'Not provided',
      budget: formattedBudget,
      message: formattedMessage,
      source: 'Car Shop React App'
    };

    // Configure Webhook Target URL
    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL || 'http://localhost:5678/webhook/lead-capture';

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok) {
        if (data.note === 'partial_processing') {
          setStatus('partial');
          setLeadId(data.leadId || 'N/A');
          clearCart();
        } else {
          setStatus('success');
          setLeadId(data.leadId || 'N/A');
          clearCart();
        }
      } else {
        setStatus('error');
        setErrorMsg(data.details || data.error || 'Server validation failed.');
      }
    } catch (err) {
      console.error('API submission failed:', err);
      setStatus('error');
      setErrorMsg('Could not connect to lead server. Verify n8n webhook status.');
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 110,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      animation: 'fadeIn 0.2s ease-out forwards'
    }}>
      {/* Backdrop */}
      <div 
        onClick={status === 'loading' ? undefined : onClose}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(6px)'
        }}
      />

      {/* Dialog Body */}
      <div 
        className="animate-scale-up"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '560px',
          backgroundColor: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          boxShadow: 'var(--shadow-lg)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '90vh',
          zIndex: 10
        }}
      >
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>Submit Sales Inquiry</h3>
          <button 
            disabled={status === 'loading'}
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.25rem',
              borderRadius: '4px',
              opacity: status === 'loading' ? 0.5 : 1
            }}
            className="btn-secondary"
          >
            <X size={20} />
          </button>
        </div>

        {/* Dynamic view handler */}
        <div style={{ overflowY: 'auto', padding: '1.5rem' }}>
          {status === 'success' && (
            <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <CheckCircle size={64} color="#10B981" style={{ marginBottom: '1.5rem', display: 'inline-block' }} />
              <h4 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>Inquiry Submitted</h4>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                Thank you, <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>{formData.name}</span>. Your details have been processed. A LeadIQ sales specialist will contact you shortly.
              </p>
              <div style={{
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.75rem',
                fontSize: '0.85rem',
                fontFamily: 'monospace',
                color: 'var(--text-muted)',
                marginBottom: '2rem',
                display: 'inline-block'
              }}>
                Lead ID: <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>{leadId}</span>
              </div>
              <div>
                <button onClick={onClose} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Return to Inventory
                </button>
              </div>
            </div>
          )}

          {status === 'partial' && (
            <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <AlertTriangle size={64} color="#F59E0B" style={{ marginBottom: '1.5rem', display: 'inline-block' }} />
              <h4 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>Inquiry Received (Partial)</h4>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
                Thank you, <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>{formData.name}</span>. Your inquiry was successfully received by the lead engine, but some delivery alerts experienced secondary errors. Our staff will follow up.
              </p>
              <div style={{
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '0.75rem',
                fontSize: '0.85rem',
                fontFamily: 'monospace',
                color: 'var(--text-muted)',
                marginBottom: '2rem',
                display: 'inline-block'
              }}>
                Lead ID: <span style={{ color: 'var(--text-main)', fontWeight: '600' }}>{leadId}</span>
              </div>
              <div>
                <button onClick={onClose} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Return to Inventory
                </button>
              </div>
            </div>
          )}

          {(status === 'idle' || status === 'loading' || status === 'error') && (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {status === 'error' && (
                <div style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid var(--accent-color)',
                  borderRadius: '8px',
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  color: '#FCA5A5',
                  fontSize: '0.9rem'
                }}>
                  <ShieldAlert size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <strong style={{ display: 'block', marginBottom: '0.15rem' }}>Submission Failed</strong>
                    {errorMsg}
                  </div>
                </div>
              )}

              {/* Personal Details */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label htmlFor="name" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                    Full Name <span style={{ color: 'var(--accent-color)' }}>*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    disabled={status === 'loading'}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Juan Dela Cruz"
                    style={{
                      backgroundColor: 'var(--bg-main)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '0.75rem 1rem',
                      color: 'var(--text-main)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label htmlFor="email" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                    Email Address <span style={{ color: 'var(--accent-color)' }}>*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    disabled={status === 'loading'}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="juan@example.com"
                    style={{
                      backgroundColor: 'var(--bg-main)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '0.75rem 1rem',
                      color: 'var(--text-main)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.95rem',
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label htmlFor="phone" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  disabled={status === 'loading'}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+63 917 123 4567"
                  style={{
                    width: '100%',
                    backgroundColor: 'var(--bg-main)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '0.75rem 1rem',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.95rem',
                    outline: 'none'
                  }}
                />
              </div>

              {/* BANT Metrics */}
              <div style={{
                borderTop: '1px solid var(--border-color)',
                paddingTop: '1rem',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label htmlFor="authority" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                    Buying Authority
                  </label>
                  <select
                    id="authority"
                    name="authority"
                    disabled={status === 'loading'}
                    value={formData.authority}
                    onChange={handleChange}
                    style={{
                      backgroundColor: 'var(--bg-main)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '0.75rem 1rem',
                      color: 'var(--text-main)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="direct">Direct Buyer (Self)</option>
                    <option value="rep">Representative / Broker</option>
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label htmlFor="timeline" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                    Purchase Timeframe
                  </label>
                  <select
                    id="timeline"
                    name="timeline"
                    disabled={status === 'loading'}
                    value={formData.timeline}
                    onChange={handleChange}
                    style={{
                      backgroundColor: 'var(--bg-main)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '0.75rem 1rem',
                      color: 'var(--text-main)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="immediate">Immediate (Within 48h)</option>
                    <option value="month">Within this month</option>
                    <option value="research">Flexible / Researching</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <label htmlFor="paymentMode" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                    Preferred Payment Mode
                  </label>
                  <select
                    id="paymentMode"
                    name="paymentMode"
                    disabled={status === 'loading'}
                    value={formData.paymentMode}
                    onChange={handleChange}
                    style={{
                      backgroundColor: 'var(--bg-main)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      padding: '0.75rem 1rem',
                      color: 'var(--text-main)',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.95rem',
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="cash">Cash / Downpayment Ready</option>
                    <option value="finance">Bank Financing / Loan</option>
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', textAlign: 'right' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '500' }}>Inquiry Total:</span>
                  <span style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--accent-color)' }}>
                    {formatPHP(cartTotal)}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <label htmlFor="customMessage" style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)' }}>
                  Questions or Custom Comments
                </label>
                <textarea
                  id="customMessage"
                  name="customMessage"
                  disabled={status === 'loading'}
                  value={formData.customMessage}
                  onChange={handleChange}
                  placeholder="Request a specific delivery date, coordinate test drives, or ask about additional accessories..."
                  rows={3}
                  style={{
                    backgroundColor: 'var(--bg-main)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '0.75rem 1rem',
                    color: 'var(--text-main)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.95rem',
                    outline: 'none',
                    resize: 'none'
                  }}
                />
              </div>

              {/* Submit Buttons */}
              <div style={{
                display: 'flex',
                gap: '1rem',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '1.25rem',
                marginTop: '0.5rem'
              }}>
                <button
                  type="button"
                  onClick={onClose}
                  disabled={status === 'loading'}
                  className="btn-secondary"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary"
                  style={{ flex: 2, justifyContent: 'center' }}
                >
                  {status === 'loading' ? (
                    <>
                      <Loader size={18} className="animate-spin" style={{ animation: 'spin 1s linear infinite' }} />
                      Processing Lead...
                    </>
                  ) : (
                    'Submit Sales Lead'
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
      
      {/* Dynamic inline styles for rotating loaders */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default CheckoutModal;
