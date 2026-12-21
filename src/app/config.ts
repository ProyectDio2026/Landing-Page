import { environment } from '../environments/environment';

/** Portal de inicio de sesión (proyecto Login). La dirección depende de la configuración de compilación. */
export const PORTAL_URL = environment.portalUrl;
export const PORTAL_LOGIN_URL = `${PORTAL_URL}/login`;
