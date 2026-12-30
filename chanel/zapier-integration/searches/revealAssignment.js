const perform = async (z, bundle) => {
  const response = await z.request({
    url: `${bundle.authData.baseUrl}/api/reveal/${bundle.inputData.token}`,
  });
  return [response.data];
};

module.exports = {
  key: 'reveal_assignment',
  noun: 'Assignment',
  display: {
    label: 'Reveal Assignment',
    description: "Reveals who a participant was assigned to buy a gift for, using their reveal token.",
  },
  operation: {
    inputFields: [
      { key: 'token', label: 'Reveal Token', type: 'string', required: true },
    ],
    perform,
    sample: {
      giver_name: 'Alice',
      receiver_name: 'Bob',
      receiver_wishlist: 'Books, coffee mug',
      budget: 25,
      event_name: 'Office Party 2026',
      event_date: '2026-12-25',
    },
    outputFields: [
      { key: 'giver_name', label: 'Your Name' },
      { key: 'receiver_name', label: 'Giving To' },
      { key: 'receiver_wishlist', label: 'Their Wishlist' },
      { key: 'budget', label: 'Budget' },
      { key: 'event_name', label: 'Event Name' },
      { key: 'event_date', label: 'Event Date' },
    ],
  },
};
