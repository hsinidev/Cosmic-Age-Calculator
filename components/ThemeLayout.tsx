
import React, { useState, ReactNode } from 'react';

// Modal component defined within ThemeLayout to keep it self-contained
const Modal: React.FC<{ title: string; content: ReactNode; onClose: () => void }> = ({ title, content, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex justify-center items-center z-50 transition-opacity duration-300" onClick={onClose}>
      <div className="bg-slate-800 text-white rounded-lg shadow-2xl p-6 w-11/12 max-w-2xl transform transition-transform duration-300 scale-95" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center border-b border-slate-600 pb-3 mb-4">
          <h2 className="text-2xl font-bold text-indigo-400">{title}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-2xl">&times;</button>
        </div>
        <div className="prose prose-invert max-w-none prose-p:text-slate-300 prose-a:text-indigo-400">
          {content}
        </div>
      </div>
    </div>
  );
};

const ThemeLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const navLinks = ["About", "Contact", "Guide", "Privacy Policy", "Terms of Service", "DMCA"];
  
  const getModalContent = (modalName: string): ReactNode => {
    switch (modalName) {
      case "About":
        return <p>The Cosmic Age Calculator is a modern, responsive tool built with React and Tailwind CSS. It provides precise age calculations and serves as a demonstration of advanced frontend development and UI/UX design.</p>;
      case "Contact":
        return <p>For inquiries, please reach out to <a href="mailto:hsini.web@gmail.com">hsini.web@gmail.com</a> or visit <a href="https://doodax.com" target="_blank" rel="noopener noreferrer">doodax.com</a>.</p>;
      case "Guide":
        return <><h3>How to Use the Calculator</h3><p>1. Select your date of birth using the 'Your Birthdate' input.<br/>2. By default, your age is calculated to the current date.<br/>3. To calculate your age on a different date, uncheck 'Calculate to Today' and select a 'Future/Past Date'.<br/>4. Click the 'Calculate Age' button to see the results.</p></>;
      case "Privacy Policy":
        return <p>We respect your privacy. This application is a client-side tool. No data you enter is ever sent to or stored on a server. All calculations happen directly in your browser.</p>;
      case "Terms of Service":
        return <p>This tool is provided for informational purposes only. The developers assume no liability for any decisions made based on the results provided. Use at your own discretion.</p>;
      case "DMCA":
        return <p>All content on this website is original. If you believe any content infringes on your copyright, please contact us at hsini.web@gmail.com with the necessary documentation.</p>;
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden">
      {/* Animated Cosmic Background */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-slate-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 animate-[animated-gradient_15s_ease_infinite] bg-[length:400%_400%]"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-pulse delay-2000"></div>
      </div>

      <header className="py-4 px-6 md:px-12 bg-black/20 backdrop-blur-sm sticky top-0 z-40">
        <nav className="container mx-auto flex justify-between items-center">
          <div className="text-2xl font-bold">
            <span className="text-indigo-400">Cosmic</span><span className="text-pink-400">Age</span>
          </div>
          <ul className="hidden md:flex space-x-6">
            {navLinks.map(link => (
              <li key={link}>
                <button onClick={() => setActiveModal(link)} className="hover:text-indigo-400 transition-colors">
                  {link}
                </button>
              </li>
            ))}
          </ul>
           <button className="md:hidden text-2xl" onClick={() => setActiveModal('menu')}>☰</button>
        </nav>
      </header>
      
      {activeModal && (
        <Modal title={activeModal === 'menu' ? 'Navigation' : activeModal} onClose={() => setActiveModal(null)}>
           {activeModal === 'menu' ? (
                <ul className="flex flex-col space-y-4">
                  {navLinks.map(link => (
                    <li key={link}>
                      <button onClick={() => { setActiveModal(link); }} className="text-xl w-full text-left hover:text-indigo-400 transition-colors">
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
            ) : (
              getModalContent(activeModal)
            )}
        </Modal>
      )}

      {children}

      <footer className="text-center py-6 px-4 bg-black/20 backdrop-blur-sm mt-16">
        <p className="text-slate-400">
          Powered by <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="font-bold text-[#FFD700] hover:underline">HSINI MOHAMED</a>
        </p>
        <p className="text-slate-500 text-sm mt-2">
          Contact: <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400">doodax.com</a> | <a href="mailto:hsini.web@gmail.com" className="hover:text-indigo-400">hsini.web@gmail.com</a>
        </p>
      </footer>
    </div>
  );
};

export default ThemeLayout;
