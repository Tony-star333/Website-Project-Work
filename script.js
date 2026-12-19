// Show only the selected category.
function filterMenu() {
    var category = document.getElementById('category').value;
    var items = document.querySelectorAll('.item');
    for (var i = 0; i < items.length; i++) {
        if (category === 'all' || items[i].classList.contains(category)) {
            items[i].style.display = 'block';
        } else {
            items[i].style.display = 'none';
        }
    }
}

// Check the form and calculate the order total.
function makeOrder(event) {
    event.preventDefault();
    var name = document.getElementById('name').value.trim();
    var food = document.getElementById('food');
    var quantity = Number(document.getElementById('quantity').value);
    var message = document.getElementById('message');
    if (name === '' || quantity < 1 || quantity > 20 || quantity % 1 !== 0) {
        message.textContent = 'Please enter a valid name and quantity.';
        document.getElementById('summary').value = '';
        return;
    }
    var total = Number(food.value) * quantity;
    document.getElementById('summary').value = 'Name: ' + name + '\nItem: ' + food.options[food.selectedIndex].text + '\nQuantity: ' + quantity + '\nTotal: GH₵ ' + total;
    message.textContent = 'Your order summary is ready.';
}
