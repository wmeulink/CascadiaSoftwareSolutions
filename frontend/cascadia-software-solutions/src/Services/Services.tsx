
import { useState, useEffect, type RefAttributes, type ForwardRefExoticComponent } from 'react'
import tools from '../utilities/tools';
import ActionsGrid from '../ActionsGrid/ActionsGrid'
import { type Icon, type IconProps } from '@tabler/icons-react';

interface Service {
    serviceId: number;
    title: string;
    icon:  ForwardRefExoticComponent<IconProps & RefAttributes<Icon>>;
    color: string;
}

interface ServiceProps {
  style: any;
}

const Services : React.FC<ServiceProps> = ({style}) => {
  const [services, setServices] = useState<Service[]>([])

  useEffect(() => {
    tools.getServices(setServices);
  })
  
    return (
      <div style={style}>
        <ActionsGrid services={services}></ActionsGrid>
      </div>

    );
};

export default Services;
