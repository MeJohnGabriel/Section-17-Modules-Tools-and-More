console.log(`Exporting module`);

const loadPosts = async () => {
  console.log('Start fetching users');
  await fetch(`https://jsonplaceholder.typicode.com/posts`);
  console.log(`Finish fetching`);
};

loadPosts();

const shippingCost = 10;
export const cart = [];

export const addToCart = function (product, quantity) {
  cart.push({ product, quantity });
  console.log(`${quantity} ${product} added to cart`);
};

const totalPrice = 235;
const totalQuantity = 23;

export { totalPrice, totalQuantity as tq };

export default function (product, quantity) {
  cart.push({ product, quantity });
  console.log(`${quantity} ${product} added to cart`);
}
