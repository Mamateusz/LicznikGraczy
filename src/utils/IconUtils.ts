import { 
    FaCircle, 
    FaSignal, 
    FaWifi, 
    FaGlobe, 
    FaUsers, 
    FaGamepad,
    FaPowerOff
  } from "react-icons/fa";
  import { IconType } from "./Settings";
  
  export const getIconComponent = (iconType: IconType, color: string = '#4CAF50', size: number = 14) => {
    const iconProps = { color, size };
    
    switch (iconType) {
      case 'dot':
        return { component: FaCircle, props: iconProps };
      case 'signal':
        return { component: FaSignal, props: iconProps };
      case 'wifi':
        return { component: FaWifi, props: iconProps };
      case 'globe':
        return { component: FaGlobe, props: iconProps };
      case 'users':
        return { component: FaUsers, props: iconProps };
      case 'gamepad':
        return { component: FaGamepad, props: iconProps };
      case 'power':
        return { component: FaPowerOff, props: iconProps };
      default:
        return { component: FaCircle, props: iconProps };
    }
  };
  
  export const iconOptions = [
    { data: 'dot', label: 'Kropka statusu' },
    { data: 'signal', label: 'Paski sygnału' },
    { data: 'wifi', label: 'Sygnał Wi-Fi' },
    { data: 'globe', label: 'Globus' },
    { data: 'users', label: 'Gracze' },
    { data: 'gamepad', label: 'Pad' },
    { data: 'power', label: 'Zasilanie' }
  ];