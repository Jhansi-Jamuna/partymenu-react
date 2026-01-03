import './ThankYou.css';

const ThankYou = () => {
  return (
    <div className="thank-you-container">
      <div className="thank-you-content">
        <div className="thank-you-icon">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        
        <h1 className="thank-you-title">Thank You!</h1>
        
        <p className="thank-you-message">
          Thank you for visiting our page. Your order has been successfully placed.
        </p>
        
        <p className="thank-you-submessage">
          We appreciate your choice and hope you enjoy your delicious meal!
        </p>
        
        <div className="thank-you-actions">
          <button 
            onClick={() => window.location.href = '/'}
            className="back-to-menu-button"
          >
            Back to Menu
          </button>
        </div>
        
        <div className="thank-you-footer">
          <p>Visit us again soon!</p>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
