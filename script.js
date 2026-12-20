let productsContent = document.querySelector("#products");
let cartList = document.querySelector("#cart");
let totalOutput = document.querySelector("#total")

const products = [ 
    { name: "Sneakers", price: 450000, liked: false, image: "https://picsum.photos/seed/sneakers/300/300" },
    { name: "Backpack", price: 280000, liked: false, image: "https://picsum.photos/seed/backpack/300/300" },
    { name: "Headphones", price: 350000, liked: false, image: "https://picsum.photos/seed/headphones/300/300" },
    { name: "Smart watch", price: 600000, liked: false, image: "https://picsum.photos/seed/watch/300/300" },
    { name: "Cap", price: 90000, liked: false, image: "https://picsum.photos/seed/cap/300/300" },
    { name: "Water bottle", price: 60000, liked: false, image: "https://picsum.photos/seed/bottle/300/300" },
    { name: "Hoodie", price: 320000, liked: false, image: "https://picsum.photos/seed/hoodie/300/300" },
    { name: "Phone case", price: 50000, liked: false, image: "https://picsum.photos/seed/case/300/300" }
];

 let cart = JSON.parse(localStorage.getItem("cartKey")) || [];
 
function saved(){
    localStorage.setItem("cartKey", JSON.stringify(cart))
}

 function render(){

    productsContent.innerHTML = "";
    products.forEach((product, index) =>{
      productsContent.innerHTML += `
                         
      <div class="card">
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.price} so'm</p>
      <button class="${product.liked ? "liked" : ""}" onclick="toggleLike(${index})">❤</button>
      <button onclick="addToCart(${index})">🛒Add</button>
      </div>
       `   
      });

    cartList.innerHTML = "";
    cart.forEach((item, index) => cartList.innerHTML +=`
        <li>
            ${item.name} x ${item.count} = ${item.price * item.count} so'm
            <button onclick="removeFromCart(${index})">🗑️</button>
        </li>
    `)
    let total = cart.reduce((sum, item) => sum + item.price * item.count, 0)
    totalOutput.textContent = `Total: ${total}`

    saved()
}


function addToCart(index){

    let product = products[index]
    let item = cart.find((item) => item.name == product.name)

    if(item){
        item.count += 1
    }else{
        cart.push({name: product.name, price: product.price, count: 1})
    }

    render()
}

function toggleLike(index){
    products[index].liked = !products[index].liked

    render()
}

function removeFromCart(index) {
    cart.splice(index, 1)
    
    render();
}

render()