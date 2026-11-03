import React, { useState } from 'react';
import { Button, Form, Message, Icon } from 'semantic-ui-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { loginApi } from '../../api/user';
import { useAuth } from '../../hooks/useAuth';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: initialValues(),
    validationSchema: validationSchema(),
    onSubmit: async (formValues) => {
      setLoading(true);
      try {
        const response = await loginApi(formValues);
        const { access } = response;

        // Log para la evidencia de consola requerida por el manual
        console.log('Login exitoso. Token recibido:');
        console.log(access);

        await login(access);
        toast.success('¡Inicio de sesión exitoso!');
        navigate('/dashboard');
      } catch (error) {
        toast.error(error.message || 'Error al iniciar sesión');
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="login-admin">
      <div className="login-admin__content">
        <div className="login-header">
          <Icon name="shopping cart" size="huge" color="teal" />
          <h1>Tienda Online</h1>
          <p className="subtitle">Accede a tu cuenta para continuar</p>
        </div>

        <Form className="login-form-admin" onSubmit={formik.handleSubmit} loading={loading}>
          <Form.Field>
            <label>Correo Electrónico</label>
            <Form.Input
              name="email"
              type="email"
              placeholder="ejemplo@correo.com"
              icon="mail"
              iconPosition="left"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && formik.errors.email ? { content: formik.errors.email } : false}
            />
          </Form.Field>

          <Form.Field>
            <label>Contraseña</label>
            <Form.Input
              name="password"
              type="password"
              placeholder="Tu contraseña"
              icon="lock"
              iconPosition="left"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && formik.errors.password ? { content: formik.errors.password } : false}
            />
          </Form.Field>

          <Button
            type="submit"
            content="Iniciar Sesión"
            primary
            fluid
            size="large"
            disabled={loading}
          />
        </Form>

        <div className="auth-footer">
          <p>
            ¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function initialValues() {
  return {
    email: '',
    password: '',
  };
}

function validationSchema() {
  return Yup.object({
    email: Yup.string()
      .email('Correo electrónico no válido')
      .required('El correo electrónico es obligatorio'),
    password: Yup.string()
      .required('La contraseña es obligatoria')
      .min(6, 'La contraseña debe tener al menos 6 caracteres'),
  });
}

