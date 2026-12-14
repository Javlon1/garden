const productsWrapper = document.querySelector(".products__wrapper");
const categoriesForm = document.querySelector(".categories__form");
const checkbox = document.getElementById("checkbox");
const toPrice = document.getElementById("toPrice");
const fromPrice = document.getElementById("fromPrice");
const sorted = document.getElementById("sorted");
const productView = document.getElementById("product-view")


const url = "https://6b0ed4789c7de9cee406ed6d.mockapi.io/api/students/products";

let eventTarget;

const getProducts = async () => {
    const resp = await fetch(`${url}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    if (!resp.ok) {
        throw new Error(`Xatolik: ${resp.status}`)
    }

    const data = await resp.json()

    if (data.length > 0) {
        renderProducts(data)
    } else {
        console.log("Ma'lumot yo'q")
    }
};

getProducts();

const renderProducts = (arr) => {
    productsWrapper.innerHTML = "";
    arr?.map((item) => {
        productsWrapper.innerHTML += `
            <div class="products__card" data-id="${item.id}">
                    <div class="products__img__wrapper">
                        <img src="${item.image}" alt="img">
                        <button class="discount__btn">-${item.discount !== 0 ? item.discount : ""}%</button>
                    </div>
                    <div class="products__info">
                        <p class="products__title">${item.name}</p>
                        <div>
                            <h3>$${item.price}</h3>
                            <p class="old__price">$${item.oldPrice ? item.oldPrice : ""}</p>
                        </div>
                    </div>
            </div>
        `
    })
};


fromPrice.addEventListener("input", (e) => {
    eventTarget = e.target.value;
    const getProducts = async () => {
        const fromTo = async () => {
            const resp = await fetch(`${url}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (!resp.ok) {
                throw new Error(`Xatolik: ${resp.status}`)
            }

            const data = await resp.json()

            const fromPriced = data.filter((item) => {
                return item.price > e.target.value;
            });

            if (fromPriced.length > 0) {
                renderProducts(fromPriced)
            }

            console.log("Bu esa", e.target.value)

        }

        fromTo()
    };
    getProducts()
});

toPrice.addEventListener("input", (e) => {
    const getProducts = async () => {
        const priceTo = async () => {
            const resp = await fetch(`${url}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (!resp.ok) {
                throw new Error(`Xatolik: ${resp.status}`)
            }

            const data = await resp.json()

            const priced = data.filter((item) => {
                return item.price < e.target.value && item.price >= eventTarget;
            });

            if (priced.length > 0) {
                renderProducts(priced)
            }

            console.log("Bu", e.target.value)
        }

        priceTo()
    };
    getProducts()
});

checkbox.addEventListener("change", (e) => {
    const getProducts = async () => {
        const discountedProducts = async () => {
            const resp = await fetch(`${url}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (!resp.ok) {
                throw new Error(`Xatolik: ${resp.status}`)
            }

            const data = await resp.json()

            const filteredProducts = data.filter((item) => {
                return item.discount > 0;
            });

            if (e.target.checked) {
                renderProducts(filteredProducts)
            } else {
                renderProducts(data)
            }
        }

        discountedProducts()
    }
    getProducts()
});

sorted.addEventListener("change", (e) => {
    const getProducts = async () => {
        const priceTo = async () => {
            const resp = await fetch(`${url}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if (!resp.ok) {
                throw new Error(`Xatolik: ${resp.status}`)
            }

            const data = await resp.json();
            let results = [...data];

            if (e.target.value === "price: low-high") {
                results.sort((a, b) => Number(a.price) - Number(b.price))
            } else if (e.target.value === "price: high-low") {
                results.sort((a, b) => Number(b.price) - Number(a.price))
            } else if (e.target.value === "newest") {
                results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            } else if (e.target.value === "by default") {
                renderProducts(data)
            }

            renderProducts(results);

        }

        priceTo()
    };
    getProducts()
})




