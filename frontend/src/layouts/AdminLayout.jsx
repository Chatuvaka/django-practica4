import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Container, Menu, Button, Icon, Loader } from 'semantic-ui-react';
import { useAuth } from '../hooks/useAuth';

export function AdminLayout({ children }) {
  const { auth, logout } = useAuth();

  // Cargando estado de autenticación
  if (auth === undefined) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Loader active inline="centered" size="large">
          Cargando sesión...
        </Loader>
      </div>
    );
  }

  // Redirigir a login si no está autenticado
  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  const user = auth.me || {};
  const displayName = user.nombre || user.first_name || user.email;

  return (
    <div className="admin-layout">
      <Menu fixed="top" inverted borderless className="admin-nav">
        <Container>
          <Menu.Item as={Link} to="/dashboard" header className="brand-logo">
            <Icon name="shopping bag" /> Tienda Online
          </Menu.Item>
          <Menu.Menu position="right">
            <Menu.Item className="user-greeting">
              <Icon name="user circle" /> Hola, <strong>{displayName}</strong>
            </Menu.Item>
            <Menu.Item>
              <Button color="red" size="small" onClick={logout}>
                <Icon name="sign-out" /> Cerrar Sesión
              </Button>
            </Menu.Item>
          </Menu.Menu>
        </Container>
      </Menu>

      <div className="admin-content">
        <Container>
          {children}
        </Container>
      </div>
    </div>
  );
}

