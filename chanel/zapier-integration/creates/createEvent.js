const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: `${bundle.authData.baseUrl}/api/events`,
    headers: { 'Content-Type': 'application/json' },
    body: {
      name: bundle.inputData.name,
      admin_pin: bundle.inputData.admin_pin,
      budget: bundle.inputData.budget || 0,
      event_date: bundle.inputData.event_date || null,
    },
  });
  return response.data;
};

module.exports = {
  key: 'create_event',
  noun: 'Event',
  display: {
    label: 'Create Event',
    description: 'Creates a new Secret Santa event.',
  },
  operation: {
    inputFields: [
      { key: 'name', label: 'Event Name', type: 'string', required: true },
      { key: 'admin_pin', label: 'Admin PIN', type: 'string', required: true, helpText: 'PIN to manage this event.' },
      { key: 'budget', label: 'Gift Budget', type: 'number', required: false },
      { key: 'event_date', label: 'Event Date', type: 'string', required: false, helpText: 'e.g. 2026-12-25' },
    ],
    perform,
    sample: {
      id: 'A1B2C3D4',
      name: 'Office Party 2026',
      budget: 25,
      event_date: '2026-12-25',
      is_assigned: false,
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
