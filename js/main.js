// Select DOM elements
var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory");
var productDescInput = document.getElementById("productDescription");
var productImageInput = document.getElementById("productImage");
var searchInput = document.getElementById('searchInput')
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var currentIndex = 0;
var products = [];
var nameAlert = document.getElementById("nameAlert");
var priceAlert = document.getElementById("priceAlert");
var categoryAlert = document.getElementById("categoryAlert");

//load data from local storage
if (localStorage.getItem("products") !== null) {
  products = JSON.parse(localStorage.getItem("products"));
  displayProducts();
}

//adding function
function addProduct() {
  if(validationInputName() && validationInpuPrice() && validationInputCategory()){
    var product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    description: productDescInput.value,
    image: productImageInput.files[0] ?  `images/${productImageInput.files[0].name}` : 'images/prod-img.jpg',
  };
  products.push(product);

  //save to local storage
  localStorage.setItem("products", JSON.stringify(products));

  displayProducts();
  clearForm();
}else{
nameAlert.classList.remove("d-none");
priceAlert.classList.remove("d-none");


}
}

//clear form function
function clearForm() {
  productNameInput.value = null;
  productPriceInput.value = null;
  productCategoryInput.value = null;
  productDescInput.value = null;
  productImageInput.value = null;
}

//display function
function displayProducts() {
  var cartona = ``;
  for (var i = 0; i < products.length; i++) {
    cartona += `  <div class="col-md-3">
                    <div class="card">
                        <img src="${products[i].image}" class="card-img-top" alt="Product Image">
                        <div class="card-body">
                                      <span class="text-white p-1 bg-primary rounded-2">index: ${i}</span>
                            <h5 class="card-title text-center">${products[i].name}</h5>
                            <p class="card-text"><span class="fw-bold">Price:</span> $ ${products[i].price}</p>
                            <p class="card-text"><span class="fw-bold">Category: </span> ${products[i].category}</p>
                            <p class="card-text">${products[i].description}</p>
                            <button class="btn btn-warning" onclick="updateProductInfo(${i})">Update</button>
<button class="btn btn-danger" type="button" onclick="deleteItem(${i})">Delete</button>
                        </div>
                    </div>
                </div>`;
  }

  document.getElementById("productsRow").innerHTML = cartona;
}

//delete function
function deleteItem(index) {
  products.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();
}


//search function
function searchItem(){
var term = searchInput.value 
  var cartona = ``;
  for (var i = 0; i < products.length; i++) {
    if(products[i].name.toLowerCase().includes(term.toLowerCase())){
  cartona += `  <div class="col-md-3">
                    <div class="card">
                        <img src="${products[i].image}" class="card-img-top" alt="Product Image">
                        <div class="card-body">
                                      <span class="text-white p-1 bg-primary rounded-2">index: ${i}</span>
                            <h5 class="card-title text-center">${products[i].name}</h5>
                            <p class="card-text"><span class="fw-bold">Price:</span> $ ${products[i].price}</p>
                            <p class="card-text"><span class="fw-bold">Category: </span> ${products[i].category}</p>
                            <p class="card-text">${products[i].description}</p>
                            <button class="btn btn-warning">Update</button>
<button class="btn btn-danger" type="button" onclick="deleteItem(${i})">Delete</button>
                        </div>
                    </div>
                </div>`;
  }    }
  

  document.getElementById("productsRow").innerHTML = cartona;
}


//updateFunctionInfo
function updateProductInfo(index){
productNameInput.value = products[index].name;
productPriceInput.value = products[index].price;
productCategoryInput.value = products[index].category;
productDescInput.value = products[index].description;
currentIndex = index;

addBtn.classList.add("d-none");
updateBtn.classList.remove("d-none");
}

//update function
function updateProduct(){
   var product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    category: productCategoryInput.value,
    description: productDescInput.value,
    image: productImageInput.files[0] ?  `images/${productImageInput.files[0].name}` : 'images/prod-img.jpg',
  };
  products.splice(currentIndex,1,product);
  localStorage.setItem("products", JSON.stringify(products));
  displayProducts();
  clearForm();
  addBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");

}

//validation functions 
function validationInputName(){
var nameRegex = /^[A-Za-z0-9 ]{3,20}$/
  if(nameRegex.test( productNameInput.value)){
    productNameInput.classList.add("is-valid");
    productNameInput.classList.remove("is-invalid");
    return true;
}else{
    productNameInput.classList.remove("is-valid");
    productNameInput.classList.add("is-invalid");
    return false;
}  
 }


 function validationInpuPrice(){
  var priceRegex = /^(?:\d+|\d+\.\d{1,2})$/;
  if(priceRegex.test( productPriceInput.value)){
    productPriceInput.classList.add("is-valid");
    productPriceInput.classList.remove("is-invalid");
    return true;
  }else{
    productPriceInput.classList.remove("is-valid");
    productPriceInput.classList.add("is-invalid");
    return false;
  }
 }

  function validationInputCategory(){
    if(productCategoryInput.value.trim() !== ""){
      productCategoryInput.classList.add("is-valid");
      productCategoryInput.classList.remove("is-invalid");
      categoryAlert.classList.add("d-none");
      return true;
      
  }else{
      productCategoryInput.classList.remove("is-valid");
      productCategoryInput.classList.add("is-invalid");
      categoryAlert.classList.remove("d-none");
      return false;
  }
}

