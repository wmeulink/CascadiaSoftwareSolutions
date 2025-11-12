import { Grid, Card, Text, Title } from '@mantine/core';
import { IconSearch, IconClipboard, IconCheck, IconGraph, IconMessage } from '@tabler/icons-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const steps = [
  {
    icon: <IconSearch size={24} />,
    title: 'Discovery',
    description: 'Uncovering your goals and challenges to craft targeted solutions.',
  },
  {
    icon: <IconClipboard size={24} />,
    title: 'Planning',
    description: 'Designing a customized roadmap that aligns with your vision for success.',
  },
  {
    icon: <IconCheck size={24} />,
    title: 'Implementation',
    description: 'Executing strategies with precision to realize your business ambitions.',
  },
  {
    icon: <IconGraph size={24} />,
    title: 'Monitoring',
    description: 'Continuously assessing performance to ensure we stay on track.',
  },
  {
    icon: <IconMessage size={24} />,
    title: 'Feedback',
    description: 'Incorporating insights and making adjustments for ongoing success.',
  },
];

const data = [
  { name: 'Client Satisfaction', value: 85 },
  { name: 'Project Success Rate', value: 90 },
  { name: 'On-Time Delivery', value: 95 },
  { name: 'Repeat Clients', value: 75 },
  { name: 'New Clients', value: 50 },
];

const ProcessSteps = () => {
  return (
    <div style={{ padding: '2rem', backgroundColor: '#f0faff' }}>
      <Title order={2} ta="center" mb="lg" style={{ color: '#1c6dd0' }}>Our Proven Approach</Title>
      <Grid justify="center" >
        {steps.map((step, index) => (
          <Grid.Col key={index}>
            <Card
              padding="xl"
              shadow="lg"
              radius="md"
              style={{
                textAlign: 'center',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer',
                border: '1px solid #1c6dd0',
                backgroundColor: '#ffffff',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 10px 20px rgba(28, 109, 208, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 4px 8px rgba(0, 0, 0, 0.1)';
              }}
            >
              {step.icon}
              <Text w={600} size="lg" mt="md" style={{ color: '#1c6dd0' }}>{step.title}</Text>
              <Text size="sm" color="dimmed" mt="md">{step.description}</Text>
            </Card>
          </Grid.Col>
        ))}
      </Grid>
      
      <div style={{ marginTop: '4rem' }}>
        <h2 style={{ textAlign: 'center', color: '#1c6dd0' }}>Key Performance Indicators</h2>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="value" fill="#1c6dd0" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProcessSteps;
