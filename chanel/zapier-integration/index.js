const authentication = require('./authentication');

const newEvent = require('./triggers/newEvent');

const createEvent = require('./creates/createEvent');
const addParticipant = require('./creates/addParticipant');
const assignPairs = require('./creates/assignPairs');
const updateWishlist = require('./creates/updateWishlist');

const getEvent = require('./searches/getEvent');
const revealAssignment = require('./searches/revealAssignment');

module.exports = {
  version: require('./package.json').version,
  platformVersion: require('zapier-platform-core').version,

  authentication,

  beforeRequest: [...authentication.befores],
  afterResponse: [],

  triggers: {
    [newEvent.key]: newEvent,
  },

  searches: {
    [getEvent.key]: getEvent,
    [revealAssignment.key]: revealAssignment,
  },

  creates: {
    [createEvent.key]: createEvent,
    [addParticipant.key]: addParticipant,
    [assignPairs.key]: assignPairs,
    [updateWishlist.key]: updateWishlist,
  },

  resources: {},
};
