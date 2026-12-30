const test = async (z, bundle) => {
  // Verify the base URL is reachable by hitting the root
  const response = await z.request({ url: `${bundle.authData.baseUrl}/` });
  if (response.status !== 200) {
    throw new z.errors.Error('Cannot reach Secret Santa server', 'AuthenticationError', response.status);
  }
  return { baseUrl: bundle.authData.baseUrl };
};

const addBaseUrl = (request, z, bundle) => {
  if (bundle.authData.adminPin) {
    request.headers = request.headers || {};
    request.headers['X-Admin-Pin'] = bundle.authData.adminPin;
  }
  return request;
};

module.exports = {
  type: 'custom',
  fields: [
    {
      key: 'baseUrl',
      label: 'Secret Santa Server URL',
      type: 'string',
      required: true,
      helpText: 'The base URL of your Secret Santa app (e.g. https://your-app.onrender.com)',
    },
    {
      key: 'adminPin',
      label: 'Default Admin PIN',
      type: 'string',
      required: false,
      helpText: 'Optional default admin PIN for event management.',
    },
  ],
  test,
  connectionLabel: 'Secret Santa ({{baseUrl}})',
};

module.exports.befores = [addBaseUrl];
