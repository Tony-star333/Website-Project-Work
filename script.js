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
