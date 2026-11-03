import React, { useState } from 'react';
import { Button, Form, Icon, Grid } from 'semantic-ui-react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { registerApi } from '../../api/user';

export function Register() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: initialValues(),
    validationSchema: validationSchema(),
    onSubmit: async (formValues) => {
      setLoading(true);
      try {
        const response = await registerApi(formValues);
        console.log('Usuario registrado:', response);
        toast.success('¡Registro exitoso! Ya puedes iniciar sesión con tus credenciales.');
        navigate('/login');
      } catch (error) {
        toast.error(error.message || 'Error al registrar usuario');
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="register-admin">
      <div className="register-admin__content">
        <div className="login-header">
          <Icon name="user plus" size="huge" color="teal" />
          <h1>Crear Cuenta</h1>
          <p className="subtitle">Únete a Tienda Online en sencillos pasos</p>
        </div>

        <Form className="register-form-admin" onSubmit={formik.handleSubmit} loading={loading}>
          <Grid columns={2} stackable>
            <Grid.Column>
              <Form.Field>
                <label>Nombre</label>
                <Form.Input
                  name="first_name"
                  placeholder="Tu nombre"
                  value={formik.values.first_name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.first_name && formik.errors.first_name ? { content: formik.errors.first_name } : false}
                />
              </Form.Field>
            </Grid.Column>
            <Grid.Column>
              <Form.Field>
                <label>Apellido</label>
                <Form.Input
                  name="last_name"
                  placeholder="Tu apellido"
                  value={formik.values.last_name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.last_name && formik.errors.last_name ? { content: formik.errors.last_name } : false}
                />
              </Form.Field>
            </Grid.Column>
          </Grid>

          <Grid columns={2} stackable>
            <Grid.Column>
              <Form.Field>
                <label>Nombre de Usuario</label>
                <Form.Input
                  name="username"
                  placeholder="usuario123"
                  icon="user"
                  iconPosition="left"
                  value={formik.values.username}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/\s+/g, '');
                    formik.setFieldValue('username', clean);
                  }}
                  onBlur={formik.handleBlur}
                  error={formik.touched.username && formik.errors.username ? { content: formik.errors.username } : false}
                />
              </Form.Field>
            </Grid.Column>
            <Grid.Column>
              <Form.Field>
                <label>Teléfono</label>
                <Form.Input
                  name="telefono"
                  placeholder="5551234567"
                  icon="phone"
                  iconPosition="left"
                  value={formik.values.telefono}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                />
              </Form.Field>
            </Grid.Column>
          </Grid>

          <Form.Field>
            <label>Correo Electrónico</label>
            <Form.Input
              name="email"
              type="email"
              placeholder="correo@ejemplo.com"
              icon="mail"
              iconPosition="left"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.email && formik.errors.email ? { content: formik.errors.email } : false}
            />
          </Form.Field>

          <Grid columns={2} stackable>
            <Grid.Column>
              <Form.Field>
                <label>Contraseña</label>
                <Form.Input
                  name="password"
                  type="password"
                  placeholder="Mínimo 8 caracteres"
                  icon="lock"
                  iconPosition="left"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.password && formik.errors.password ? { content: formik.errors.password } : false}
                />
              </Form.Field>
            </Grid.Column>
            <Grid.Column>
              <Form.Field>
                <label>Confirmar Contraseña</label>
                <Form.Input
                  name="password_confirm"
                  type="password"
                  placeholder="Repite la contraseña"
                  icon="lock"
                  iconPosition="left"
                  value={formik.values.password_confirm}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.password_confirm && formik.errors.password_confirm ? { content: formik.errors.password_confirm } : false}
                />
              </Form.Field>
            </Grid.Column>
          </Grid>

          <Button
            type="submit"
            content="Registrarse"
            primary
            fluid
            size="large"
            disabled={loading}
          />
        </Form>

        <div className="auth-footer">
          <p>
            ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión aquí</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function initialValues() {
  return {
    first_name: '',
    last_name: '',
    username: '',
    telefono: '',
    email: '',
    password: '',
    password_confirm: '',
  };
}

function validationSchema() {
  return Yup.object({
    username: Yup.string()
      .required('El nombre de usuario es obligatorio')
      .matches(/^\S*$/, 'El nombre de usuario no debe contener espacios'),
    email: Yup.string()
      .email('Correo electrónico no válido')
      .required('El correo electrónico es obligatorio'),
    password: Yup.string()
      .required('La contraseña es obligatoria')
      .min(8, 'La contraseña debe tener al menos 8 caracteres'),
    password_confirm: Yup.string()
      .required('Debes confirmar la contraseña')
      .oneOf([Yup.ref('password'), null], 'Las contraseñas no coinciden'),
  });
}

