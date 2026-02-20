import React from 'react';
import { Minus, Plus, Trash2, CreditCard } from 'lucide-react';

const Invoice = ({ cart, onRemove, onUpdateQuantity }) => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    return (
        <div className="glass" style={{
            background: 'var(--card-dark)',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            borderLeft: '1px solid var(--border-color)'
        }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)' }}>
                <h2 style={{ fontSize: '20px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    Current Invoice
                    <span style={{
                        fontSize: '12px',
                        background: 'var(--neon-green)',
                        color: 'black',
                        padding: '2px 8px',
                        borderRadius: '10px'
                    }}>
                        {cart.reduce((s, i) => s + i.quantity, 0)} items
                    </span>
                </h2>
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {cart.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-dim)' }}>
                        Your cart is empty
                    </div>
                ) : (
                    cart.map(item => (
                        <div key={item.id} className="neon-border" style={{
                            borderRadius: '12px',
                            padding: '12px',
                            background: 'rgba(255,255,255,0.02)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontWeight: '500' }}>{item.name}</span>
                                <span className="neon-text">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: '#222', padding: '4px', borderRadius: '8px' }}>
                                    <button
                                        onClick={() => onUpdateQuantity(item.id, -1)}
                                        style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '2px' }}
                                    >
                                        <Minus size={14} />
                                    </button>
                                    <span style={{ minWidth: '20px', textAlign: 'center', fontSize: '14px' }}>{item.quantity}</span>
                                    <button
                                        onClick={() => onUpdateQuantity(item.id, 1)}
                                        style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '2px' }}
                                    >
                                        <Plus size={14} />
                                    </button>
                                </div>
                                <button
                                    onClick={() => onRemove(item.id)}
                                    style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            <div style={{ padding: '24px', background: 'rgba(0,0,0,0.3)', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-dim)' }}>
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-dim)' }}>
                    <span>Tax (8%)</span>
                    <span>${tax.toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '24px', fontWeight: 'bold', marginTop: '8px' }}>
                    <span>Total</span>
                    <span className="neon-text">${total.toFixed(2)}</span>
                </div>

                <button
                    className="neon-btn"
                    style={{
                        marginTop: '16px',
                        fontSize: '18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '12px'
                    }}
                    disabled={cart.length === 0}
                >
                    <CreditCard size={20} />
                    PAY NOW
                </button>
            </div>
        </div>
    );
};

export default Invoice;
