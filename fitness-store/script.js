// PRODUK
const products = [
    {id:1, name:"Whey Protein", price:350000, cat:"supplement"},
    {id:2, name:"Creatine", price:250000, cat:"supplement"},
    {id:3, name:"BCAA", price:180000, cat:"supplement"},
    {id:4, name:"Fat Burner", price:200000, cat:"supplement"},
    {id:5, name:"Multivitamin", price:120000, cat:"supplement"},
    
    {id:6, name:"Dumbbell Set", price:500000, cat:"equipment"},
    {id:7, name:"Barbell", price:750000, cat:"equipment"},
    {id:8, name:"Bench Press", price:1500000, cat:"equipment"},
    {id:9, name:"Pull Up Bar", price:300000, cat:"equipment"},
    {id:10, name:"Resistance Band", price:100000, cat:"equipment"},
    {id:11, name:"Kettlebell", price:280000, cat:"equipment"},
    {id:12, name:"Skipping Rope", price:50000, cat:"equipment"},
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let filter = "all";

// RENDER PRODUK
function renderProducts() {
    const list = document.getElementById("product-list");
    const search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    products
    .filter(p => filter === "all" || p.cat === filter)
    .filter(p => p.name.toLowerCase().includes(search))
    .forEach(p => {
        list.innerHTML += `
        <div class="card">
            <h3>${p.name}</h3>
            <p>Rp ${p.price}</p>
            <button onclick="addToCart(${p.id})">Tambah</button>
        </div>`;
    });
}

// FILTER
function setFilter(f) {
    filter = f;
    renderProducts();
}

// ADD CART
function addToCart(id) {
    let item = cart.find(i => i.id === id);

    if (item) {
        item.qty++;
    } else {
        let product = products.find(p => p.id === id);
        cart.push({...product, qty:1});
    }

    save();
    renderCart();
    toast("Produk ditambahkan 💙");
}

// CART
function renderCart() {
    let container = document.getElementById("cart-items");
    let total = 0;

    container.innerHTML = "";

    cart.forEach((c, i) => {
        total += c.price * c.qty;

        container.innerHTML += `
        <div>
            ${c.name}<br>
            Rp ${c.price} x ${c.qty}
            <button onclick="plus(${i})">+</button>
            <button onclick="minus(${i})">-</button>
        </div>
        <hr>`;
    });

    document.getElementById("total").innerText = total;
}

// QTY
function plus(i){ cart[i].qty++; save(); renderCart(); }
function minus(i){
    cart[i].qty--;
    if(cart[i].qty <= 0) cart.splice(i,1);
    save();
    renderCart();
}

// SAVE
function save(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

// CHECKOUT
function checkout(){
    if(cart.length === 0){
        alert("Keranjang kosong!");
        return;
    }

    alert("Checkout berhasil 💙");
    cart = [];
    save();
    renderCart();
}

// TOAST
function toast(msg){
    let t = document.getElementById("toast");
    t.innerText = msg;
    t.style.display = "block";

    setTimeout(()=> t.style.display="none", 1500);
}

// INIT
renderProducts();
renderCart();