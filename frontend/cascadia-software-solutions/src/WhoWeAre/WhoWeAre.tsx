import TeammateCard from './TeammateCard';
import './WhoWeAre.css';
import { Grid } from '@mantine/core';

const WhoWeAre = () => {
    const employees = [
      {
        name: 'Jonathan Elliott',
        title: 'Software Engineer',
        imageUrl: './images/jonathan.jpeg',
        blurb: `With over 10 years of experience in software development, I focus on delivering 
                high-quality solutions that meet our clients' needs.`,
        badges:[
          {color: 'blue', title: 'Expert in .NET'},
          {color: 'green', title: 'Solution Architect'}
        ]
      },
      {
        name: 'Whitney Meulink',
        title: 'Software Engineer',
        imageUrl: './images/whitney.jpeg',
        blurb: `With a background in design and user experience, I ensure that our solutions are user-friendly 
                and aesthetically pleasing.`,
        badges:[
          {color: 'pink', title: 'UX/UI Specialist'},
          {color: 'blue', title: 'NET Developer'}
        ]
      },
      {
        name: 'Carey Murray',
        title: 'Product Owner',
        imageUrl: './images/carey.jpeg',
        blurb: `Carey oversees project priorities and aligns the development team with stakeholder goals. 
                Her keen insight into user needs helps create a roadmap that leads to successful product launches.`,
        badges:[
          {color: 'red', title: 'Agile Practitioner'},
          {color: 'blue', title: 'Stakeholder Liaison'}
        ]
      },
      {
        name: 'Mia Robinson',
        title: 'Quality Assurance Engineer',
        imageUrl: './images/mia.jpeg',
        blurb: `Mia ensures the reliability of our software through rigorous testing and automation. 
                Her meticulous nature prevents bugs from reaching production, ensuring a seamless user experience."`,
        badges:[
          {color: 'green', title: 'Continuous Integration'},
          {color: 'red', title: 'Deployment Specialist'}
        ]
      },
            {
        name: 'Jason Brown',
        title: 'DevOps Engineer',
        imageUrl: './images/jason.jpeg',
        blurb: `Jason enhances our development pipeline with robust CI/CD practices. 
                His expertise in cloud infrastructure helps us deploy applications rapidly and reliably, boosting operational efficiency.`,
        badges:[
          {color: 'red', title: 'Data Visualization Expert'},
          {color: 'blue', title: 'Documentation Specialist'}
        ]
      },
      {
        name: 'Evan Wilson',
        title: 'Data Scientist',
        imageUrl: './images/evan.jpeg',
        blurb: `Jason enhances our development pipeline with robust CI/CD practices. 
                His expertise in cloud infrastructure helps us deploy applications rapidly and reliably, boosting operational efficiency`,
        badges:[
          {color: 'red', title: 'Data Visualization Expert'},
          {color: 'blue', title: 'Documentation Specialist'}
        ]
      }
    ]
  
  return (
    <div style={{marginLeft: '100px', marginRight: '100px', marginBottom: '100px'}}>
      <Grid>
        {employees.map(e => (
          <Grid.Col span={4}>
            <TeammateCard name={e.name} title={e.title} imageUrl={''} badges={e.badges}>
              {e.blurb}
            </TeammateCard>
          </Grid.Col>
        ))}
      </Grid>
    </div>
  );
};

export default WhoWeAre;

/*
      <Grid.Col span={4}>
        <TeammateCard name='Jonathan Elliott' title='Software Engineer' imageUrl='' badges={badges.jonathanElliott}>
            With over <b>10 years</b> of experience in software development, I focus on delivering 
            high-quality solutions that meet our clients' needs.
        </TeammateCard>
      </Grid.Col>
      <Grid.Col span={4}>
        <TeammateCard name='Whitney Meulink' title='Software Engineer' imageUrl='' badges={badges.whitneyMeulink} >
            With a background in design and user experience, I ensure that our solutions are user-friendly 
            and aesthetically pleasing.
        </TeammateCard>
      </Grid.Col>
      <Grid.Col span={4}>
        <TeammateCard name='Carey Murray' title='Product Owner' imageUrl='' badges={badges.careyMurray}>
            Carey oversees project priorities and aligns the development team with stakeholder goals. 
            Her keen insight into user needs helps create a roadmap that leads to successful product launches.
          </TeammateCard>
      </Grid.Col>
      <Grid.Col span={4}>
        <TeammateCard name='Mia Robinson' title='Quality Assurance Engineer' imageUrl='' badges={badges.careyMurray}>
            Mia ensures the reliability of our software through rigorous testing and automation. 
            Her meticulous nature prevents bugs from reaching production, ensuring a seamless user experience."
        </TeammateCard>
      </Grid.Col>
      <Grid.Col span={4}>
          <TeammateCard name='Jason Brown' title='DevOps Engineer' imageUrl='' badges={badges.jasonBrown}>
            Jason enhances our development pipeline with robust CI/CD practices. 
            His expertise in cloud infrastructure helps us deploy applications rapidly and reliably, boosting operational efficiency."
        </TeammateCard>
      </Grid.Col>
            <Grid.Col span={4}>
          <TeammateCard name='Evan Wilson' title='Data Scientist' imageUrl='' badges={badges.jasonBrown}>
            Jason enhances our development pipeline with robust CI/CD practices. 
            His expertise in cloud infrastructure helps us deploy applications rapidly and reliably, boosting operational efficiency."
        </TeammateCard>
      </Grid.Col>
      */