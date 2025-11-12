import { Grid, List, Title, Text, Card, Stack } from "@mantine/core";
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

const data = [
  { name: 'Client Satisfaction', percent: 85 },
  { name: 'Project Success Rate', percent: 90 },
  { name: 'On-Time Delivery', percent: 95 },
  { name: 'Repeat Clients', percent: 75 },
  { name: 'New Clients', percent: 50 },
];

const statsData = [
  { title: 'Projects Completed', number: 15, percent: 100 }, // Realistic number for a startup
  { title: 'Apps Shipped', number: 5, percent: 100 }, // Realistic number for a startup
  { title: 'Active Clients', number: 10, percent: 70 }, // Actual number, not too fluffy
];

interface StackCardProps {
    title : string;
    number : number;
    percent : number;
}

const StatsCard : React.FC<StackCardProps> = ({ title, number, percent }) => (
  <Card padding="xl" shadow="lg" radius="md" style={{ textAlign: 'center', backgroundColor: '#1c6dd0', color: '#fff', marginBottom: '1rem' }}>
    <Text size="xl">{number}</Text>
    <Text size="sm">{title}</Text>
    <Text size="sm">{percent}% Success Rate</Text>
  </Card>
);

const ProcessList = () => {
  return (
    <div style={{ padding: '2rem', backgroundColor: '#f0faff' }}>
      <Title order={3} mt="xl" style={{ color: '#1c6dd0', textAlign: 'center' }}>
        Our Process
      </Title>
      <Text mb="lg" style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
        Here’s how we ensure the success of every project through a systematic and collaborative approach.
      </Text>
      <Grid gutter="lg">
        <Grid.Col span={{ base: 12, md: 6 }}>
          <List spacing="sm" size="sm" center>
            <List.Item>
              <Text fw={600}>Discovery Phase:</Text> We start by understanding your goals, needs, and challenges.
            </List.Item>
            <List.Item>
              <Text fw={600}>Design & Prototyping:</Text> Utilizing advanced design tools, we create prototypes to visualize the end product.
            </List.Item>
            <List.Item>
              <Text fw={600}>Development:</Text> Our development team crafts the software, incorporating iterative feedback.
            </List.Item>
            <List.Item>
              <Text fw={600}>Testing:</Text> We perform rigorous testing to ensure a stable, secure, and user-friendly product.
            </List.Item>
            <List.Item>
              <Text fw={600}>Deployment & Support:</Text> We assist you in launching your software and provide ongoing support.
            </List.Item>
          </List>

          <div style={{display: 'flex', paddingTop: '60px', justifyContent: 'space-around'}}>
            {statsData.map((stat, index) => (
                <div style={{}}>
              <StatsCard key={index} title={stat.title} number={stat.number} percent={stat.percent} />
              </div>
            ))}
          </div>

        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card withBorder padding="lg" shadow="md">
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="percent" fill="#1c6dd0" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid.Col>
      </Grid>
    </div>
  );
};

export default ProcessList;
