import { menuArray } from "./data.js";

const menu = document.getElementById('menu')

renderMenuItems(menuArray)

function renderMenuItems(menuArray) {
    let menuItems = ''

    menuArray.forEach(menuItem => {
        const { name, ingredients, id, price, emoji } = menuItem

        menuItems += `
        <div class="menu-item flexbox gray-border-bottom">
            <p class="item-img center">${emoji}</p>
            <div class="item-info flexbox center">
                <p class="item-name">${name}</p>
                <p class="item-ingredients">${ingredients.join(',')}</p>
                <p class="item-price">$${price}</p>
            </div>
            <button class="add-btn center">+</button>
        </div>
        `
    })

    menu.innerHTML = menuItems
}