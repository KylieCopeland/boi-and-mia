const products2 = [
    { imageURL: "https://img.freepik.com/free-photo/men-rsquo-s-black-short-sleeve-shirt-casual-apparel_53876-106019.jpg?t=st=1716520765~exp=1716524365~hmac=d9187b1317760acc43896b4d0b43fed3bbcf6bf927aef49ad7e4b6fd46005537&w=740", name: "Polo", category: "T-Shirt", price: 20 },
    { imageURL: "https://img.freepik.com/free-photo/man-wearing-beige-shorts-close-up_53876-125260.jpg", name: "Men Short", category: "Short", price: 30 },
    { imageURL: "https://img.freepik.com/free-photo/denims_1303-4488.jpg?t=st=1716521170~exp=1716524770~hmac=ba7d76334a67175b56a3242a2e9024442e09bb59dde146afadf5ec4c65dc0785&w=360", name: "Jeans", category: "Pants", price: 50 },
    { imageURL: "https://img.freepik.com/free-photo/ice-coffee-with-whipped-cream_144627-3801.jpg?t=st=1716521260~exp=1716524860~hmac=f0105e3e1ee544e84103ccb321f8a0f6a82b88931e9937a725877137d34c7835&w=740", name: "Sneakers", category: "Shoes", price: 70 },
    { imageURL: "https://img.freepik.com/free-psd/mens-ringers-t-shirt-mockup-02_126278-116.jpg", name: "Shirt", category: "T-Shirt", price: 40 },
    { imageURL: "https://img.freepik.com/premium-photo/vibrant-hues-adorn-her-flowing-maxi-skirt-burst-colour-style_891936-2931.jpg?w=740", name: "Skirt", category: "Short", price: 25 },
    { imageURL: "https://img.freepik.com/free-photo/hand-holding-light-brown-beige-pants_23-2150756278.jpg", name: "Chinos", category: "Pants", price: 45 },
    { imageURL: "https://img.freepik.com/free-psd/cowboy-accessory-isolated_23-2151385183.jpg", name: "Boots", category: "Shoes", price: 80 },
    {
    id: "costume-minion",
    name: "The Despicable Meow Look",
    price: 49.00,
    cost: 35.11,
    category: ["Shoes", "costumes", "dogs", "cats"],
    imageURL: "assets/images/costume-minion.png",
    gallery: ["images/costume-minion2.png"],
    bullets: ["Features a comfortable polyester jacket with hook and loop closures", "Comes with a headpiece with signature minion goggles", "Designed for both dogs and cats"],
    description: "Despicable Meow: The Minion pet costume includes a shirt with a headpiece and goggles. ",
    supplier: { type: "Amazon", url: "https://www.amazon.com/Despicable-Minion-Pet-Costume-Medium/dp/B00CJQ3SXY/ref=as_li_ss_tl?s=pet-supplies&ie=UTF8&qid=1473837433&sr=1-38&keywords=Dog%2BCostume&linkCode=sl1&tag=udiwal-20&linkId=c562d51ec4be33cdb796784082476828&th=1" }
    },
];

const productsContainer = document.querySelector('.products');
const searchInput = document.getElementById('searchProduct');
const sortOrderSelect = document.getElementById('sortOrder');
const filterButtons = document.querySelectorAll('.filters button');

function displayProducts(productsArray) {
    productsContainer.innerHTML = "";
    productsArray.forEach(product => {
        const productElement = document.createElement('div');
        productElement.classList.add('product');
        productElement.innerHTML = `
                    <div class="col mb-5">
                        <div class="card h-100">
                            <!-- Product image-->
                            <img class="card-img-top" src="${product.imageURL}" alt="${product.name}" />
                            <!-- Product details-->
                            <div class="card-body p-4">
                                <div class="text-center">
                                    <!-- Product name-->
                                    <h5 class="fw-bolder">${product.name}</h5>
                                    <!-- Product price-->
                                    ${product.price}
                                </div>
                            </div>
                            <!-- Product actions-->
                            <div class="card-footer p-4 pt-0 border-top-0 bg-transparent">
                                <div class="text-center"><a class="btn btn-outline-dark mt-auto" href="#">View options</a></div>
                            </div>
                        </div>
                    </div>


        `;
        productsContainer.appendChild(productElement);
    });
}

function filterProducts(category) {
    let filteredProducts = products;
    if (category !== 'all') {
        filteredProducts = products.filter(product => product.category === category);
    }
    filteredProducts = searchProducts(filteredProducts);
    filteredProducts = sortProducts(filteredProducts);
    displayProducts(filteredProducts);
}

function searchProducts(productsArray) {
    const searchText = searchInput.value.toLowerCase();
    return productsArray.filter(product => product.name.toLowerCase().includes(searchText));
}

function sortProducts(productsArray) {
    const sortOrder = sortOrderSelect.value;
    if (sortOrder === 'lowest') {
        return productsArray.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'highest') {
        return productsArray.sort((a, b) => b.price - a.price);
    }
    return productsArray;
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterProducts(button.dataset.category);
    });
});

searchInput.addEventListener('input', () => {
    filterProducts(document.querySelector('.filters button.active')?.dataset.category || 'all');
});

sortOrderSelect.addEventListener('change', () => {
    filterProducts(document.querySelector('.filters button.active')?.dataset.category || 'all');
});

displayProducts(products);