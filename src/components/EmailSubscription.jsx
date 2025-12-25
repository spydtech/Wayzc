import React, { useState } from 'react';
import { FaEnvelope } from 'react-icons/fa';

const EmailSubscription = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      console.log(`Email subscribed: ${email}`);
      setSubscribed(true);
      setEmail('');
      
      setTimeout(() => {
        setSubscribed(false);
      }, 5000);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h3 className="text-2xl font-bold text-center text-gray-800 mb-6 flex items-center justify-center gap-3">
        <FaEnvelope className="text-blue-600" />
        Get Notified When We Launch
      </h3>
      
      {subscribed ? (
        <div className="bg-gradient-to-r from-green-50 to-emerald-100 rounded-2xl p-8 text-center shadow-lg border border-green-200">
          <div className="text-green-600 text-4xl mb-4">✓</div>
          <h4 className="text-2xl font-bold text-green-800 mb-2">Thank You!</h4>
          <p className="text-green-700">We'll notify you as soon as Waycz is live. Get ready for something amazing!</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-gradient-to-r from-blue-50 to-indigo-100 rounded-2xl p-8 shadow-lg border border-blue-200">
          <p className="text-gray-700 text-center mb-6">
            Be the first to know when we launch and get exclusive early access.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="flex-grow px-6 py-4 rounded-xl border border-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
              required
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold py-4 px-8 rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              Notify Me
            </button>
          </div>
          
          <p className="text-sm text-gray-500 text-center mt-4">
            We respect your privacy. No spam, ever.
          </p>
        </form>
      )}
    </div>
  );
};

export default EmailSubscription;