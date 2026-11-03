const API_URL = import.meta.env.VITE_BASE_API_URL || 'http://localhost:8000';

/**
 * Petición para inicio de sesión y obtención de token JWT.
 */
export async function loginApi(formData) {
  try {
    const url = `${API_URL}/api/auth/token/`;
    console.log('url', url);

    const params = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) {
      const errorMsg =
        result.detail ||
        result.message ||
        'Usuario o contraseña incorrecta';
      throw new Error(errorMsg);
    }

    return result;
  } catch (error) {
    throw error;
  }
}

/**
 * Petición para obtener los datos personales del usuario autenticado (/api/auth/me/).
 */
export async function getMeApi(token) {
  try {
    const url = `${API_URL}/api/auth/me/`;
    const params = {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 200) {
      throw new Error(result.detail || 'Error al obtener datos del usuario');
    }

    return result;
  } catch (error) {
    throw error;
  }
}

/**
 * Petición para registrar un nuevo usuario en la plataforma.
 */
export async function registerApi(formData) {
  try {
    const url = `${API_URL}/api/auth/register/`;
    console.log('url', url);

    const payload = {
      email: formData.email,
      password: formData.password,
      first_name: formData.first_name || formData.nombre || '',
      last_name: formData.last_name || formData.apellido || '',
      telefono: formData.telefono || '',
      username: formData.username || formData.email.split('@')[0],
    };

    const params = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    };

    const response = await fetch(url, params);
    const result = await response.json();

    if (response.status !== 201 && response.status !== 200) {
      let errMsg = 'No se pudo crear el usuario';
      if (result.email) errMsg = result.email[0];
      else if (result.password) errMsg = result.password[0];
      else if (result.username) errMsg = result.username[0];
      else if (result.detail) errMsg = result.detail;
      else if (result.message) errMsg = result.message;
      throw new Error(errMsg);
    }

    return result;
  } catch (error) {
    throw error;
  }
}

