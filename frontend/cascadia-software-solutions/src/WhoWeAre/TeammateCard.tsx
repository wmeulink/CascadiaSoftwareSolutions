import React from 'react';
import { Text, Image, Card, Badge, Avatar } from '@mantine/core';

import { IconUser } from '@tabler/icons-react';
import './TeammateCard.css'

import { IconFileTypeJpg } from '@tabler/icons-react'; // Importing icons

interface BadgeProp {
    color: string;
    title: string;

}

interface TeammateCardProps {
    name: string;
    title: string;
    imageUrl: string;
    children: React.ReactNode;
    badges?: BadgeProp[];
}

const TeammateCard : React.FC<TeammateCardProps> = ({name, title, imageUrl, children, badges }) => {
    
    
    return (
        <Card shadow="sm" padding="lg" className='card' >
            <div style={{display: 'flex', justifyContent: 'center'}}>
                {imageUrl !== '' ?
                <Avatar src={imageUrl} alt={name} radius='xl' size='100%' />
                :
                    <IconUser size={200} /> 
                }
            </div>
            <div style={{marginTop: '20px'}}>
                <Text mt="xs" size="32px">{name}</Text>
            </div>
            <div style={{marginTop: '15px'}}>
                <Text size="24px">{title}</Text>
            </div>
            <Text mt="xs" size="20px" style={{height: '100px', paddingTop: '20px'}}>
                {children}
            </Text>
            <div style={{display: 'flex', justifyContent:'space-around', paddingTop: '25px', paddingBottom: '20px'}}>
                {
                    badges?.map(badge => (
                        <Badge color={badge.color} variant='light' key={badge.title}>{badge.title}</Badge>
                    ))
                }
            </div>
        </Card>
    )
}

export default TeammateCard;