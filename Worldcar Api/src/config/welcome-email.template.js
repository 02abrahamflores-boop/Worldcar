const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (character) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });

export const createWelcomeEmailTemplate = (person = {}) => {
  const nombre = typeof person.nombre === 'string' ? person.nombre.trim() : '';
  const apellido = typeof person.apellido === 'string' ? person.apellido.trim() : '';
  const fullName = [nombre, apellido].filter(Boolean).join(' ') || 'nuevo usuario';

  return {
    text: `Hola ${fullName}, te damos la bienvenida a Worldcar. Tu cuenta ya está lista para que comiences.`,
    html: `<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bienvenido a Worldcar</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f1f4f8;font-family:Arial,Helvetica,sans-serif;color:#17263c;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f1f4f8;padding:36px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:28px 40px;background-color:#10243a;color:#ffffff;">
                <div style="font-size:20px;font-weight:700;letter-spacing:2px;">WORLDCAR</div>
                <div style="margin-top:7px;color:#b9c9d9;font-size:12px;letter-spacing:1.5px;">MOVILIDAD CONFIABLE</div>
              </td>
            </tr>
            <tr>
              <td style="padding:42px 40px 36px;">
                <div style="margin-bottom:14px;color:#b27a2c;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">Tu cuenta está lista</div>
                <h1 style="margin:0 0 18px;color:#10243a;font-size:30px;line-height:1.2;">Te damos la bienvenida</h1>
                <p style="margin:0 0 14px;color:#34465b;font-size:16px;line-height:1.7;">Hola <strong style="color:#10243a;">${escapeHtml(fullName)}</strong>,</p>
                <p style="margin:0;color:#526174;font-size:15px;line-height:1.8;">Gracias por registrarte en Worldcar. Nos alegra tenerte con nosotros. Tu cuenta ya está lista para que comiences a disfrutar de nuestros servicios.</p>
                <div style="margin-top:30px;padding-top:20px;border-top:1px solid #e7ebf0;color:#718096;font-size:13px;line-height:1.7;">Si no realizaste este registro, puedes ignorar este mensaje.</div>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 40px;background-color:#f8fafc;color:#8793a1;font-size:12px;line-height:1.6;">© Worldcar · Este es un mensaje automático, por favor no respondas a este correo.</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
};
