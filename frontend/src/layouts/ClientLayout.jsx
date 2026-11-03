import React from 'react';
import { Container } from 'semantic-ui-react';

export function ClientLayout({ children }) {
  return (
    <div className="client-layout">
      <Container>
        {children}
      </Container>
    </div>
  );
}

