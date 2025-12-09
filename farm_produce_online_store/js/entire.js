Vue.component('addpro', {
	template: `
    	<div class="modal fade" id="addpro" tabindex="-1" aria-labelledby="addFruitModalLabel" aria-hidden="true">
      		<div class="modal-dialog">
        		<div class="modal-content">
          			<div class="modal-header">
            			<h5 class="modal-title" id="addFruitModalLabel">Add Fruit</h5>
            			<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          			</div>
          			<div class="modal-body" style="max-height: 600px; overflow-y: auto;">
            			<form>
							<div class="mb-3">
								<label for="proName" class="form-label">Product Code <span class="text-danger">*</span></label>
								<input type="text" class="form-control" id="proCode" v-model="cd">
							</div>
							<div class="mb-3">
								<label for="proName" class="form-label">Product Name <span class="text-danger">*</span></label>
								<input type="text" class="form-control" id="proName" v-model="nm">
							</div>
							<div class="mb-3">
								<label for="proImage" class="form-label">Product Image <span class="text-danger">*</span></label>
								<input type="file" class="form-control" id="proImage" @change="handleFileChange">
							</div>
							<div class="mb-3">
								<label for="proDescr" class="form-label">Product Description <span class="text-danger">*</span></label>
								<textarea class="form-control" id="proDescr" rows="3" v-model="descr"></textarea>
							</div>
							<div class="mb-3">
								<label for="proPrice" class="form-label">Product Price <span class="text-danger">*</span></label>
								<input type="text" class="form-control" id="proPrice" v-model="price">
							</div>
							<div class="mb-3">
								<label for="proType" class="form-label">Type <span class="text-danger">*</span></label>
								<div>
								  	<input type="radio" id="vegetable" name="proType" value="vegetable" v-model="type">
								  	<label for="vegetable">Vegetable</label>
								</div>
								<div>
									  <input type="radio" id="fruit" name="proType" value="fruit" v-model="type">
									  <label for="fruit">Fruit</label>
								</div>
								<div>
									  <input type="radio" id="seedling" name="proType" value="seedling" v-model="type">
									  <label for="seedling">Seedling</label>
								</div>
							</div>
							<div class="d-flex justify-content-center align-items-center mb-3">
								<input type="button" class="btn btn-primary" @click="postData" value="Add">
							</div>
						</form>
          			</div>
        		</div>
      		</div>
    	</div>
  	`,
	data: function(){
		return{
			cd : '',
			nm : '',
			file: null,
			descr: '',
			price: 0.00,
			type : null
		}
	},
	methods: {
		postData() {
			if (!this.cd || !this.nm || !this.descr || !this.price || !this.type) {
				alert("Please fill in all required fields.");
				return;
        	}
			var postSQLApiURL = 'sql/api_function.php/';
    		var self = this;
    		if (this.file) {
				// POST request using fetch for file upload
        		const formData = new FormData();
        		formData.append('file', this.file);

				fetch('upload.php', {
					method: 'POST',
					body: formData
				})
        		.then(response => response.text())
        		.then(newFileName => {
            		// File uploaded successfully, now insert data
            		const requestOptions = {
						method: 'POST',
						headers: {
							'Content-Type': 'application/json'
						},
						body: JSON.stringify({
							code: this.cd,
							pimg: 'img/product/' + newFileName, // Use the new file name
							pname: this.nm,
							pdescr: this.descr,
							pprice: this.price,
							ptype: this.type.toLowerCase()
						})
            		};
            		return fetch(postSQLApiURL, requestOptions);
				})
				.then(response => response.json());
				alert("Data Inserted Successfully.");
				location.reload();
			} else {
				// No file selected, proceed to insert data without file upload
				const requestOptions = {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json'
					},
					body: JSON.stringify({
						code: this.cd,
						pimg: '', // No file selected, leave empty
						pname: this.nm,
						pdescr: this.descr,
						pprice: this.price,
						ptype: this.type.toLowerCase()
					})
				};
			}
		},
		handleFileChange(event) {
			const selectedFile = event.target.files[0];
	  		if (selectedFile) {
				this.file = selectedFile;
			  } else {
				this.file = null;
			  }
		}
	}
});

 //EditProductModal.js
Vue.component('editpro', {
	props: ['cd', 'name', 'descr', 'price', 'type', 'img'],
  	template: `
		<div class="modal fade" id="editpro" tabindex="-1" aria-labelledby="editFruitModalLabel" aria-hidden="true">
      		<div class="modal-dialog">
        		<div class="modal-content">
          			<div class="modal-header">
            			<h5 class="modal-title" id="editFruitModalLabel">Edit Product</h5>
            			<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          			</div>
          			<div class="modal-body" style="max-height: 600px; overflow-y: auto;">
            			<form>
							<div class="mb-3">
								<label for="eName" class="form-label">Product Code <span class="text-danger">*</span></label>
								<input type="text" class="form-control" id="eCode" v-model="ecd">
							</div>
							<div class="mb-3">
								<label for="eName" class="form-label">Product Name <span class="text-danger">*</span></label>
								<input type="text" class="form-control" id="eName" v-model="enm">
							</div>
							<div class="mb-3">
								<label for="eImage" class="form-label">Product Image <span class="text-danger">*</span></label>
								<input type="file" class="form-control" id="eImage" @change="handleFileChange">
							</div>
							<div class="mb-3">
								<label for="eDescr" class="form-label">Product Description <span class="text-danger">*</span></label>
								<textarea class="form-control" id="eDescr" rows="3" v-model="edes"></textarea>
							</div>
							<div class="mb-3">
								<label for="ePrice" class="form-label">Product Price <span class="text-danger">*</span></label>
								<input type="text" class="form-control" id="ePrice" v-model="epr">
							</div>
							<div class="mb-3">
								<label for="eType" class="form-label">Type <span class="text-danger">*</span></label>
								<div>
								  	<input type="radio" id="vegetable" name="eType" value="vegetable" v-model="etype">
								  	<label for="vegetable">Vegetable</label>
								</div>
								<div>
									  <input type="radio" id="fruit" name="eType" value="fruit" v-model="etype">
									  <label for="fruit">Fruit</label>
								</div>
								<div>
									  <input type="radio" id="seedling" name="eType" value="seedling" v-model="etype">
									  <label for="seedling">Seedling</label>
								</div>
							</div>
							<div class="d-flex justify-content-center align-items-center mb-3">
								<input type="button" class="btn btn-primary" @click="putData" value="Edit">
							</div>
						</form>
          			</div>
        		</div>
      		</div>
    	</div>
  `,
	data() {
        return {
            ecd: '',
            enm: '',
            edes: '',
            epr: '',
            etype: '',
            file: null,
			eimg: ''
        }
    },
	methods: {
		handleFileChange(event) {
			const selectedFile = event.target.files[0];
	  		if (selectedFile) {
				this.file = selectedFile;
			  } else {
				this.file = null;
			  }
		},
		putData() {
			var putSQLApiURL = 'sql/api_function.php/code/' + this.ecd;
    		var self = this;
    		if (this.file) {
				// PUT request using fetch for file upload
        		const formData = new FormData();
        		formData.append('file', this.file);

				fetch('upload.php', {
					method: 'POST',
					body: formData
				})
        		.then(response => response.text())
        		.then(newFileName => {
            		// File uploaded successfully, now insert data
            		const requestOptions = {
						method: 'PUT',
						headers: {
							'Content-Type': 'application/json'
						},
						body: JSON.stringify({
							code: this.ecd,
							pimg: 'img/product/'+ newFileName, // Use the new file name
							pname: this.enm,
							pdescr: this.edes,
							pprice: this.epr,
							ptype: this.etype
						})
            		};
            		return fetch(putSQLApiURL, requestOptions);
				})
				.then(response => response.json());
				alert("Data Updated Successfully");
				location.reload();
			} else {
				const requestOptions = {
					method: 'PUT',
					headers: {
						'Content-Type': 'application/json'
					},
					body: JSON.stringify({
					  	code: this.ecd,
						pimg: this.eimg, // Use the new file name
						pname: this.enm,
						pdescr: this.edes,
						pprice: this.epr,
						ptype: this.etype
					})
				  };

				fetch(putSQLApiURL, requestOptions)
				.then(response => response.json());
				alert("Data Updated Successfully");
				location.reload();
			}
		}
		
	},
	watch: {
        cd: {
            immediate: true,
            handler(newValue, oldValue) {
                this.ecd = newValue; // Update local data property when prop changes
            }
        },
        name: {
            immediate: true,
            handler(newValue, oldValue) {
                this.enm = newValue; // Update local data property when prop changes
            }
        },
        descr: {
            immediate: true,
            handler(newValue, oldValue) {
                this.edes = newValue; // Update local data property when prop changes
            }
        },
        price: {
            immediate: true,
            handler(newValue, oldValue) {
                this.epr = newValue; // Update local data property when prop changes
            }
        },
        type: {
            immediate: true,
            handler(newValue, oldValue) {
                this.etype = newValue; // Update local data property when prop changes
            }
        },
		img: {
			immediate: true,
            handler(newValue, oldValue) {
                this.eimg = newValue; // Update local data property when prop changes
            }
		}
    }
});

Vue.component('appcart', {
    props: ['cart'],
    template: `
        <div class="modal fade" id="cartModal" tabindex="-1" aria-labelledby="cartModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="cartModalLabel">Cart Details</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body" style="max-height: 600px; overflow-y: auto;">
                        <div v-if="cartSummary.length === 0">
                            <p>Your cart is empty.</p>
                        </div>
                        <div v-else>
                            <div v-for="(item, index) in cartSummary" :key="index" class="card mb-3">
                                <div class="row g-0">
									<div style="display: flex; justify-content: center; align-items: center; width: 150px; height: 150px; position: relative;">
										<img :src="item.pimg" class="img-fluid rounded-start" alt="Product Image" style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);">
									</div>

									<div class="col-md-8 d-flex justify-content-center align-items-center">
										<div class="card-body" style="text-align:center;">
											<h5 class="card-title">{{ item.pname }}</h5>
											<p class="card-text">Quantity: {{ item.quantity }}</p>
											<p class="card-text">Total Price: MYR {{ item.totalPrice.toFixed(2) }}</p>
											<button @click="removeFromCart(item)" class="btn btn-danger">Remove</button>
										</div>
									</div>
								</div>

                            </div>
                            <div class="align-items-center">
								<div class="col text-center">
									<p><strong>Total Price: MYR {{ total }}</strong></p>
								</div>
								<div class="col text-center">
									<button @click="checkout" class="btn btn-primary">Checkout</button>
								</div>
							</div>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,
    computed: {
        cartSummary() {
            const summary = {};
            this.cart.forEach(item => {
                if (!summary[item.code]) {
                    summary[item.code] = { ...item, quantity: 0, totalPrice: 0 };
                }
                summary[item.code].quantity++;
                summary[item.code].totalPrice += parseFloat(item.pprice);
            });
            return Object.values(summary);
        },
        total() {
            return this.cart.reduce((acc, item) => acc + parseFloat(item.pprice), 0).toFixed(2);
        }
    },
    methods: {
        removeFromCart(item) {
            const index = this.cart.findIndex(cartItem => cartItem.code === item.code);
            if (index !== -1) {
                this.cart.splice(index, 1);
                // Emit an event to notify the parent component
                this.$emit('product-removed', this.cart);
            }
        },
		saveCart() {
            localStorage.setItem('cart', JSON.stringify(this.cart)); // Save the cart to localStorage
        },
        checkout() {
			var postSQLApiURL = 'sql/ordersql.php/';
			var self = this;
			var error = 0;

			// Iterate over the cart summary to extract the required information
			this.cartSummary.forEach(item => {
				const requestOptions = {
					method: 'POST',
					headers: {
						'Content-Type': 'application/json'
					},
					body: JSON.stringify({ 
						pid: item.code, // Assuming code is the product id
						quantity: item.quantity,
						totalp: item.quantity * item.pprice // Use the calculated total price for all products
					})
				};
				// Fetch data and handle the response
				fetch(postSQLApiURL, requestOptions)
				.catch(error => {
					error += 1;
				});
			});
			
			if(error == 0){
				alert('Product Insert Succesffully!!');
				location.reload();
				this.cart = [];
				this.saveCart();
			}else{
				alert('There was a problem with the fetch operation:', error);
			}
				
		}

    }
});

Vue.component('nav-bar', {
    template: `
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
        <div class="container">
            <a class="navbar-brand" href="index.html"><img src="img/logo.JPG" alt="LOGO" class="img-fluid" /> Harvest Haven</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="navbar-collapse collapse" id="navbarSupportedContent">

                <ul class="navbar-nav ml-auto">
                    <li class="nav-item">
                        <a class="nav-link" href="index.html">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="prolist.html?t=fruit">Fruit</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="prolist.html?t=vegetable">Vegetable</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="prolist.html?t=seedling">Seedling</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="enquiry.html">Enquiry</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    `
});

new Vue({
	el: '#app',
	data() {
		return {
			searchQuery: '',
			selectedProduct: null,
			cart: [],
			total: 0,
			fruits: [],
			currentPage: 1,
			fruitsPerPage: 8,
			cd: '',
			name: '',
			descr: '',
			price: 0,
			type: null,
			img: '',
			filteredFruits: [],
			name: '',
			email: '',
			subject: '',
			message: '',
			alertName: '',
			alertEmail: '',
			alertSub: '',
			alertMess: '',
			priceFilter: 100,
			maxPrice: 100,
      		minPrice: 0,
		};
	},
	computed: {
		paginatedFruits() {
			const start = (this.currentPage - 1) * this.fruitsPerPage;
			const end = start + this.fruitsPerPage;
			return this.filteredFruits.slice(start, end);
		},
		totalPages() {
			return Math.ceil(this.filteredFruits.length / this.fruitsPerPage);
		},
		subjectCount() {
			return ` (${this.subject.length}/50)`; // Count of characters entered in the subject field
		},
		messageCount() {
			return ` (${this.message.length}/1000)`; // Count of characters entered in the message field
		},
		
	},

	methods: {
		addToCart(fruit) {
			this.cart.push(fruit);
			this.calculateTotal();
			this.saveCart();
		},
		calculateTotal() {
			this.total = this.cart.reduce((acc, curr) => acc + parseFloat(curr.pprice), 0).toFixed(2);
		},
		checkout() {
			$('#cartModal').modal('show');
		},
		confirmRemoveProduct(fruit, event) {
			event.stopPropagation();
			const confirmed = window.confirm("Are you sure you want to remove this product?");
			if (confirmed) {
				this.removeProduct(fruit.code);
			}
		},
		updateCart(updatedCart) {
			this.cart = updatedCart;
			this.saveCart();
			this.calculateTotal();
		},
		removeProduct(pid) {
			var delSQLApiURL = 'sql/api_function.php/code/' + pid;
			var self = this;
			// DELETE request using fetch with error handling
			const requestOptions = {
				method: 'DELETE',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					code: pid
				})
			};

			fetch(delSQLApiURL, requestOptions)
				.then(response => {
					//turning the response into the usable data
					return response.json();
				});
			alert("Product Remove Successfully");
			location.reload();
		},
		saveCart() {
			localStorage.setItem('cart', JSON.stringify(this.cart)); // Save the cart to localStorage
		},
		loadCart() {
			const savedCart = localStorage.getItem('cart');
			this.cart = savedCart ? JSON.parse(savedCart) : []; // Load the cart from localStorage
			this.calculateTotal();
		},
		showProductDetails(product, index) {
			this.selectedProduct = product;
			this.index = index;
			document.getElementById('product-section').style.display = 'none';
			document.getElementById('filterFunction').style.display = 'none';
		},
		hideProductDetails() {
			this.selectedProduct = null;
			document.getElementById('product-section').style.display = 'flex';
			document.getElementById('filterFunction').style.display = 'flex';
		},
		showAddFruitModal() {
			$('#addpro').modal('show');
		},
		showEditProductModal(product) {
			this.cd = product.code;
			this.name = product.pname;
			this.descr = product.pdescr;
			this.price = product.pprice;
			this.type = product.ptype;
			this.img = product.pimg;
			$('#editpro').modal('show');
		},
		filterProducts() {
		  	const queryParams = new URLSearchParams(window.location.search);
		  	const typeFilter = queryParams.get('t').toLowerCase();
		  	const query = this.searchQuery.trim().toLowerCase();

		  	if (this.searchQuery.toLowerCase() == '') {
				this.filteredFruits = this.fruits.filter(fruit => fruit.ptype == typeFilter && fruit.pprice < this.priceFilter);
				console.log(this.filteredFruits);
		  	} else if (this.searchQuery.toLowerCase() != '') {
				this.filteredFruits = this.fruits.filter(fruit =>
			  		(fruit.pname.toLowerCase().includes(this.searchQuery.trim().toLowerCase()) || fruit.code.toLowerCase().includes(this.searchQuery.trim().toLowerCase())) && fruit.ptype == typeFilter 
					&& fruit.pprice < this.priceFilter
				);
		  	} else {
				this.filteredFruits = this.fruits;
		  	}

		  	this.currentPage = 1; // Reset to the first page whenever filtering
		},


		submitForm() {
			let error = 0;

			// Reset error messages
			this.alertName = '';
			this.alertEmail = '';
			this.alertSub = '';
			this.alertMess = '';
			// Validate name
			if (this.name == '') {
				this.alertName = 'Name is required';
				error++;
			} else {
				this.alertName = '';
			}

			// Validate email
			if (!this.email) {
				this.alertEmail = 'Email is required';
				error++;
			} else if (!this.validEmail(this.email)) {
				this.alertEmail = 'Invalid email format';
				error++;
			} else {
				this.alertEmail = '';
			}

			// Validate subject
			if (!this.subject) {
				this.alertSub = 'Subject is required';
				error++;
			} else {
				this.alertSub = '';
			}

			// Validate message
			if (!this.message) {
				this.alertMess = 'Message is required';
				error++;
			} else {
				this.alertMess = '';
			}

			// If there are errors, prevent form submission
			if (error > 0) {
				return;
			} else {
				this.postData(this.name, this.email, this.subject, this.message);
			}
		},
		postData(nm, em, sub, mess) {
			var postSQLApiURL = 'sql/email.php/';
			var self = this;
			// POST request using fetch with error handling
			const requestOptions = {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					uname: nm,
					uemail: em,
					usub: sub,
					message: mess
				})
			};

			fetch(postSQLApiURL, requestOptions)
				.then(response => {
					return response.json();
				})
				.catch(error => {
					self.err = error
				});
			alert("Enquiry Sent Successfully");
			location.reload();
		},
		validEmail(email) {
			// Regular expression to validate email format
			const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
			return re.test(email);
		},
		goToPage(pageNumber) {
			if (pageNumber > 0 && pageNumber <= this.totalPages) {
				this.currentPage = pageNumber;
			}
		},
		nextPage() {
			if (this.currentPage < this.totalPages) {
				this.currentPage++;
			}
		},
		prevPage() {
			if (this.currentPage > 1) {
				this.currentPage--;
			}
		},
		incrementPriceFilter() {
			if (this.priceFilter < 100) {  // Assuming 100 is the maximum value
				this.priceFilter++;
		  	}
		},
		decrementPriceFilter() {
		  	if (this.priceFilter > 0) {
				this.priceFilter--;
		  	}
		}
	},
	created() {
		var self = this;
		var readSQLApiURL = 'sql/api_function.php/';
		fetch(readSQLApiURL)
			.then(response => {
				return response.json();
			})
			.then(data => {
				self.fruits = data;
				this.filterProducts();
			})
			.catch(error => {
				self.errorMessage = error;
			});

		this.loadCart();
		
		fetch('products.json')
    	.then(response => response.json())
    	.then(data => {
        	const productCardsContainer = document.getElementById('productCards');
        	data.forEach(product => {
            	const card = `
					<div class="col-md-4 col-12 mb-3">
						<div class="card">
							<img src="${product.image}" alt="${product.alt}" class="card-img-top img-fluid" style="max-width: 100px;">
							<div class="card-body">
								<h5 class="card-title">${product.title}</h5>
								<p class="card-text">${product.description}</p>
								<p class="card-text"><small class="text-muted">${product.note}</small></p>
							</div>
						</div>
					</div>
            	`;
            productCardsContainer.innerHTML += card;
        	});
    	})
    	.catch(error => console.error('Error fetching data:', error));
	},
	watch: {
		searchQuery(newVal) {
			this.filterProducts();
		},
		priceFilter(){
			this.filterProducts();
		}
	},
});





