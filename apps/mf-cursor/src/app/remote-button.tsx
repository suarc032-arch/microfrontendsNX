import * as React from 'react';

interface RemoteButtonProps {
  onClick?: () => void;
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

function RemoteButton(props: RemoteButtonProps) {
  const [ButtonComponent, setButtonComponent] = React.useState<React.ComponentType<any> | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    // Dynamically import the remote button
    const loadRemoteButton = async () => {
      try {
        console.log('Attempting to load buttonApp/Button...');
        
        // @ts-ignore - Module Federation types
        const buttonApp = await import('buttonApp/Button');
        console.log('Button app loaded successfully:', buttonApp);
        console.log('Available keys:', Object.keys(buttonApp));
        
        // The component should be available as default export
        if (buttonApp.default) {
          console.log('Found default export:', buttonApp.default);
          setButtonComponent(() => buttonApp.default);
        } else {
          console.log('No default export found, checking for named exports...');
          // Try to find any function export
          const componentKeys = Object.keys(buttonApp).filter(key => typeof buttonApp[key] === 'function');
          console.log('Function exports found:', componentKeys);
          
          if (componentKeys.length > 0) {
            setButtonComponent(() => buttonApp[componentKeys[0]]);
          } else {
            throw new Error('No component found in remote module');
          }
        }
      } catch (err) {
        console.error('Error loading remote button:', err);
        setError(`Failed to load remote button: ${err instanceof Error ? err.message : 'Unknown error'}`);
      }
    };

    loadRemoteButton();
  }, []);

  if (error) {
    return <div style={{ color: 'red', padding: '10px', border: '1px solid red' }}>{error}</div>;
  }

  if (!ButtonComponent) {
    return <div style={{ padding: '10px', border: '1px solid #ccc' }}>Loading remote button...</div>;
  }

  return React.createElement(ButtonComponent, props);
}

export default RemoteButton; 