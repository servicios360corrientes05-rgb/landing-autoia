# Deploy AutoIA Landing a Railway.app

## Paso 1: Subir a GitHub

```bash
cd landing-saas
git init
git add .
git commit -m "feat: landing AutoIA - lista para produccion"
git remote add origin https://github.com/TU_USUARIO/landing-autoia.git
git push -u origin main
```

## Paso 2: Crear proyecto en Railway

1. Ir a [railway.app](https://railway.app) y loguearse con GitHub
2. Click en **"New Project"** > **"Deploy from GitHub repo"**
3. Seleccionar el repositorio `landing-autoia`
4. Railway detecta automaticamente Next.js y empieza a buildear

## Paso 3: Configurar Variables de Entorno

En el Dashboard de Railway > tu proyecto > **Variables** > **Raw Editor**, pegar:

```
RESEND_API_KEY=re_tu_clave_de_resend
NEXT_PUBLIC_GA_ID=G-TU_ID_DE_GOOGLE_ANALYTICS
NEXT_PUBLIC_META_PIXEL_ID=TU_PIXEL_ID_DE_FACEBOOK
NEXT_PUBLIC_URL=https://tudominio.railway.app
MP_ACCESS_TOKEN=APP_USR-tu_token_de_mercadopago
MP_PUBLIC_KEY=APP_USR-tu_public_key_de_mercadopago
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
```

**Variables criticas que necesitas tener a mano:**

| Variable | Donde obtenerla |
|----------|-----------------|
| `RESEND_API_KEY` | [resend.com/api-keys](https://resend.com/api-keys) |
| `MP_ACCESS_TOKEN` | [mercadopago.com.ar/developers](https://www.mercadopago.com.ar/developers) > Credenciales |
| `MP_PUBLIC_KEY` | Mismo lugar que el token |
| `NEXT_PUBLIC_SUPABASE_URL` | [supabase.com](https://supabase.com) > Tu proyecto > Settings > API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Mismo lugar que la URL |
| `NEXT_PUBLIC_GA_ID` | [analytics.google.com](https://analytics.google.com) > Administrador |
| `NEXT_PUBLIC_META_PIXEL_ID` | [business.facebook.com](https://business.facebook.com) |

## Paso 4: Dominio Personalizado (Opcional)

1. En Railway > tu proyecto > **Settings** > **Networking**
2. Click en **"Custom Domain"**
3. Agregar tu dominio (ej: `autoia.com.ar`)
4. Copiar los registros DNS que Railway te da y configurarlos en tu registrador de dominio

## Paso 5: Verificar

1. Ir a la URL que Railway te asigno (ej: `https://autoia-landing-production.up.railway.app`)
2. Verificar que cargue correctamente
3. Probar el modal de "Pedir el alta"
4. Probar el chat flotante

## Comandos utiles

```bash
# Ver logs en tiempo real
railway logs

# Variables de entorno
railway variables

# Redesplegar despues de un push
railway up
```

## Notas

- El build usa `eslint: ignoreDuringBuilds: true` para evitar bloqueos por warnings
- El sitio es 100% estatico (SSG), asi que es muy rapido
- Railway asigna una URL automatica, pero podes usar tu dominio propio
- Los archivos markdown del blog se sirven desde `content/blog/`
