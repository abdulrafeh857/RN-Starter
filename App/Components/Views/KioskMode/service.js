import { useCallback } from 'react';

const useService = props => {
  const onExitKiosk = useCallback(() => {
    // Add logic to exit KIOSK mode and return to main app
    console.log('Exiting KIOSK mode');
  }, []);

  return {
    onExitKiosk
  };
};

export default useService;
