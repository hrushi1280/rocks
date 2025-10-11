'use client';

import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useEffect } from 'react';

export default function LanguageSelector() {

  useEffect(() => {
    // This logic ensures the default Google Translate toolbar is hidden.
    const observer = new MutationObserver(() => {
      const googleTranslateBar = document.querySelector('.goog-te-banner-frame');
      if (googleTranslateBar) {
        (googleTranslateBar as HTMLElement).style.display = 'none';
        document.body.style.top = '0px'; // Prevent page from shifting down
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <motion.div
        initial={{ scale: 0, y: 50 }}
        animate={{ scale: 1, y: 0 }}
      >
        <div className="relative w-16 h-16 rounded-full shadow-lg bg-card hover:bg-muted flex items-center justify-center cursor-pointer overflow-hidden">
          {/* Globe icon stays on top */}
          <Globe className="h-8 w-8 text-foreground z-10 pointer-events-none" />

          {/* Google Translate element hidden behind Globe */}
          <div
            id="google_translate_element"
            className="absolute inset-0 opacity-0"
          />
        </div>
      </motion.div>
    </div>
  );
}
