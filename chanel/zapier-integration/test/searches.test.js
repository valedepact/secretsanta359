const zapier = require('zapier-platform-core');
const App = require('../index');

const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:5000';

describe('searches', () => {
  let eventId;
  let token;

  beforeAll(async () => {
    // Create an event and participants to search against
    const createBundle = {
      authData: { baseUrl: BASE_URL },
      inputData: { name: 'Search Test', admin_pin: '1234', budget: 20 },
    };
    const event = await appTester(App.creates.create_event.operation.perform, createBundle);
    eventId = event.id;

    const people = [
      { name: 'Dana', gender: 'female' },
      { name: 'Eli', gender: 'male' },
      { name: 'Fay', gender: 'female' },
    ];
    for (const p of people) {
      const r = await appTester(App.creates.add_participant.operation.perform, {
        authData: { baseUrl: BASE_URL },
        inputData: { event_id: eventId, ...p },
      });
      if (!token) token = r.token;
    }

    await appTester(App.creates.assign_pairs.operation.perform, {
      authData: { baseUrl: BASE_URL },
      inputData: { event_id: eventId },
    });
  });

  test('get_event', async () => {
    const bundle = {
      authData: { baseUrl: BASE_URL },
      inputData: { event_id: eventId },
    };
    const results = await appTester(App.searches.get_event.operation.perform, bundle);
    expect(results.length).toBe(1);
    expect(results[0].name).toBe('Search Test');
    expect(results[0].participants.length).toBe(3);
  });

  test('reveal_assignment', async () => {
    const bundle = {
      authData: { baseUrl: BASE_URL },
      inputData: { token },
    };
    const results = await appTester(App.searches.reveal_assignment.operation.perform, bundle);
    expect(results.length).toBe(1);
    expect(results[0].giver_name).toBeTruthy();
    expect(results[0].receiver_name).toBeTruthy();
  });
});
