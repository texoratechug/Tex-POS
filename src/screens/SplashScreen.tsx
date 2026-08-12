import React, { useEffect, useState } from 'react';
import { usePOS } from '../context/POSContext';

export const SplashScreen: React.FC = () => {
  const { navigateTo } = usePOS();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          window.clearInterval(timer);
          return 100;
        }
        return prev + 25;
      });
    }, 300);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = window.setTimeout(() => {
        navigateTo('welcome', 'none');
      }, 800);
      return () => window.clearTimeout(timeout);
    }

    return undefined;
  }, [progress, navigateTo]);

  const handleContinue = () => {
    navigateTo('welcome', 'none');
  };

  return (
    <div
      onClick={handleContinue}
      className="relative bg-gradient-abstract min-h-screen w-full overflow-hidden flex items-center justify-center antialiased cursor-pointer select-none"
    >
      <main className="relative z-10 flex flex-col items-center justify-center flex-grow w-full px-[24px] max-w-5xl">
        <div className="flex flex-col items-center justify-center space-y-6 mb-16 fade-in delay-100 text-center">
          <div className="w-full max-w-2xl h-auto">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcFagpcoTFvh8OTu6miAoPnatrU3pZNXCxgdGhRt-fOicnYML1FsCcT9cyoL7m0aQeKuMEKsRboU5ygkfYaIn_lk8ULvL2aflSaqsIsxKdKa7jh40f53Czif9qla0DzeqMA0sCHoWFoTJm0X8ElpDEVYw6t76y1HCSfWv4dNMG-SsasGO120Xwz9d2X-8xFlcwvB88HYPz_vH42oQVxHF46oICaQXyjZn0K4nZ4acQyEsX8j8OW7t6qemLJ9AhQwWr6g"
              alt="TEXPOS Logo"
              className="w-[60%] mx-auto h-auto"
            />
          </div>

          <p className="font-body-lg text-body-lg text-on-surface-variant text-center max-w-md opacity-80 mt-8 fade-in delay-300 tracking-wide">
            Smarter Business • Simpler Sales • Stronger Growth
          </p>
        </div>

        <div className="absolute bottom-[96px] flex flex-col items-center space-y-4 fade-in delay-500 w-full px-[24px]">
          <div className="loading-bar-container shadow-sm">
            <div className="loading-bar" style={{ width: `${Math.min(progress, 100)}%` }} />
          </div>
          <p className="font-label-md text-label-md text-outline tracking-wide uppercase">
            Preparing your workspace...
          </p>
        </div>

        <div className="absolute bottom-6 w-full text-center fade-in delay-500 px-[24px]">
          <p className="font-label-md text-label-md text-outline opacity-60 uppercase tracking-widest">
            Powered by TEXORA TECH SOLUTIONS
          </p>
        </div>
      </main>

      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-20 -left-10 w-[50%] h-[50%] rounded-full bg-primary-fixed-dim opacity-10 blur-3xl"></div>
        <div className="absolute -bottom-20 -right-10 w-[60%] h-[60%] rounded-full bg-secondary-fixed-dim opacity-10 blur-3xl"></div>
      </div>
    </div>
  );
};
