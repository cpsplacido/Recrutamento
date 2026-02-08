import React, { useState } from 'react';

export const Header: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <header className="w-full flex justify-center items-center py-6 mb-2 animate-fade-in">
      {!imgError ? (
        <img
          src="/logo.png"
          alt="Logo do Escritório"
          className="h-20 md:h-24 w-auto object-contain transition-transform duration-300 hover:scale-105"
          onError={() => setImgError(true)}
        />
      ) : (
        // Fallback elegante caso a imagem "logo.png" não esteja na pasta public ainda
        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-light text-[#525252] tracking-[0.2em] uppercase border-b border-[#94BA9A] pb-2">
            PLÁCIDO ARQUITETURA
          </h1>
        </div>
      )}
    </header>
  );
};