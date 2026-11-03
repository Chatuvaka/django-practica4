import React from 'react';
import { Container, Header, Button, Icon, Segment } from 'semantic-ui-react';
import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div className="home-page" style={{ padding: '60px 0' }}>
      <Container textAlign="center">
        <Segment placeholder raised>
          <Header icon>
            <Icon name="shopping cart" color="teal" />
            Bienvenido a Tienda Online
          </Header>
          <p>Plataforma de comercio electrónico con Django REST Framework y React</p>
          <Segment.Inline>
            <Button as={Link} to="/login" primary size="large">
              Iniciar Sesión
            </Button>
            <Button as={Link} to="/register" secondary size="large">
              Registrarse
            </Button>
          </Segment.Inline>
        </Segment>
      </Container>
    </div>
  );
}

