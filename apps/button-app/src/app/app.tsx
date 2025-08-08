import styled from '@emotion/styled';
import Button from './button';

const StyledApp = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f5f5;
`;

export function App() {
  const handleClick = () => {
    alert('Button clicked from button-app!');
  };

  return (
    <StyledApp>
      <div style={{ textAlign: 'center' }}>
        <h1>Button App</h1>
        <p>This is a microfrontend that exposes a button component</p>
        {/* @ts-ignore */}
        <Button onClick={handleClick} variant="primary">
          Click Me!
        </Button>
      </div>
    </StyledApp>
  );
}

export default App;
