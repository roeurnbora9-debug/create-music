
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 text-center">
      <div className="inline-block p-2 px-4 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-4 animate-pulse">
        AI-Powered Music Creation
      </div>
      <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
        Suno AI Prompt Master
      </h1>
      <p className="mt-4 text-gray-400 max-w-xl mx-auto text-lg">
        បញ្ចូលឈ្មោះឧបករណ៍ភ្លេង ដើម្បីបង្កើត Prompt សម្រាប់ Suno AI ចំនួន ៥ បែបផ្សេងគ្នា។
      </p>
    </header>
  );
};

export default Header;
