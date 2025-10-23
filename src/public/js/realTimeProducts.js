const socket = io();


socket.on('updateBurgers', (burgers) => {
  const list = document.getElementById('burger-list');
  list.innerHTML = '';
  burgers.forEach(b => {
    const li = document.createElement('li');
    li.textContent = `${b.id}. ${b.name} - $${b.price}`;
    list.appendChild(li);
  });
});


document.getElementById('burgerForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const price = document.getElementById('price').value;
  socket.emit('newBurger', { name, price });
  e.target.reset();
});


document.getElementById('deleteForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('deleteId').value;
  socket.emit('deleteBurger', id);
  e.target.reset();
});