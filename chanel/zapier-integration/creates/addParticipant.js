const perform = async (z, bundle) => {
  const response = await z.request({
    method: 'POST',
    url: `${bundle.authData.baseUrl}/api/events/${bundle.inputData.event_id}/participants`,
    headers: { 'Content-Type': 'application/json' },
    body: {
      name: bundle.inputData.name,
      email: bundle.inputData.email || null,
      gender: bundle.inputData.gender || 'unspecified',
    },
  });
  return response.data;
};

module.exports = {
  key: 'add_participant',
  noun: 'Participant',
  display: {
    label: 'Add Participant',
    description: 'Adds a participant to a Secret Santa event.',
  },
  operation: {
    inputFields: [
      { key: 'event_id', label: 'Event ID', type: 'string', required: true },
      { key: 'name', label: 'Participant Name', type: 'string', required: true },
      { key: 'email', label: 'Email', type: 'string', required: false },
      {
        key: 'gender',
        label: 'Gender',
        type: 'string',
        required: false,
        choices: { male: 'Male', female: 'Female', unspecified: 'Unspecified' },
        default: 'unspecified',
      },
    ],
    perform,
    sample: {
      id: 'abc-123',
      name: 'Jane Doe',
      email: 'jane@example.com',
      gender: 'female',
      token: 'reveal-token-abc',
    },
    outputFields: [
      { key: 'id', label: 'Participant ID' },
      { key: 'name', label: 'Name' },
      { key: 'email', label: 'Email' },
      { key: 'gender', label: 'Gender' },
      { key: 'token', label: 'Reveal Token' },
    ],
  },
};
