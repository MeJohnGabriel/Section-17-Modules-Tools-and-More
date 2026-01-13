'use strict';

const budget = Object.freeze([
  { value: 250, description: 'Sold old TV 📺', user: 'jonas' },
  { value: -45, description: 'Groceries 🥑', user: 'jonas' },
  { value: 3500, description: 'Monthly salary 👩‍💻', user: 'jonas' },
  { value: 300, description: 'Freelancing 👩‍💻', user: 'jonas' },
  { value: -1100, description: 'New iPhone 📱', user: 'jonas' },
  { value: -20, description: 'Candy 🍭', user: 'matilda' },
  { value: -125, description: 'Toys 🚂', user: 'matilda' },
  { value: -1800, description: 'New Laptop 💻', user: 'jonas' },
]);

const spendinglimits = Object.freeze({
  jonas: 1500,
  matilda: 100,
});

const getLimit = (limits, user) => limits?.[user] ?? 0;

//Pure function
const addExpense = function (
  state,
  limits,
  value,
  description,
  user = 'jonas'
) {
  //🟡if (!user) user = 'jonas';
  //🟡user = user.toLowerCase();

  const cleanUser = user.toLowerCase();

  //🟡let lim;
  // if (spendinglimits[user]) {
  //   lim = spendinglimits[user];
  // } else {
  //   lim = 0;
  // }

  //🟡const limit = spendinglimits[user] ? spendinglimits[user] : 0;
  //🟡const limit = getLimit(user);

  //🟡if (value <= getLimit(cleanUser)) {
  //🟡budget.push({ value: -value, description, user: cleanUser });
  return value <= getLimit(limits, cleanUser)
    ? [...state, { value: -value, description, user: cleanUser }]
    : state;
};

const newBudget1 = addExpense(budget, spendinglimits, 1066, 'Pizza 🍕');
const newBudget2 = addExpense(newBudget1, spendinglimits, 100, '🍿', 'Matilda');
const newBudget3 = addExpense(newBudget2, spendinglimits, 200, 'Stuff', 'Jay');
console.log(newBudget1);
console.log(newBudget2);
console.log(newBudget3);

const checkExpenses = function (state, limits) {
  return state.map(entry => {
    return entry.value < -getLimit(limits, entry.user)
      ? { ...entry, flag: 'limit' }
      : entry;
  });
  //🟡for (const entry of budget) {
  //🟡if (spendinglimits[entry.user]) {
  //     lim = spendinglimits[entry.user];
  //   } else {
  //     lim = 0;
  //   }
  //🟡 const limit = spendinglimits?.[entry.user] ?? 0;
  // if (entry.value < -getLimit(limits, entry.user)) entry.flag = 'limit';
};

//🔵const checkExpenses2 = (state, limits) =>
//   state.map(entry =>
//     entry.value < -getLimit(limits, entry.user)
//       ? { ...entry, flag: 'limit' }
//       : entry
//   );

const finalBudget = checkExpenses(newBudget3, spendinglimits);
console.log(finalBudget);

// Impure
const logBigExpenses = function (state, bigLimit) {
  const bigExpenses = state
    .filter(entry => entry.value <= -bigLimit)
    //🟡.reduce((str, cur) => `${str} / ${cur.description.slice(-2)}`, '');
    .map(entry => entry.description.slice(-2))
    .join('/');

  console.log(bigExpenses); //side-effect

  // 🟡let output = '';
  // 🟡for (const entry of budget) {
  //   output +=
  //     entry.value <= -bigLimit ? `${entry.description.slice(-2)} / ` : '';

  //   🟡if (entry.value <= -bigLimit) {
  //     output += `${entry.description.slice(-2)} / `; // Emojis are 2 chars
  //   }
  // }
  // output = output.slice(0, -2); // Remove last '/ '
  // console.log(output);
};

logBigExpenses(finalBudget, 1000);
