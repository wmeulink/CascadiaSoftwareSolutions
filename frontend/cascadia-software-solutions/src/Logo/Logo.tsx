import { Text } from '@mantine/core';
import { IconDeviceLaptop } from '@tabler/icons-react'; // Import the icon

const Logo = () => {
    return (
        <span className="logo-container">
            <IconDeviceLaptop size={40} style={styles.icon} />
            <Text className="logo-text" size="lg" >
                Cascadia Software Solutions
            </Text>
        </span>
    );
};

// CSS-in-JS styles
const styles = {
    container: {
        display: 'flex',
        alignItems: 'center',
        position: 'absolute',
        top: '20px',
        left: '20px',
        backgroundColor: 'white',
        padding: '10px',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        zIndex: 1000,
    },
    icon: {
        marginRight: '10px',
        color: '#007bff', // Primary color
    },
    text: {
        color: '#007bff', // Primary color
    },
};

export default Logo;
