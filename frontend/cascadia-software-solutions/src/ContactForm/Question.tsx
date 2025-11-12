import React from 'react';
import { TextInput } from '@mantine/core';

interface Question {
    ask : string;
    responseLength: number;
}

const Question : React.FC<Question> = ({ask, responseLength}) => {

    return (
        <div style={{display: 'flex', justifyContent: 'space-between', width: '800px'}}>
            <label style={{fontWeight: 'bold', paddingTop: '5px', marginRight: '10px'}}>{ask}:</label>
            <TextInput 
                required 
                placeholder="Enter your business name"
                style={{width: responseLength + 'px'}}
            />
        </div>
    )
}

export default Question;

/*
            <TextInput 
              label="Contact Person" 
              required 
              placeholder="Enter your name"
              styles={{ 
                root: { marginBottom: '1rem' } 
              }} 
                */