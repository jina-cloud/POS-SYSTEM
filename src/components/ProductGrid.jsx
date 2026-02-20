import React, { useState } from 'react';
import { Plus, Info } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
    const [showStock, setShowStock] = useState(false);

    return (
        <div className="glass neon-border" style={{
            borderRadius: '16px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            position: 'relative',
            transition: 'var(--transition)',
            background: 'var(--card-dark)'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span style={{
                    fontSize: '12px',
                    color: 'var(--neon-green)',
                    background: 'var(--neon-green-dim)',
                    padding: '4px 8px',
                    borderRadius: '6px'
                }}>
                    {product.category}
                </span>
                <button
                    onClick={() => setShowStock(!showStock)}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-dim)',
                        cursor: 'pointer',
                        padding: '4px'
                    }}
                    title="Check Stock"
                >
                    <Info size={18} />
                </button>
            </div>

            <div>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>{product.name}</h3>
                <p className="neon-text" style={{ fontSize: '18px', fontWeight: 'bold' }}>
                    ${product.price.toFixed(2)}
                </p>
            </div>

            <button
                className="neon-btn"
                onClick={() => onAddToCart(product)}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    width: '100%'
                }}
            >
                <Plus size={18} />
                Add to Cart
            </button>

            {showStock && (
                <div className="glass" style={{
                    position: 'absolute',
                    bottom: '70px',
                    left: '16px',
                    right: '16px',
                    background: 'rgba(0,0,0,0.9)',
                    padding: '10px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    zIndex: 10,
                    textAlign: 'center'
                }}>
                    <p style={{ fontSize: '14px' }}>
                        Stock Level: <span className="neon-text" style={{ fontWeight: 'bold' }}>{product.stock} units</span>
                    </p>
                    <div style={{
                        width: '100%',
                        height: '4px',
                        background: '#222',
                        borderRadius: '2px',
                        marginTop: '8px',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            width: `${Math.min(100, (product.stock / 50) * 100)}%`,
                            height: '100%',
                            background: 'var(--neon-green)'
                        }}></div>
                    </div>
                </div>
            )}
        </div>
    );
};

const ProductGrid = ({ products, onAddToCart }) => {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '20px',
            paddingBottom: '20px'
        }}>
            {products.map(product => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
            {products.length === 0 && (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '100px', color: 'var(--text-dim)' }}>
                    No products found matching your search.
                </div>
            )}
        </div>
    );
};

export default ProductGrid;
