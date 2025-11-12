import { Title, Text, Button, Image } from '@mantine/core';
import './HeroSection.css';
import type React from 'react';

type PitchType = 'homepage' | 'our-approach'

interface HeroSectionProps {
  title : string;
  pitchType : PitchType
}

const HeroSection : React.FC<HeroSectionProps> = ({title, pitchType = 'homepage'}) => {
  const PitchGetStarted : React.FC = () => (
    <div>
        <Text size="lg" >
          {
            pitchType === 'homepage' && `Specializing in .NET and React to deliver high-quality, innovative solutions tailored to your needs.`
          }
          {
            pitchType === 'our-approach' && `At Cascadia Software Solutions, we believe that successful software development goes beyond just writing code.`
          }
          </Text>
        <Button size="lg" variant="filled" color="blue" className="hero-button">
            Get Started!
        </Button>
    </div>
  )

  return (
    <div className="hero-section">
      <Image
        src="./images/hero-image.jpg"
        height={'300px'}
        alt="Pacific Northwest"
        className='background-image'
      />
      <div className="hero-overlay">
        <div className="hero-text">
          <Title order={1}>{title}</Title>
          <PitchGetStarted />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
