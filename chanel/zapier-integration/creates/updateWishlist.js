const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: `${bundle.authData.baseUrl}/api/reveal/${bundle.inputData.token}/wishlist`,
    headers: { 'Content-Type': 'application/json' },
    body: {
      wishlist: bundle.inputData.wishlist,
    },
  });
  return response.data;
};

module.exports = {
  key: 'update_wishlist',
  noun: 'Wishlist',
  display: {
    label: 'Update Wishlist',
    description: "Updates a participant's wishlist using their reveal token.",
  },
  operation: {
    inputFields: [
      { key: 'token', label: 'Reveal Token', type: 'string', required: true },
      { key: 'wishlist', label: 'Wishlist', type: 'text', required: true, helpText: 'Gift ideas or wish list items.' },
    ],
    perform,
    sample: { ok: true },
    outputFields: [{ key: 'ok', label: 'Success' }],
  },
};
