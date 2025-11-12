import React from 'react';
import styled from 'styled-components';

const HeroContainer = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
`;

const HeroContent = styled.div`
  max-width: 800px;
  z-index: 2;
  position: relative;
`;

const HeroTitle = styled.h1`
  font-size: 3.5rem;
  font-weight: 700;
  color: white;
  margin-bottom: 1rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  line-height: 1.2;

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

const HeroSubtitle = styled.p`
  font-size: 1.25rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 2rem;
  line-height: 1.6;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
`;

const HeroButtons = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 2rem;
`;

const FloatingElements = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
`;

const FloatingLeaf = styled.div`
  position: absolute;
  width: 30px;
  height: 30px;
  background: var(--accent-green);
  border-radius: 50% 0;
  opacity: 0.6;
  animation: float 6s ease-in-out infinite;
  
  &:nth-child(1) {
    top: 20%;
    left: 10%;
    animation-delay: 0s;
  }
  
  &:nth-child(2) {
    top: 60%;
    right: 15%;
    animation-delay: 2s;
  }
  
  &:nth-child(3) {
    top: 40%;
    left: 80%;
    animation-delay: 4s;
  }
  
  &:nth-child(4) {
    top: 80%;
    left: 20%;
    animation-delay: 1s;
  }
`;

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <HeroContainer id="home">
      <FloatingElements>
        <FloatingLeaf />
        <FloatingLeaf />
        <FloatingLeaf />
        <FloatingLeaf />
      </FloatingElements>
      
      <HeroContent className="fade-in-up">
        <HeroTitle>
          Bem-vindo ao <span style={{ color: 'var(--accent-green)' }}>Ciartec</span>
        </HeroTitle>
        <HeroSubtitle>
          Transformando o futuro através da tecnologia sustentável e conscientização ambiental. 
          Descubra como podemos criar um mundo mais verde e inteligente juntos.
        </HeroSubtitle>
        
        <HeroButtons>
          <button 
            className="btn-primary"
            onClick={() => scrollToSection('about')}
          >
            Conhecer Projeto
          </button>
          <button 
            className="btn-secondary"
            onClick={() => scrollToSection('game')}
            style={{ background: 'rgba(255, 255, 255, 0.2)', color: 'white', borderColor: 'white' }}
          >
            Jogar Agora
          </button>
        </HeroButtons>
      </HeroContent>
    </HeroContainer>
  );
};

export default Hero;






