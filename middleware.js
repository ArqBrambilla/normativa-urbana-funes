// Protege todo el sitio con usuario/contraseña (HTTP Basic Auth).
// Las credenciales se configuran como variables de entorno en Vercel
// (Project Settings → Environment Variables): SITE_USER y SITE_PASS.
// Si no están configuradas, el sitio queda bloqueado por defecto (nadie entra),
// en vez de quedar accidentalmente abierto.

export const config = {
  matcher: '/(.*)',
};

export default function middleware(request) {
  const expectedUser = process.env.SITE_USER;
  const expectedPass = process.env.SITE_PASS;

  const authHeader = request.headers.get('authorization');
  if (authHeader && expectedUser && expectedPass) {
    const [scheme, encoded] = authHeader.split(' ');
    if (scheme === 'Basic' && encoded) {
      const decoded = atob(encoded);
      const sep = decoded.indexOf(':');
      const user = decoded.slice(0, sep);
      const pass = decoded.slice(sep + 1);
      if (user === expectedUser && pass === expectedPass) {
        return; // credenciales correctas, deja pasar
      }
    }
  }

  return new Response('Acceso restringido', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Normativa urbana de Funes"' },
  });
}
