const products = [
  {
    img: 'img10.png',
    name: "Mars rug",
    price: 100,
    coins: "Coins",
    stock: 24
  },
  {
    img: 'img22.png',
    name: "Keyboard sticker",
    price: 135,
    coins: "Coins",
    stock: 11
  },
  {
    img: 'img23.png',
    name: "Smart watch",
    price: 899,
    coins: "Coins",
    stock: 4
  },
  {
    img: 'img24.png',
    name: "Wireless keyboard",
    price: 350,
    coins: "Coins",
    stock: 6
  },
  {
    img: 'img25.png',
    name: "Mouse",
    price: 3599,
    coins: "Coins",
    stock: 9
  },
  {
    img: 'img26.png',
    name: "AirPods",
    price: 4999,
    coins: "Coins",
    stock: 11
  },
  {
    img: 'img27.png',
    name: "Powerbank",
    price: 899,
    coins: "Coins",
    stock: 6
  },
  {
    img: 'img28.png',
    name: "USB flash drive",
    price: 299,
    coins: "Coins",
    stock: 21
  },
  {
    img: 'img29.png',
    name: "Smartphone",
    price: 3699,
    coins: "Coins",
    stock: 2
  },
  {
    img: 'img30.png',
    name: "Playstation 5",
    price: 7449,
    coins: "Coins",
    stock: 0, // "Uzatuv tovarga otdelno buyurtma berish mumkin" deb yozilgani uchun 0 qildim
  },
  {
    img: 'img31.png',
    name: "Yandex Station",
    price: 1999,
    coins: "Coins",
    stock: 4
  },
  {
    img: 'img32.png',
    name:"Planshet Samsung",
    price: 4999,
    coins: "Coins",
    stock: 24
  }
];
// let mainCard = document.querySelector('#mainCard')

// function renderList (item){
//   item.forEach(product => {
//     let.div = document.createElement('div')
//    div.class.add('card', 'bg-base-200', 'w-[290px]')
//      div.innerHTML = `
//       <img class ="flex items-center w-max" src="${product.img}" alt = "">
//      <h2>${product.name}</h2>

//      `
//   mainCard.append(div)

//   });
// }
// script.js
// script.js

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".form__inc"); 
  const searchBtn = document.querySelector(".form__button"); 
  const productCards = document.querySelectorAll(".card");

  function filterProducts() {
    const searchValue = searchInput.value.toLowerCase().trim();

    productCards.forEach(card => {
      const name = card.querySelector(".name");
      if (name) {
        const productName = name.textContent.toLowerCase();
        if (productName.includes(searchValue)) {
          card.style.display = "block";
        } else {
          card.style.display = "none"; 
        }
      }
    });
  }

  searchInput.addEventListener("keyup", filterProducts);

  searchBtn.addEventListener("click", (e) => {
    e.preventDefault(); 
    filterProducts();
  });
});