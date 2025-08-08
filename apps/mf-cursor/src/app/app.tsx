import styled from '@emotion/styled';
import NxWelcome from './nx-welcome';
import RemoteButton from './remote-button';

import { Route, Routes, Link } from 'react-router-dom';

const StyledApp = styled.div`
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const MicrofrontendSection = styled.div`
  margin: 40px 0;
  padding: 20px;
  border: 2px solid #007bff;
  border-radius: 8px;
  background-color: #f8f9fa;
`;

export function App() {
  const handleRemoteButtonClick = () => {
    alert('Remote button clicked from main app!');
  };

  return (
    <StyledApp>
      {/* @ts-ignore */}
      <NxWelcome title="@mf-cursor/mf-cursor" />

      <MicrofrontendSection>
        <h2>Microfrontend Integration</h2>
        <p>This button below is loaded from the button-app microfrontend:</p>
        {/* @ts-ignore */}
        <RemoteButton 
          onClick={handleRemoteButtonClick} 
          variant="primary"
        >
          Remote Button from Microfrontend
        </RemoteButton>
      </MicrofrontendSection>

      {/* START: routes */}
      {/* These routes and navigation have been generated for you */}
      {/* Feel free to move and update them to fit your needs */}
      <br />
      <hr />
      <br />
      <div role="navigation">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/page-2">Page 2</Link>
          </li>
        </ul>
      </div>
      <Routes>
        <Route
          path="/"
          element={
            <div>
              This is the generated root route.{' '}
              <Link to="/page-2">Click here for page 2.</Link>
            </div>
          }
        />
        <Route
          path="/page-2"
          element={
            <div>
              <Link to="/">Click here to go back to root page.</Link>
            </div>
          }
        />
      </Routes>
      {/* END: routes */}
    </StyledApp>
  );
}

export default App;
