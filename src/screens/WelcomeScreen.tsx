import React from 'react';
import { usePOS } from '../context/POSContext';

export const WelcomeScreen: React.FC = () => {
  const { navigateTo } = usePOS();

  return (
    <div className="bg-[#EEF2F7] min-h-screen h-full flex flex-col font-body-md text-on-surface antialiased overflow-hidden selection:bg-primary-container selection:text-on-primary">
      <main className="flex-1 flex flex-col items-center justify-center px-[24px] py-12 relative z-10 w-full max-w-7xl mx-auto min-h-screen">
        <header className="flex flex-col items-center text-center mb-16 opacity-0 animate-fade-in-up">
          <div className="mb-8 w-48 h-32 rounded-2xl overflow-hidden shadow-[0px_8px_24px_rgba(0,13,62,0.12)] bg-surface-container-lowest flex items-center justify-center p-4">
            <img
              alt="TEXPOS Logo"
              className="w-full h-full object-contain"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxw8zW-QNMAJEUVaSxjxpzodHGyKvkaqW7QdUD9TsnE_NnErD4d5RleVt5DlOCXbQ1nAA1cqJKFTL9KTkqWOaewwf2NdvJqIXcScwIGeYMjFwIdEF_aZcc8om1C9j9HUnzFbrOAewSQ5SyXdZFi9NJUU3f5QgTOjkko8Icu99zb-1d7vW5slz1I7g5OCDdpdRIPZSF1z50BQu90Ss7wSNl7--L904YTy_i9RTAq7-rp4efemn9Qob9GumgxTE2uagJbg"
            />
          </div>
          <h1 className="font-display-lg text-display-lg text-primary mb-4">Welcome to TEXPOS</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Manage your business with confidence.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-[20px] w-full max-w-5xl px-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <button
            onClick={() => navigateTo('login_users', 'push')}
            className="group relative overflow-hidden flex flex-col items-center justify-center bg-surface-container-lowest rounded-[24px] p-10 min-h-[240px] shadow-[0px_4px_12px_rgba(0,13,62,0.08)] hover:shadow-[0px_8px_24px_rgba(0,13,62,0.12)] transition-all duration-300 ease-in-out transform hover:-translate-y-2 border border-transparent hover:border-primary-fixed-dim focus:outline-none focus:ring-4 focus:ring-primary-container/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 w-20 h-20 rounded-full bg-primary-container/10 text-primary-container flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary-container group-hover:text-on-primary transition-all duration-300">
              <span className="material-symbols-outlined text-[40px]">lock</span>
            </div>
            <span className="relative z-10 font-title-lg text-title-lg text-primary group-hover:text-primary-container transition-colors duration-300">
              Sign In
            </span>
          </button>

          <button
            onClick={() => navigateTo('pin_login', 'push')}
            className="group relative overflow-hidden flex flex-col items-center justify-center bg-surface-container-lowest rounded-[24px] p-10 min-h-[240px] shadow-[0px_4px_12px_rgba(0,13,62,0.08)] hover:shadow-[0px_8px_24px_rgba(0,13,62,0.12)] transition-all duration-300 ease-in-out transform hover:-translate-y-2 border border-transparent hover:border-primary-fixed-dim focus:outline-none focus:ring-4 focus:ring-primary-container/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary-container/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 w-20 h-20 rounded-full bg-secondary-container/20 text-secondary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-secondary group-hover:text-on-secondary transition-all duration-300">
              <span className="material-symbols-outlined text-[40px]">key</span>
            </div>
            <span className="relative z-10 font-title-lg text-title-lg text-primary group-hover:text-secondary transition-colors duration-300">
              Activate License
            </span>
          </button>

          <button
            onClick={() => navigateTo('pin_login', 'push')}
            className="group relative overflow-hidden flex flex-col items-center justify-center bg-surface-container-lowest rounded-[24px] p-10 min-h-[240px] shadow-[0px_4px_12px_rgba(0,13,62,0.08)] hover:shadow-[0px_8px_24px_rgba(0,13,62,0.12)] transition-all duration-300 ease-in-out transform hover:-translate-y-2 border border-transparent hover:border-outline-variant focus:outline-none focus:ring-4 focus:ring-outline/20"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-surface-variant/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="relative z-10 w-20 h-20 rounded-full bg-surface-variant text-on-surface-variant flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-outline group-hover:text-surface-container-lowest transition-all duration-300">
              <span className="material-symbols-outlined text-[40px]">wifi_off</span>
            </div>
            <span className="relative z-10 font-title-lg text-title-lg text-on-surface-variant group-hover:text-on-surface transition-colors duration-300">
              Continue Offline
            </span>
          </button>
        </section>

        <footer className="mt-auto pt-16 flex flex-col items-center justify-center text-center w-full opacity-0 animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="w-12 h-1 bg-outline-variant/30 rounded-full mb-6" />
          <p className="font-label-md text-label-md text-on-surface-variant tracking-wider uppercase">Texora Tech Solutions</p>
          <p className="font-label-md text-label-md text-outline mt-1">Version 2.4.0</p>
        </footer>
      </main>
    </div>
  );
};
