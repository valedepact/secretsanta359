const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: `${bundle.authData.baseUrl}/api/events/${bundle.inputData.event_id}/assign`,
    headers: { 'Content-Type': 'application/json' },
  });
  return response.data;
};

module.exports = {
  key: 'assign_pairs',
  noun: 'Assignment',
  display: {
    label: 'Assign Gift Pairs',
    description: 'Runs the Secret Santa assignment algorithm for an event (requires 3+ participants).',
  },
  operation: {
    inputFields: [
      { key: 'event_id', label: 'Event ID', type: 'string', required: true },
    ],
    perform,
    sample: {
      ok: true,
      message: 'Assignments made! Share tokens with participants.',
    },
    outputFields: [
      { key: 'ok', label: 'Success' },
      { key: 'message', label: 'Message' },
    ],
  },
};
