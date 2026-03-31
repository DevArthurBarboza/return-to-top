'use client';

import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Função para verificar a posição da rolagem
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Adiciona o event listener
    window.addEventListener('scroll', toggleVisibility);

    // Remove o event listener quando o componente desmontar
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div style={{ height: '200vh', padding: '20px' }}>
      {isVisible && (
        <button
          onClick={scrollToTop}
          style={{
            position: 'fixed',
            bottom: '40px',
            right: '40px',
            padding: '15px 20px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          }}
        >
          Voltar Ao Topo ↑
        </button>
      )}
    </div>
  );
}

export default App
