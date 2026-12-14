export const isMockOAuthEnabled =
  process.env.NODE_ENV !== 'production' || process.env.E2E_MOCK_OAUTH === 'true';
