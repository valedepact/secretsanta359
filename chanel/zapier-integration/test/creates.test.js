const zapier = require('zapier-platform-core');
const App = require('../index');

const appTester = zapier.createAppTester(App);
zapier.tools.env.inject();

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:5000';

describe('creates', () => {
  let eventId;
  const tokens = [];

  test('create_event', async () => {
    const bundle = {
      authData: { baseUrl: BASE_URL },
      inputData: {
        name: 'Zapier Test Event',
        admin_pin: '9999',
        budget: 30,
        event_date: '2026-12-31',
      },
    };
    const result = await appTester(App.creates.create_event.operation.perform, bundle);
    expect(result.id).toBeTruthy();
    expect(result.name).toBe('Zapier Test Event');
    eventId = result.id;
  });

  test('add_participant (3 people)', async () => {
    const people = [
      { name: 'Alice', email: 'alice@test.com', gender: 'female' },
      { name: 'Bob', email: 'bob@test.com', gender: 'male' },
      { name: 'Charlie', email: 'charlie@test.com', gender: 'male' },
    ];
    for (const p of people) {
      const bundle = {
        authData: { baseUrl: BASE_URL },
        inputData: { event_id: eventId, ...p },
      };
      const result = await appTester(App.creates.add_participant.operation.perform, bundle);
      expect(result.id).toBeTruthy();
      expect(result.token).toBeTruthy();
      tokens.push(result.token);
    }
  });

  test('assign_pairs', async () => {
    const bundle = {
      authData: { baseUrl: BASE_URL },
      inputData: { event_id: eventId },
    };
    const result = await appTester(App.creates.assign_pairs.operation.perform, bundle);
    expect(result.ok).toBe(true);
  });

  test('update_wishlist', async () => {
    const bundle = {
      authData: { baseUrl: BASE_URL },
      inputData: { token: tokens[0], wishlist: 'Books, cozy socks' },
    };
    const result = await appTester(App.creates.update_wishlist.operation.perform, bundle);
    expect(result.ok).toBe(true);
  });
});
