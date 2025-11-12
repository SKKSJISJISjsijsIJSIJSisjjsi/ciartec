import React from 'react';
import styled from 'styled-components';

const FooterContainer = styled.footer`
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 3rem 0 1rem;
  text-align: center;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
`;

const FooterSection = styled.div`
  h3 {
    color: var(--accent-green);
    margin-bottom: 1rem;
    font-size: 1.2rem;
  }
  
  p, a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    line-height: 1.6;
    margin-bottom: 0.5rem;
    display: block;
  }
  
  a:hover {
    color: var(--accent-green);
  }
`;

const SocialLinks = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1rem;
`;

const SocialLink = styled.a`
  display: inline-block;
  width: 40px;
  height: 40px;
  background: var(--primary-green);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;
  
  &:hover {
    background: var(--accent-green);
    transform: translateY(-2px);
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 1rem;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.9rem;
`;

const Footer = () => {
  return (
    <FooterContainer id="contact">
      <Container>
        <FooterContent>
          <FooterSection>
            <h3>Ciartec</h3>
            <p>
              Transformando o futuro através da tecnologia sustentável e 
              conscientização ambiental.
            </p>
            <SocialLinks>
              <SocialLink href="#" aria-label="Facebook">📘</SocialLink>
              <SocialLink href="#" aria-label="Twitter">🐦</SocialLink>
              <SocialLink href="#" aria-label="Instagram">📷</SocialLink>
              <SocialLink href="#" aria-label="LinkedIn">💼</SocialLink>
            </SocialLinks>
          </FooterSection>

          <FooterSection>
            <h3>Links Rápidos</h3>
            <a href="#home">Início</a>
            <a href="#about">Sobre</a>
            <a href="#game">Jogo</a>
            <a href="#contact">Contato</a>
          </FooterSection>

          <FooterSection>
            <h3>Contato</h3>
            <p>📧 contato@ciartec.com</p>
            <p>📞 (11) 99999-9999</p>
            <p>📍 São Paulo, SP - Brasil</p>
          </FooterSection>

          <FooterSection>
            <h3>Nossa Missão</h3>
            <p>
              Criar soluções tecnológicas inovadoras que promovam a 
              sustentabilidade e o cuidado com o meio ambiente.
            </p>
          </FooterSection>
        </FooterContent>

        <FooterBottom>
          <p>&copy; 2024 Ciartec. Todos os direitos reservados. | Desenvolvido com ❤️ para um mundo mais sustentável.</p>
        </FooterBottom>
      </Container>
    </FooterContainer>
  );
};

export default Footer;








