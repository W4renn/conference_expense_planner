import { useState } from 'react';
import './App.css';
import LandingPage from './Components/LandingPage';
import Venue from './Components/Venue';
import AddsOn from './Components/AddsOn';
import Meals from './Components/Meal';

import img1 from './assets/conference room.jpg';
import img2 from './assets/auditorium.jpg';
import img3 from './assets/mini hall.jpg';
import img4 from './assets/open garden.jpg';
import img5 from './assets/small meeting room.jpg';
import img6 from './assets/projector.jpg';
import img7 from './assets/speaker.jpg';
import img8 from './assets/microphone.jpg';
import img9 from './assets/whiteboard.jpg';
import img10 from './assets/signage.jpg';
import img11 from './assets/bread juice.jpg';
import img12 from './assets/rice veggies dessert.jpg';
import img13 from './assets/full filipino.jpg';
import img14 from './assets/eve light meal.jpg';

function App() {
  const [showProduct, setShowProduct] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [activeTab, setActiveTab] = useState<'venue' | 'addons' | 'meals'>('venue');

  const [products, setProducts] = useState([
    { id: 1, title: 'Conference Room', imgURL: img1, price: 1000, quantity: 0, category: 'venue', description: '(Capacity: 15)' },
    { id: 2, title: 'Auditorium', imgURL: img2, price: 1500, quantity: 0, category: 'venue', description: '(Capacity: 300)' },
    { id: 3, title: 'Mini Hall', imgURL: img3, price: 1200, quantity: 0, category: 'venue', description: '(Capacity: 50)' },
    { id: 4, title: 'Open Garden', imgURL: img4, price: 1800, quantity: 0, category: 'venue', description: '(Capacity: 100)' },
    { id: 5, title: 'Small Meeting Room', imgURL: img5, price: 1800, quantity: 0, category: 'venue', description: '(Capacity: 4)' },
    { id: 6, title: 'Projectors', imgURL: img6, price: 300, quantity: 0, category: 'addons', description: 'High-quality digital projectors' },
    { id: 7, title: 'Speakers', imgURL: img7, price: 200, quantity: 0, category: 'addons', description: 'High-quality surround sound speakers' },
    { id: 8, title: 'Whiteboards', imgURL: img9, price: 100, quantity: 0, category: 'addons', description: 'Large quality whiteboards' },
    { id: 9, title: 'Microphones', imgURL: img8, price: 150, quantity: 0, category: 'addons', description: 'Wireless microphones' },
    { id: 10, title: 'Signage', imgURL: img10, price: 150, quantity: 0, category: 'addons', description: 'Custom sinages' },
    { id: 11, title: 'Breakfast', imgURL: img11, price: 50, quantity: 0, category: 'meals', description: 'Bread + Juice' },
    { id: 12, title: 'High Tea', imgURL: img12, price: 120, quantity: 0, category: 'meals', description: 'Rice + Veggies + Dessert' },
    { id: 13, title: 'Lunch', imgURL: img13, price: 200, quantity: 0, category: 'meals', description: 'Full Filipino meal' },
    { id: 14, title: 'Dinner', imgURL: img14, price: 180, quantity: 0, category: 'meals', description: 'Evening light meal' },
  ]);

  const handleAdd = (id: number) => {
    setProducts(prev =>
      prev.map(p => p.id === id ? { ...p, quantity: p.quantity + 1 } : p)
    );
  };

  const handleMinus = (id: number) => {
    setProducts(prev =>
      prev.map(p => (p.id === id && p.quantity > 0) ? { ...p, quantity: p.quantity - 1 } : p)
    );
  };

  const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const filteredProducts = products.filter(p => p.category === activeTab);

  return (
    <>
      {showProduct ? (
        <>
          <header className="navbar">
            <div className="navbar-left">
              <h1>Conference Expense Planner</h1>
            </div>
            <nav className="navbar-right">
              <button onClick={() => setActiveTab('venue')} className={activeTab === 'venue' ? 'active' : ''}>Venue</button>
              <button onClick={() => setActiveTab('addons')} className={activeTab === 'addons' ? 'active' : ''}>Adds On</button>
              <button onClick={() => setActiveTab('meals')} className={activeTab === 'meals' ? 'active' : ''}>Meals</button>
              <button onClick={() => setShowSummary(true)}>Show Details</button>
            </nav>
          </header>

          {showSummary && (
            <div className="summary-modal">
              <div className="summary-box">
                <h3>TOTAL COST FOR THE EVENT</h3>
                <h1 >{total.toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}</h1>
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>
                      <th>Subtotal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.filter(p => p.quantity > 0).map(p => (
                      <tr key={p.id}>
                        <td>{p.title}</td>
                        <td>{p.price.toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}</td>
                        <td>{p.quantity}</td>
                        <td>{(p.price * p.quantity).toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={3}><strong>Total Cost</strong></td>
                      <td>
                        <strong>
                          {total.toLocaleString('en-PH', { style: 'currency', currency: 'PHP' })}
                        </strong>
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}

          <div className="app-container">
            {activeTab === 'venue' && <Venue products={filteredProducts} onAdd={handleAdd} onMinus={handleMinus} />}
            {activeTab === 'addons' && <AddsOn products={filteredProducts} onAdd={handleAdd} onMinus={handleMinus} />}
            {activeTab === 'meals' && <Meals products={filteredProducts} onAdd={handleAdd} onMinus={handleMinus} />}
          </div>
        </>
      ) : (
        <LandingPage onGetStarted={() => setShowProduct(true)} />
      )}
    </>
  );
}

export default App;
