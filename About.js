import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const AboutContainer = styled.section`
  padding: 6rem 0;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const SectionTitle = styled.h2`
  text-align: center;
  font-size: 2.5rem;
  color: white;
  margin-bottom: 3rem;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`;

const AboutGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
`;

const AboutCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }
`;

const CardIcon = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(45deg, var(--primary-green), var(--secondary-green));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
  font-size: 2rem;
  color: white;
`;

const CardTitle = styled.h3`
  font-size: 1.5rem;
  color: var(--text-dark);
  margin-bottom: 1rem;
`;

const CardText = styled.p`
  color: var(--text-light);
  line-height: 1.6;
`;

const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
`;

const StatCard = styled.div`
  background: rgba(46, 139, 87, 0.9);
  color: white;
  padding: 2rem;
  border-radius: 15px;
  text-align: center;
  box-shadow: 0 5px 15px rgba(46, 139, 87, 0.3);
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  opacity: 0.9;
`;

const About = () => {
  const [ciartecInfo, setCiartecInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carregamento de dados da API
    const loadData = async () => {
      try {
        // Em um projeto real, você faria uma chamada para a API
        // const response = await axios.get('/api/ciartec-info');
        // setCiartecInfo(response.data);
        
        // Dados simulados para demonstração
        setCiartecInfo({
          nome: "Ciartec",
          descricao: "Projeto inovador de sustentabilidade e reciclagem inteligente",
          missao: "Transformar o futuro através da tecnologia sustentável e conscientização ambiental",
          visao: "Ser referência em soluções tecnológicas para um mundo mais sustentável",
          valores: [
            "Sustentabilidade",
            "Inovação",
            "Responsabilidade Social",
            "Tecnologia Verde"
          ],
          estatisticas: {
            reciclagem: "85% dos materiais são reciclados",
            economia: "40% de redução no desperdício",
            impacto: "1000+ toneladas de CO2 evitadas"
          }
        });
        setLoading(false);
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <AboutContainer id="about">
        <Container>
          <SectionTitle>Carregando...</SectionTitle>
        </Container>
      </AboutContainer>
    );
  }

  return (
    <AboutContainer id="about">
      <Container>
        <SectionTitle>Sobre o Ciartec</SectionTitle>
        
        <AboutGrid>
          <AboutCard className="fade-in-up">
            <CardIcon>🌱</CardIcon>
            <CardTitle>Nossa Missão</CardTitle>
            <CardText>
              {ciartecInfo?.missao || "Transformar o futuro através da tecnologia sustentável e conscientização ambiental"}
            </CardText>
          </AboutCard>

          <AboutCard className="fade-in-up">
            <CardIcon>🎯</CardIcon>
            <CardTitle>Nossa Visão</CardTitle>
            <CardText>
              {ciartecInfo?.visao || "Ser referência em soluções tecnológicas para um mundo mais sustentável"}
            </CardText>
          </AboutCard>

          <AboutCard className="fade-in-up">
            <CardIcon>💡</CardIcon>
            <CardTitle>Nossos Valores</CardTitle>
            <CardText>
              {ciartecInfo?.valores?.join(', ') || "Sustentabilidade, Inovação, Responsabilidade Social, Tecnologia Verde"}
            </CardText>
          </AboutCard>
        </AboutGrid>

        <StatsContainer>
          <StatCard className="fade-in-up">
            <StatNumber>85%</StatNumber>
            <StatLabel>Materiais Reciclados</StatLabel>
          </StatCard>
          
          <StatCard className="fade-in-up">
            <StatNumber>40%</StatNumber>
            <StatLabel>Redução no Desperdício</StatLabel>
          </StatCard>
          
          <StatCard className="fade-in-up">
            <StatNumber>1000+</StatNumber>
            <StatLabel>Toneladas de CO2 Evitadas</StatLabel>
          </StatCard>
          
          <StatCard className="fade-in-up">
            <StatNumber>50+</StatNumber>
            <StatLabel>Projetos Implementados</StatLabel>
          </StatCard>
        </StatsContainer>
      </Container>
    </AboutContainer>
  );
};

export default About;






