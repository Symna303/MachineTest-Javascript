// const productGrid = document.getElementById('product-grid');
let products = [];

const loadProducts = async() => {
    try {
        //Fetch data from api
        const response = await fetch('https://fakestoreapi.com/products');
        products = await response.json();
        console.log(products);
        displayProducts(products);
    } catch (error) {
        console.error("Error fetching products", error);
    }
}

//Display products
function displayProducts(items){
    let container = document.getElementById("productDetails");

        container.innerHTML = items.map(product => `
            <div class= "col-md-3 mb-4">
                <div class= "card shadow h-100">
                    <img src="${product.image}" class="card-img-top p-3"
                    style="height:200px; object-fit:contain;">
                    <div class="card-body d-flex flex-column">
                    <h5 class="card-title">
                         ${product.title}
                    </h5>
                    <p class="card-text">
                        <strong>Rate:</strong> ${product.price}
                    </p>

                    <button class="btn btn-success" onclick="addToCart()">
                             Add to Cart
                         </button>
                    </div>
                </div>
            </div>

`).join("");
}

//Normal Products

let selectedCategory = "all";
let categoryLinks = document.querySelectorAll(".category-link");

categoryLinks.forEach(link => {
    link.addEventListener("click", function() {
        selectedCategory = this.dataset.category;
       
        let filteredProducts = products.filter(product =>
            product.category === selectedCategory
        );
        if (selectedCategory === "all") {
            filteredProducts = products;
        }
        else {
            filteredProducts = products.filter(product => {
               return product.category === selectedCategory;
        });
        }
         displayProducts(filteredProducts);
    });
});

loadProducts();