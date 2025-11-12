import React from 'react';
import {
  Anchor,
  Card,
  Group,
  SimpleGrid,
  Text,
  UnstyledButton,
  useMantineTheme,
} from '@mantine/core';
import classes from './ActionsGrid.module.css';

const ActionsGrid : React.FC<any> = ({ services }) => {
  const theme = useMantineTheme();
  const items = services.map((item : any) => {
      return (
      <UnstyledButton key={item.title} className={classes.item}>
        <item.icon color={theme.colors[item.color][6]} size={32} />
        <Text size="18px" mt={7}>
          {item.title}
        </Text>
      </UnstyledButton>
    )
  })

  return (
    <Card withBorder radius="md" className={classes.card}>
      <Group justify="space-between">
        <Text className={classes.title} size='24px'>Our Services</Text>
        <Anchor size="16px" c="dimmed" style={{ lineHeight: 1 }}>
          + 21 other services
        </Anchor>
      </Group>
      <SimpleGrid cols={3} mt="md">
        {items}
      </SimpleGrid>
    </Card>
  );
}

export default ActionsGrid;