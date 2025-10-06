const countDisplay = document.getElementById('count');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const resetBtn = document.getElementById('reset');

// Load count from localStorage
let count = parseInt(localStorage.getItem('repsCount')) || 0;
countDisplay.textContent = count;

// Update Display and Storage
const updateCount = () => {
  countDisplay.textContent = count;
  localStorage.setItem('repsCount', count);
};

// Button Actions
incrementBtn.addEventListener('click', () => {
  count++;
  updateCount();
});

decrementBtn.addEventListener('click', () => {
  if (count > 0) count--;
  updateCount();
});

resetBtn.addEventListener('click', () => {
  count = 0;
  updateCount();
});
