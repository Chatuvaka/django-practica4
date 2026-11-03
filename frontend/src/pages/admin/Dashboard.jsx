import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  Icon,
  Button,
  Segment,
  Header,
  Divider,
  Message,
  Placeholder,
  Label,
} from 'semantic-ui-react';
import { useAuth } from '../../hooks/useAuth';

export function Dashboard() {
  const { auth, logout } = useAuth();
  const user = auth?.me || {};

  // Estado para la API de Terceros (Advice Slip API)
  const [advice, setAdvice] = useState('');
  const [adviceId, setAdviceId] = useState(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [adviceError, setAdviceError] = useState(null);

  // Estado para consulta del servicio SOAP integrado en Django
  const [soapData, setSoapData] = useState(null);
  const [loadingSoap, setLoadingSoap] = useState(false);
  const [soapError, setSoapError] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState('MX');

  // Función para consumir API externa de terceros (Frases/Consejos motivacionales)
  const fetchAdvice = async () => {
    setLoadingAdvice(true);
    setAdviceError(null);
    try {
      // Usar timestamp para evitar caché del navegador
      const response = await fetch(`https://api.adviceslip.com/advice?t=${new Date().getTime()}`);
      if (!response.ok) {
        throw new Error('Error al conectar con la API de consejos.');
      }
      const data = await response.json();
      if (data && data.slip) {
        setAdvice(data.slip.advice);
        setAdviceId(data.slip.id);
      } else {
        throw new Error('Formato de respuesta inesperado.');
      }
    } catch (err) {
      console.error('Error en API externa:', err);
      setAdviceError('No se pudo obtener el consejo externo. Intenta nuevamente.');
    } finally {
      setLoadingAdvice(false);
    }
  };

  // Función para consultar el servicio SOAP de países desde Django
  const fetchSoapCountry = async (countryCode = 'MX') => {
    setLoadingSoap(true);
    setSoapError(null);
    try {
      const apiUrl = import.meta.env.VITE_BASE_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/api/soap/country/${countryCode}/`);
      if (!response.ok) {
        throw new Error(`Error ${response.status}: no se pudo consultar el servicio SOAP.`);
      }
      const data = await response.json();
      setSoapData(data);
    } catch (err) {
      console.error('Error al consultar servicio SOAP:', err);
      setSoapError('Servicio SOAP temporalmente no disponible.');
    } finally {
      setLoadingSoap(false);
    }
  };

  // Cargar datos al montar el componente
  useEffect(() => {
    fetchAdvice();
    fetchSoapCountry('MX');
  }, []);

  return (
    <div className="dashboard-page">
      {/* Banner de Bienvenida */}
      <Segment raised color="teal" className="welcome-banner">
        <Grid stackable columns={2} verticalAlign="middle">
          <Grid.Column width={11}>
            <Header as="h1">
              <Icon name="gem" color="teal" />
              <Header.Content>
                Panel de Control — Tienda Online
                <Header.Subheader>
                  Bienvenido, <strong>{user.nombre || user.first_name || 'Usuario'} {user.apellido || user.last_name || ''}</strong> ({user.email})
                </Header.Subheader>
              </Header.Content>
            </Header>
            <p>
              Sesión iniciada correctamente mediante <strong>JSON Web Token (JWT)</strong>.
            </p>
          </Grid.Column>
          <Grid.Column width={5} textAlign="right">
            <Button color="red" basic inverted={false} onClick={logout}>
              <Icon name="power off" /> Cerrar Sesión
            </Button>
          </Grid.Column>
        </Grid>
      </Segment>

      <Grid stackable columns={3}>
        {/* Tarjeta 1: Datos Personales (Endpoint Propio Protegido) */}
        <Grid.Column>
          <Card fluid raised className="dashboard-card">
            <Card.Content>
              <Card.Header>
                <Icon name="id card outline" color="blue" /> Información Personal
              </Card.Header>
              <Card.Meta>Obtenido de /api/auth/me/</Card.Meta>
              <Divider />
              <Card.Description>
                <p><strong>ID de Usuario:</strong> {user.id || '—'}</p>
                <p><strong>Correo:</strong> {user.email || '—'}</p>
                <p><strong>Nombre:</strong> {user.nombre || user.first_name || '—'}</p>
                <p><strong>Apellido:</strong> {user.apellido || user.last_name || '—'}</p>
                <p><strong>Teléfono:</strong> {user.telefono || 'No registrado'}</p>
              </Card.Description>
            </Card.Content>
            <Card.Content extra>
              <Label color="green" size="small">
                <Icon name="lock" /> Endpoint Protegido con JWT
              </Label>
            </Card.Content>
          </Card>
        </Grid.Column>

        {/* Tarjeta 2: Widget API Externa de Terceros (Advice Slip API) */}
        <Grid.Column>
          <Card fluid raised className="dashboard-card">
            <Card.Content>
              <Card.Header>
                <Icon name="lightbulb" color="yellow" /> Consejo del Día (API REST de Terceros)
              </Card.Header>
              <Card.Meta>Consumo mediante fetch() a api.adviceslip.com</Card.Meta>
              <Divider />
              <Card.Description>
                {loadingAdvice ? (
                  <Placeholder>
                    <Placeholder.Paragraph>
                      <Placeholder.Line />
                      <Placeholder.Line />
                      <Placeholder.Line />
                    </Placeholder.Paragraph>
                  </Placeholder>
                ) : adviceError ? (
                  <Message negative size="small">
                    <Icon name="warning sign" /> {adviceError}
                  </Message>
                ) : (
                  <blockquote className="advice-quote">
                    "{advice}"
                    {adviceId && <span className="advice-id"> — Consejo #{adviceId}</span>}
                  </blockquote>
                )}
              </Card.Description>
            </Card.Content>
            <Card.Content extra>
              <Button
                color="teal"
                fluid
                size="small"
                onClick={fetchAdvice}
                loading={loadingAdvice}
                disabled={loadingAdvice}
              >
                <Icon name="refresh" /> Obtener Otro Consejo
              </Button>
            </Card.Content>
          </Card>
        </Grid.Column>

        {/* Tarjeta 3: Widget Servicio Web SOAP (Country Info) */}
        <Grid.Column>
          <Card fluid raised className="dashboard-card">
            <Card.Content>
              <Card.Header>
                <Icon name="globe" color="purple" /> Servicio Web SOAP (Zeep)
              </Card.Header>
              <Card.Meta>Django backend consumiendo WSDL externo</Card.Meta>
              <Divider />
              <Card.Description>
                <div style={{ marginBottom: '10px' }}>
                  <Button.Group size="mini" basic>
                    <Button active={selectedCountry === 'MX'} onClick={() => { setSelectedCountry('MX'); fetchSoapCountry('MX'); }}>MX</Button>
                    <Button active={selectedCountry === 'ES'} onClick={() => { setSelectedCountry('ES'); fetchSoapCountry('ES'); }}>ES</Button>
                    <Button active={selectedCountry === 'US'} onClick={() => { setSelectedCountry('US'); fetchSoapCountry('US'); }}>US</Button>
                    <Button active={selectedCountry === 'CO'} onClick={() => { setSelectedCountry('CO'); fetchSoapCountry('CO'); }}>CO</Button>
                    <Button active={selectedCountry === 'AR'} onClick={() => { setSelectedCountry('AR'); fetchSoapCountry('AR'); }}>AR</Button>
                  </Button.Group>
                </div>

                {loadingSoap ? (
                  <Placeholder>
                    <Placeholder.Paragraph>
                      <Placeholder.Line />
                      <Placeholder.Line />
                    </Placeholder.Paragraph>
                  </Placeholder>
                ) : soapError ? (
                  <Message negative size="small">
                    <Icon name="warning" /> {soapError}
                  </Message>
                ) : soapData ? (
                  <div className="soap-info">
                    <p><strong>País:</strong> {soapData.name} ({soapData.iso_code})</p>
                    <p><strong>Capital:</strong> {soapData.capital || '—'}</p>
                    <p><strong>Prefijo telefónico:</strong> +{soapData.phone_code}</p>
                    <p><strong>Moneda:</strong> {soapData.currency}</p>
                  </div>
                ) : null}
              </Card.Description>
            </Card.Content>
            <Card.Content extra>
              <Button
                color="purple"
                fluid
                size="small"
                onClick={() => fetchSoapCountry(selectedCountry)}
                loading={loadingSoap}
              >
                <Icon name="sync" /> Consultar SOAP ({selectedCountry})
              </Button>
            </Card.Content>
          </Card>
        </Grid.Column>
      </Grid>
    </div>
  );
}

export default Dashboard;

