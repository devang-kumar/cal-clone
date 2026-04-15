// Mock Database
let db = {
  users: [
    { id: 1, name: "Alice", email: "alice@example.com", visits: 10 },
    { id: 2, name: "Bob", email: "bob@example.com", visits: 5 }
  ],
  stats: {
    total_visits: 15
  }
};

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const findUser = async (id) => {
  await delay(100);
  return db.users.find(u => u.id === parseInt(id));
};

const getAllUsers = async () => {
  await delay(50);
  return db.users;
};

// BUG: This function has a race condition or a simple logical error in updating stats
const incrementUserVisits = async (id) => {
  const user = await findUser(id);
  if (user) {
    // Intentionally bad: using a stale value of total_visits
    const currentTotal = db.stats.total_visits;
    await delay(200); // Simulate some work
    user.visits += 1;
    // BUG: Instead of adding 1 to the current state, it uses the stale currentTotal
    db.stats.total_visits = currentTotal + 1;
    return user;
  }
  return null;
};

module.exports = {
  findUser,
  getAllUsers,
  incrementUserVisits,
  db
};
