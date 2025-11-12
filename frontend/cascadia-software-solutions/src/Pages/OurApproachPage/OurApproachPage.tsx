import {
  Container,
  Title,
  Text,
  Grid,
  Card,
  Anchor,
} from '@mantine/core';
import './OurApproachPage.css';
import HeroSection from '../../HeroSection/HeroSection';
import ProcessSteps from './ProcessSteps';

const OurApproachPage = () => {
  return (
    <div>
      <HeroSection title='Our Approach' pitchType='our-approach' />
      <Container size="lg">
        <Title order={2} style={{textAlign: "center" }} mt="xl">
          Our Approach
        </Title>
        <Text size="lg" style={{textAlign: "center" }} mb="xl">
          At Cascadia Software Solutions, we believe that successful software development goes beyond just writing code. Our approach
          centers around collaboration, innovation, and delivering exceptional user experiences. By leveraging the strengths
          of .NET and React, we create solutions that drive your business forward.
        </Text>

        <Title order={3} mt="xl">
          Core Values
        </Title>
        <Grid>
          <Grid.Col span={4}>
            <Card shadow="sm" padding="lg">
              <Title order={4}>Collaboration</Title>
              <Text>
                We prioritize open communication and collaboration with our clients. Your insights are invaluable, and
                we work together to ensure your vision is realized.
              </Text>
            </Card>
          </Grid.Col>
          <Grid.Col span={4}>
            <Card shadow="sm" padding="lg">
              <Title order={4}>Quality</Title>
              <Text>
                Quality is at the heart of everything we do. From initial design to final deployment, we ensure that
                our products are reliable and efficient.
              </Text>
            </Card>
          </Grid.Col>
          <Grid.Col span={4}>
            <Card shadow="sm" padding="lg">
              <Title order={4}>Innovation</Title>
              <Text>
                Technology is constantly evolving, and so are we. We stay ahead of the curve by adopting the latest
                tools and methodologies to keep your projects ahead of the competition.
              </Text>
            </Card>
          </Grid.Col>
        </Grid>
        <ProcessSteps />
        <Title order={3} mt="xl">
          Get in Touch
        </Title>
        <Text>
          Ready to start your project? 
          <div />
          <Anchor href="/contact">
            Contact us today!
          </Anchor>
        </Text>
      </Container>
    </div>
  );
};

export default OurApproachPage;
