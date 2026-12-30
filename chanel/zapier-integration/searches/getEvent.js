const perform = async (z, bundle) => {
  const response = await z.request({
    url: `${bundle.authData.baseUrl}/api/events/${bundle.inputData.event_id}`,
  });
  return [response.data];
};

module.exports = {
  key: 'get_event',
  noun: 'Event',
  display: {
    label: 'Find Event',
    description: 'Finds a Secret Santa event by its ID.',
  },
  operation: {
    inputFields: [
      { key: 'event_id', label: 'Event ID', type: 'string', required: true },
    ],
    perform,
    sample: {
      id: 'A1B2C3D4',
      name: 'Office Party 2026',
      budget: 25,
      event_date: '2026-12-25',
      is_assigned: false,
      participants: [],
    },
    outputFields: [
      { key: 'id', label: 'Event ID' },
      { key: 'name', label: 'Event Name' },
      { key: 'budget', label: 'Budget' },
      { key: 'event_date', label: 'Event Date' },
      { key: 'is_assigned', label: 'Assigned?' },
    ],
  },
};
