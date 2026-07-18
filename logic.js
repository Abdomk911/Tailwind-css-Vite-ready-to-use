const menuButton = document.getElementById('menu-button');
const dropdownMenu = document.getElementById('dropdown-menu');

if (menuButton && dropdownMenu) {
    menuButton.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('hidden');
    });

    window.addEventListener('click', () => {
        dropdownMenu.classList.add('hidden');
    });
}

const dayButton = document.getElementById('day-id');
const dayDropdown = document.getElementById('day-dropdown-menu');
 if (dayButton && dayDropdown) {
    dayButton.addEventListener('click', (e) => {
        e.stopPropagation();
        dayDropdown.classList.toggle('hidden');
    });

    window.addEventListener('click', () => {
        dayDropdown.classList.add('hidden');
    });
}