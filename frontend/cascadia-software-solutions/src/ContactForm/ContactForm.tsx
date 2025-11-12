import React, { useState } from 'react';
import { Button, Textarea, TextInput, Group, Card, Switch, Title, Divider, Grid } from '@mantine/core';
import Question from './Question'

const ContactPage = () => {
  const [isIntakeForm, setIsIntakeForm] = useState(true); // State for toggle

  const handleToggle = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsIntakeForm(event.currentTarget.checked);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    // Handle form submission logic here
  };

  interface Question {
    ask : string;
    responseLength: number;
}

  const questions : Question[] = [
    { ask : 'Business Name', responseLength: 600 },
    { ask : 'Contact Person', responseLength: 600 },
    { ask : 'Email Address', responseLength: 600},
    { ask : 'Phone Number', responseLength: 600},
    { ask : 'Business Address', responseLength: 600},
    { ask : 'Website URL', responseLength: 600},
    { ask : 'Project Type and Goals', responseLength: 600},
    { ask : 'Technology Stack', responseLength: 600},
    { ask : 'Budget Range', responseLength: 600},
    { ask : 'Additional Comments', responseLength: 600}
  ]

  return (
    <Card padding="lg" shadow="sm" className="contact">
      <Title order={2} mb="md">Contact Us</Title>
      <Divider mb="lg" />
      <Switch 
        label={isIntakeForm ? 'Switch to General Message' : 'Switch to Customer Intake Form'}
        checked={isIntakeForm}
        onChange={handleToggle}
        style={{ marginBottom: '1rem' }}
      />

      {isIntakeForm ? (
        <form onSubmit={handleSubmit}>
          <Grid>
            {questions?.map(q => (
            <Grid.Col span={6}>
              <Question ask={q.ask} responseLength={q.responseLength} />
            </Grid.Col>
            ))}

          <Group align="right" mt="lg">
            <Button type="submit">Submit</Button>
          </Group>
          </Grid>
        </form>
      ) : (
        <div>
          <p>We value your feedback and are here to assist you! Please share your general comments or inquiries with us. We look forward to hearing from you!</p>
          <Textarea 
            label="Message" 
            required 
            minRows={3} 
            placeholder="Type your message here..."
            styles={{ 
              root: { marginBottom: '1rem' } 
            }} 
          />
          <Group align="right" mt="lg">
            <Button type="submit">Send Message</Button>
          </Group>
        </div>
      )}
    </Card>
  );
};

export default ContactPage;

