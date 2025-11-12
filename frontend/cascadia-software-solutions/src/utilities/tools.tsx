import { IconBuildingBank, IconCashBanknote, IconCoin, IconCreditCard, IconReceipt, IconReceiptRefund, IconReceiptTax, IconRepeat, IconReport, type Icon, type IconProps } from '@tabler/icons-react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

const tools = {
    getIcon: (serviceId : number) : ForwardRefExoticComponent<IconProps & RefAttributes<Icon>> => {

        switch (serviceId) {
            case 1:
                return IconBuildingBank
            case 2:
                return IconCashBanknote
            case 3:
                return IconCoin
            case 4:
                return IconCreditCard
            case 5:
                return IconReceipt
            case 6:
                return IconReceiptTax
            case 7:
                return IconReceiptRefund
            case 8:
                return IconRepeat
            case 9:
                return IconReport
            default:
                return IconBuildingBank
        }
    },
    getServices: async (setServices : (input : any) => void) => {
          try {
              const response = await fetch('http://localhost:5000/api/services', {
                  method: 'GET',
                  headers: {
                      'Content-Type': 'application/json',
                  }
              });
    
              if (!response.ok) {
                  throw new Error('Network response was not ok' + response.statusText);
              }
    
              let data = await response.json();
              let updatedData = data.map(s => (
                {
                  serviceId: s.serviceId,
                  title: s.title, 
                  icon: tools.getIcon(s.serviceId), 
                  color: s.color
                }))
    
              return setServices(updatedData);
          } catch (error) {
              console.error('There has been a problem with your fetch operation:', error);
          }
      }
}

export default tools;