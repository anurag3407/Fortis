/**
 * Configuration utility for decoding the single FORTIS_CONFIG environment variable
 */

interface FortisConfig {
  mongodbUri: string;
  adminPasskey: string;
  jwtSecret: string;
  appUrl: string;
}

let cachedConfig: FortisConfig | null = null;

export function getConfig(): FortisConfig {
  if (cachedConfig) {
    return cachedConfig;
  }

  const configString = process.env.FORTIS_CONFIG;
  
  if (!configString) {
    throw new Error('FORTIS_CONFIG environment variable is not set');
  }

  try {
    // Decode base64 config
    const decoded = Buffer.from(configString, 'base64').toString('utf-8');
    const [mongodbUri, adminPasskey, jwtSecret, appUrl] = decoded.split('|');

    if (!mongodbUri || !adminPasskey || !jwtSecret || !appUrl) {
      throw new Error('Invalid FORTIS_CONFIG format. Expected: mongodb_uri|admin_passkey|jwt_secret|app_url');
    }

    cachedConfig = {
      mongodbUri,
      adminPasskey,
      jwtSecret,
      appUrl,
    };

    return cachedConfig;
  } catch (error) {
    throw new Error(`Failed to parse FORTIS_CONFIG: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

// Export individual config values for convenience
export const config = {
  get mongodbUri() {
    return getConfig().mongodbUri;
  },
  get adminPasskey() {
    return getConfig().adminPasskey;
  },
  get jwtSecret() {
    return getConfig().jwtSecret;
  },
  get appUrl() {
    return getConfig().appUrl;
  },
};
