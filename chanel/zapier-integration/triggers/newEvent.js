const perform = async (z, bundle) => {
  const response = await z.request({
    url: `${bundle.authData.baseUrl}/api/events/${bundle.inputData.event_id}`,
  });
  const event = response.data;
  event.id = event.id || bundle.inputData.event_id;
  return [event];
};

module.exports = {
  key: 'new_event',
  noun: 'Event',
  display: {
    label: 'New Event (Poll)',
    description: 'Triggers when you check a specific event by ID. Useful for chaining into other Zaps after event creation.',
  },
  operation: {
    inputFields: [
      { key: 'event_id', label: 'Event ID', type: 'string', required: true, helpText: 'The event ID to watch.' },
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
      { key: 'is_assigned', label: 'Assigned?' },
    ],
  },
};
