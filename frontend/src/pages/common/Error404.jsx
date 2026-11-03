import React from 'react';
import { Container, Header, Icon, Button } from 'semantic-ui-react';
import { Link } from 'react-router-dom';

export function Error404() {
  return (
    <div className="error-404-page">
      <Container textAlign="center">
        <Icon name="compass outline" size="massive" color="teal" />
        <Header as="h1" size="huge">
          404 - Página no encontrada
        </Header>
        <p>La ruta que buscas no existe o ha sido movida.</p>
        <Button as={Link} to="/dashboard" primary size="large">
          <Icon name="home" /> Ir al Dashboard
        </Button>
      </Container>
    </div>
  );
}

export default Error404;

