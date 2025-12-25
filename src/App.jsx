// // src/App.jsx
// import React from 'react';
// import Header from './components/Header';
// import MainHero from './components/MainHero';
// import AppFeatures from './components/AppFeatures';
// import YogaBenefits from './components/YogaBenefits';
// import EarlyAccess from './components/EarlyAccess';
// import Footer from './components/Footer';
// import BackgroundAnimation from './components/BackgroundAnimation';

// function App() {
//   return (
//     <div className="relative min-h-screen bg-gradient-to-br from-emerald-900 via-slate-900 to-teal-900 overflow-hidden">
//       {/* Background Elements */}
//       <BackgroundAnimation />
//       <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070')] bg-cover bg-center opacity-10"></div>
      
//       {/* Main Content */}
//       <div className="relative z-10 flex flex-col items-center justify-center p-4 md:p-8 min-h-screen">
//         <div className="max-w-6xl w-full bg-gradient-to-br from-slate-900/80 to-emerald-900/60 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-emerald-700/30">
//           <Header />
//           <main>
//             <MainHero />
//             <AppFeatures />
//             <YogaBenefits />
//             <EarlyAccess />
//           </main>
//           <Footer />
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;


// src/App.jsx
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Technology from './components/Technology';
import Solutions from './components/Solutions';
import Leadership from './components/Leadership';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#087a96] via-[#087a96] to-[#087a96] text-gray-800">
      {/* Background pattern with blue */}
      <div className="fixed inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%2307366b%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-20 -z-10"></div>
      
      {/* Floating gradient elements with blue */}
      {/* <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-3xl -z-10"></div>
      <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600 rounded-full blur-3xl -z-10"></div>
       */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <Header />
        <Hero />
        <Services />
        <Technology />
        <Solutions />
        <Leadership />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;