import React, { useState } from 'react';
import AllListings from './pages/AllListings';
import Cart from './pages/Cart';

const INITIAL_PRODUCTS = [
    { id: 1, name: "Marek párek", price: 9300 },
    { id: 1, name: "Marek párek Pro", price: 11400 },
    { id: 1, name: "Marek párek Pro Max", price: 14500 },
    { id: 1, name: "Jirka sirka", price: 1000 },
    { id: 1, name: "Jirka sirka Pro", price: 2500 },
];

function App() {
    const [products] = useState(INITIAL_PRODUCTS);
    const [cart, setCart] = useState([]);
    const [currentPage, setCurrentPage] = useState('products');
    const [isFinished, setIsFinished] = useState(false)
    
    const handleCheckout = () => {
        setIsFinished(true);
    };

    if (isFinished) {
        return (
            <div className="vw-100 vh-100 d-flex justify-content-center align-items-center bg-white">
                <img
                    src="/JobApplicationPrank.jpeg"
                    className="img-fluid"
                    style={{ cursor: 'pointer', maxWidth: '100%' }}
                    onClick={() => { setIsFinished(false); setCurrentPage('products'); setCart([]); }}
                />
            </div>
        );
    }

    const addToCart = (product) => {
        setCart([...cart, { ...product, cartId: Date.now() }]);
    };

    const removeFromCart = (cartId) => {
        setCart(cart.filter(item => item.cartId !== cartId));
    };

    return (
        <div className="bg-light min-vh-100 d-flex flex-column">
            <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
                <div className="container">
                    <a
                        className="navbar-brand"
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            setCurrentPage('products');
                        }}
                    >
                        Kupto.cz
                    </a>
                    <div className="navbar-nav">
                        <button className={`nav-link btn btn-link ${currentPage === 'products' ? 'active' : ''}`}
                                onClick={() => setCurrentPage('products')}>Produkty
                        </button>
                        <button
                            className={`nav-link btn btn-link d-flex align-items-center ${currentPage === 'cart' ? 'active' : ''}`}
                            onClick={() => setCurrentPage('cart')}
                            style={{border: 'none', background: 'none'}}
                        >
                            <img
                                src="/ShoppingCart.png"
                                style={{width: '24px', height: '24px', marginRight: '8px'}}
                            />

                            Košík
                            <span className="badge bg-primary ms-2">{cart.length}</span>
                        </button>
                    </div>
                </div>
            </nav>

            <div className="container flex-grow-1">
                {currentPage === 'products' ? (
                    <AllListings products={products} onAdd={addToCart}/>
                ) : (
                    <Cart cart={cart} onRemove={removeFromCart} onCheckout={handleCheckout}/>
                )}
            </div>

            <footer className="bg-dark text-light py-4 mt-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-4 text-center text-md-start">
                            <h5 className="mb-1">Kupto.cz</h5>
                            <p className="text-muted small mb-0 text-white-50">Kup to, co potřebuješ.</p>
                        </div>
                        <div className="col-md-4 text-center my-3 my-md-0">
                            <span
                                className="text-muted small text-white-50">© 2026 Všechna práva vyhrazena</span>
                        </div>
                        <div className="col-md-4 text-center text-md-end">
                            <a href="#" className="text-light text-decoration-none me-3 small">Home</a>
                            <a href="#" className="text-light text-decoration-none small">Kontakty</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;