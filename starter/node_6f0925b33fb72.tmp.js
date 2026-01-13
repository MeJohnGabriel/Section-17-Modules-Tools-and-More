// // Importing module
// import { addToCart, totalPrice as price, tq } from './shoppingCart.js';
// addToCart('bread', 5);
// console.log(price, tq);

// console.log(`Importing module`);
// import * as ShopppingCart from './shoppingCart.js';
// ShopppingCart.addToCart('potatoes', 6);

// import add, {
//   addToCart,
//   totalPrice as price,
//   totalPrice,
//   tq,
// } from './shoppingCart.js';
/* 
import add, { cart } from './shoppingCart.js';
add('pizza', 2);
add('bread', 4);
add('buns', 1);

console.log(cart);

// console.log(`Some stuff`);
// const response = await fetch(`https://jsonplaceholder.typicode.com/posts`);
// const data = await response.json();
// console.log(data);
// console.log(`Something`);

const getLastPost = async function () {
  const response = await fetch(`https://jsonplaceholder.typicode.com/posts`);
  const data = await response.json();
  console.log(data);

  return { tittle: data.at(-1).tittle, text: data.at(-1).body };
};

//Not very clean
// const lastPost = getLastPost();
// lastPost.then(last => console.log(last));
const lastPost2 = await getLastPost();
console.log(lastPost2);

const shoppingCart2 = (function () {
  const cart = [];
  const shippingCost = 10;
  const total = 340;
  const totalQt = 23;

  const addToCart = function (product, quantity) {
    cart.push({ product, quantity });
    console.log(`${quantity} ${product} added to cart`);
  };
  const orderFrom = function (product, quantity) {
    cart.push({ product, quantity });
    console.log(`${quantity} ${product} ordered from supplier`);
  };

  return {
    addToCart,
    cart,
    total,
    totalQt,
  };
})();

shoppingCart2.addToCart('apple', 23);
shoppingCart2.addToCart('pizza', 12);

console.log(shoppingCart2);
*/
