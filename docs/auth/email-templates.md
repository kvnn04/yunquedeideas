# Templates de email de Supabase Auth

**Estado objetivo:** Confirm email **ON** (encender en el Dashboard antes del
go-live; el código ya está listo). Sin email confirmado no hay sesión (el login
queda bloqueado) y el checkout responde `409 EMAIL_NOT_VERIFIED` como defensa
en profundidad.

El callback acepta dos caminos:

- `{{ .TokenHash }}` + `type=email|recovery` → `supabase.auth.verifyOtp()`.
  **Funciona desde cualquier dispositivo o navegador** y es el camino que usan
  estos templates.
- `?code=` (PKCE) → `exchangeCodeForSession()`. Queda soportado para OAuth, la
  recuperación y cualquier template que todavía use `{{ .ConfirmationURL }}`,
  pero solo funciona en el mismo navegador donde se pidió el correo.

---

## 1. Configuración previa en Supabase

1. **Authentication → Providers → Email**
   - **Confirm email: ON**.
   - **Email OTP Expiration: `86400`** (24 horas, alineado con la spec R7).
2. **Authentication → URL Configuration**
   - **Site URL:** el dominio canónico, **sin barra final**.
     - Producción: `https://tu-dominio.com`
     - TEST/local: `http://localhost:3000`
   - **Redirect URLs:** agregar `https://tu-dominio.com/auth/callback` y
     `http://localhost:3000/auth/callback` si vas a probar en local.
   - Los templates usan `{{ .SiteURL }}`; si Site URL queda en `localhost`, los
     correos de producción también apuntarán a localhost. Usá un proyecto de
     Supabase por entorno o cambiá Site URL antes de desplegar.
3. **Authentication → Emails** → pegar los templates de abajo.
4. **SMTP (recomendado para producción):** Supabase → Authentication → SMTP
   Settings con Resend:
   - Host: `smtp.resend.com`
   - Puerto: `465` (SSL) o `587` (STARTTLS)
   - Usuario: `resend`
   - Contraseña: la `RESEND_API_KEY`
   - Sender: un remitente de un dominio verificado en Resend (el mismo
     `EMAIL_FROM` de la app).
   Sin SMTP propio, el servicio de Supabase tiene límites bajos y un remitente
   genérico; con Confirm email ON cada registro y cada reenvío consume cupo.

---

## 2. Template “Confirm signup”

**Asunto**

```text
Confirmá tu email — Yunque de Ideas
```

**HTML**

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Confirmá tu email</title>
  </head>
  <body style="margin:0;padding:0;background:#f3ede3;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3ede3;padding:32px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fffaf3;border:1px solid #e5d9c7;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 8px;font-family:Arial,Helvetica,sans-serif;">
                <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#b88a4e;font-weight:bold;">
                  Yunque de Ideas
                </div>
                <h1 style="margin:12px 0 0;font-size:26px;line-height:1.25;color:#1c1917;">
                  Confirmá tu email
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 32px 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#44403c;">
                <p style="margin:0 0 14px;">
                  Recibimos un registro con <strong>{{ .Email }}</strong> en Yunque de Ideas.
                  Tocá el botón para confirmar tu email y activar la cuenta.
                </p>
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
                  <tr>
                    <td style="border-radius:10px;background:#b88a4e;">
                      <a
                        href="{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&amp;type=email"
                        style="display:inline-block;padding:14px 24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;color:#fffaf3;text-decoration:none;border-radius:10px;"
                      >
                        Confirmar mi email
                      </a>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 14px;">
                  El link vence en <strong>24 horas</strong> y se puede abrir desde
                  cualquier dispositivo o navegador.
                </p>
                <p style="margin:0 0 8px;color:#78716c;font-size:13px;">
                  Si no creaste esta cuenta, ignorá este correo. Nadie puede confirmar
                  tu email sin este link.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 32px 28px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:#a8a29e;border-top:1px solid #eee5d8;">
                Yunque de Ideas · Este es un correo automático, no respondas a esta dirección.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
```

**Texto plano (opcional, si tu panel tiene campo de texto)**

```text
Confirmá tu email — Yunque de Ideas

Recibimos un registro con {{ .Email }} en Yunque de Ideas.
Abrí este link para confirmarlo y activar tu cuenta:

{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=email

El link vence en 24 horas y se puede abrir desde cualquier dispositivo o navegador.

Si no creaste esta cuenta, ignorá este correo. Nadie puede confirmar tu email sin este link.
```

---

## 3. Template “Reset password” (recuperación)

**Asunto**

```text
Elegí una nueva contraseña — Yunque de Ideas
```

**HTML**

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Elegí una nueva contraseña</title>
  </head>
  <body style="margin:0;padding:0;background:#f3ede3;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3ede3;padding:32px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#fffaf3;border:1px solid #e5d9c7;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px 8px;font-family:Arial,Helvetica,sans-serif;">
                <div style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#b88a4e;font-weight:bold;">
                  Yunque de Ideas
                </div>
                <h1 style="margin:12px 0 0;font-size:26px;line-height:1.25;color:#1c1917;">
                  Elegí una nueva contraseña
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:14px 32px 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#44403c;">
                <p style="margin:0 0 14px;">
                  Pediste restablecer la contraseña de <strong>{{ .Email }}</strong>.
                  Tocá el botón para elegir una nueva.
                </p>
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0;">
                  <tr>
                    <td style="border-radius:10px;background:#b88a4e;">
                      <a
                        href="{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&amp;type=recovery"
                        style="display:inline-block;padding:14px 24px;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;color:#fffaf3;text-decoration:none;border-radius:10px;"
                      >
                        Elegir nueva contraseña
                      </a>
                    </td>
                  </tr>
                </table>
                <p style="margin:0 0 14px;">
                  El link vence en <strong>24 horas</strong> y se puede abrir desde
                  cualquier dispositivo o navegador.
                </p>
                <p style="margin:0 0 8px;color:#78716c;font-size:13px;">
                  Si no pediste este cambio, ignorá este correo: tu contraseña actual
                  sigue funcionando.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:22px 32px 28px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;color:#a8a29e;border-top:1px solid #eee5d8;">
                Yunque de Ideas · Este es un correo automático, no respondas a esta dirección.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
```

**Texto plano (opcional)**

```text
Elegí una nueva contraseña — Yunque de Ideas

Pediste restablecer la contraseña de {{ .Email }}.
Abrí este link para elegir una nueva:

{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=recovery

El link vence en 24 horas y se puede abrir desde cualquier dispositivo o navegador.

Si no pediste este cambio, ignorá este correo: tu contraseña actual sigue funcionando.
```

---

## 4. Cómo probarlo

1. Registrate con un email real en `/auth`. Debe aparecer el aviso “Si es la
   primera vez que usás este email…” y el botón **Reenviar email de
   confirmación**; no debe abrir el editor.
2. Abrí el correo en **otro navegador o en el celular**. El link debe caer en
   `/auth/callback?token_hash=…&type=email` y terminar en `/editor` con sesión.
3. Cerrá sesión e intentá entrar sin confirmar (con un usuario de prueba):
   el login debe fallar con “Falta confirmar este email” y ofrecer reenvío.
4. Abrí un link ya usado o vencido: debe volver a `/auth` con el aviso
   “El link para confirmar tu email venció o no es válido…”, no un error técnico.
5. Pedí recuperación de contraseña y abrí el correo en otro dispositivo: debe
   llegar a `/auth/restablecer` con sesión temporal y permitir guardar la nueva
   contraseña.
