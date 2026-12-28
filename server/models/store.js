const { v4: uuidv4 } = require('uuid');

const users = [];
const history = [];

const redisEnabled = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
);

if (process.env.NODE_ENV === 'production' && !redisEnabled) {
  throw new Error('Set UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN for production');
}

async function redis(command, ...args) {
  const response = await fetch(process.env.UPSTASH_REDIS_REST_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify([command, ...args])
  });
  const data = await response.json();
  if (!response.ok || data.error) throw new Error(data.error || 'Redis request failed');
  return data.result;
}

const userKey = id => `thor:user:${id}`;
const emailKey = email => `thor:email:${encodeURIComponent(email.trim().toLowerCase())}`;
const historyKey = id => `thor:history:${id}`;

async function findUserByEmail(email) {
  if (!redisEnabled) return users.find(user => user.email.toLowerCase() === email.trim().toLowerCase());
  const id = await redis('GET', emailKey(email));
  return id ? getUserById(id) : undefined;
}

async function getUserById(id) {
  if (!redisEnabled) return users.find(user => user.id === id);
  const user = await redis('GET', userKey(id));
  return user ? JSON.parse(user) : undefined;
}

async function createUser(user) {
  if (!redisEnabled) {
    if (await findUserByEmail(user.email)) return false;
    users.push(user);
    return true;
  }

  const result = await redis('SET', emailKey(user.email), user.id, 'NX');
  if (!result) return false;
  await redis('SET', userKey(user.id), JSON.stringify(user));
  return true;
}

async function updateUser(id, updates) {
  const user = await getUserById(id);
  if (!user) return undefined;
  Object.assign(user, updates);
  if (redisEnabled) await redis('SET', userKey(id), JSON.stringify(user));
  return user;
}

async function getUserHistory(userId) {
  if (!redisEnabled) {
    return history
      .filter(entry => entry.userId === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  const entries = await redis('LRANGE', historyKey(userId), '0', '-1');
  return entries.map(entry => JSON.parse(entry));
}

async function addHistory(entry) {
  if (!redisEnabled) {
    history.push(entry);
    return;
  }
  await redis('LPUSH', historyKey(entry.userId), JSON.stringify(entry));
}

async function deleteHistory(userId, entryId) {
  if (!redisEnabled) {
    const index = history.findIndex(entry => entry.id === entryId && entry.userId === userId);
    if (index === -1) return false;
    history.splice(index, 1);
    return true;
  }
  const entries = await getUserHistory(userId);
  const entry = entries.find(item => item.id === entryId);
  if (!entry) return false;
  await redis('LREM', historyKey(userId), '1', JSON.stringify(entry));
  return true;
}

module.exports = {
  uuidv4,
  findUserByEmail,
  getUserById,
  createUser,
  updateUser,
  getUserHistory,
  addHistory,
  deleteHistory
};
