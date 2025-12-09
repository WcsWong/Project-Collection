const home = { 
	template: 
		`
<div>
	<section id="hero">
		<div class="container">
			<div class="row">
				<div class="col-md-6 d-flex justify-content-center align-items-center">
					<img src="img/vegetables.jpg" alt="vegetables" class="img-fluid" style="max-height: 80%; max-weight: 80%;">
				</div>
				<div class="col-md-6 d-flex flex-column justify-content-center align-items-center text-center">
					<h1>Welcome to <br>Harvest Haven</h1>
					<p>Welcome to Harvest Haven, where we bring you the freshest and most delicious vegetables straight from the farm to your table. Our commitment to quality ensures that you'll always get the best produce available. Whether you're a chef looking for premium ingredients or a home cook seeking the finest veggies for your meals, Harvest Haven has you covered. Experience the difference freshness makes with Harvest Haven</p>
					<button type="button" class="btn btn-dark btn-lg btn-block">Purchase Now</button>
				</div>
			</div>
			
			<div class="row cards">
    			<div class="col-md-4 col-12 d-flex justify-content-center" style="margin-bottom: 10px;">
    				<div class="card-body d-flex flex-column align-items-center justify-content-center">
						<img src="http://localhost:8000/icons/offer.jpeg" alt="offer" class="icon">
						<h5 class="card-title">Exclusive Promotions</h5>
						<p class="card-text">Stay updated on our latest offers, including seasonal sales, bundle deals, and loyalty rewards. Join our mailing list or follow us on social media to be the first to know about upcoming promotions and save on your favorite fresh vegetables at Harvest Haven.</p>
					</div>
				</div>

				<div class="col-md-4 col-12 d-flex justify-content-center" style="margin-bottom: 10px;">
					<div class="card-body d-flex flex-column align-items-center justify-content-center">
						<img src="icons/event.jpeg" alt="event" class="icon">
						<h5 class="card-title">Farm-to-Table Events</h5>
						<p class="card-text">Join us for themed events, such as harvest festivals, farm dinners, and cooking workshops, where you can savor delicious food, connect with the community, and celebrate the joys of fresh, seasonal cuisine.</p>
					</div>
				</div>

				<div class="col-md-4 col-12 d-flex justify-content-center" style="margin-bottom: 10px;">
					<div class="card-body d-flex flex-column align-items-center justify-content-center">
						<img src="icons/workshop.jpeg" alt="workshop" class="icon">
						<h5 class="card-title">Culinary Skills Workshops</h5>
						<p class="card-text">Elevate your culinary skills with our hands-on workshops led by experienced chefs. Learn essential techniques for preparing and cooking fresh vegetables to perfection.</p>
					</div>
				</div>
			</div>
		</div>
	</section>

	<section class="productList">
		<div class="container">
			<div class="row align-items-center projects">
				<div class="col">
					<h1>Our Product</h1>
				</div>
				<div class="row" id="productCards">
					<!-- Product cards will be dynamically generated here -->
				</div>
			</div>
		</div>
	</section>



	<section id="about-us">
		<div class="container">
			<div class="row align-items-center">
				<div class="col-md-4 d-flex justify-content-center">
					<img src="img/shopImage.png" alt="Logo" class="img-fluid" style="max-width: 300px; max-height: 300px;" />
				</div>
				<div class="col-md-8">
					<h1>About Us</h1>
					<p>Welcome to Harvest Haven, where passion for quality produce meets a commitment to sustainable agriculture. Our journey began with a simple belief: that everyone deserves access to fresh, nutritious vegetables straight from the farm.</p>
					<p>At Harvest Haven, we take pride in cultivating a wide variety of vegetables using environmentally friendly practices. From our fields to your table, we prioritize freshness, flavor, and nutritional value every step of the way.</p>
					<p>With years of experience in the agricultural industry, our dedicated team of farmers, agronomists, and food enthusiasts work tirelessly to ensure that each vegetable we grow meets the highest standards of quality and taste. We embrace innovation, continually seeking new ways to improve our farming methods and reduce our environmental footprint.</p>
					<p>Whether you're a chef looking for premium ingredients or a home cook seeking the finest vegetables for your meals, Harvest Haven is here to serve you. Join us in supporting local agriculture, promoting healthy eating, and savoring the bounty of nature's harvest.</p>
					<div class="d-flex justify-content-center">
						<button type="button" class="btn btn-dark btn-lg">More About Us!</button>
					</div>
					
				</div>
			</div>
		</div>
	</section>


	<section id="contact" class="bg-success text-white" style="padding-bottom: 0px;">
		<div class="container">
			<div class="row justify-content-center flex align-items-center">
				<div class="col-md-4 text-center">
					<ul class="list-unstyled">
						<li style="margin-top: 10px;"><img src="img/logo.JPG" alt="shopImage" class="img-fluid"></li>
					</ul>
				</div>
				<div class="col-md-4 text-center">
					<h5>Contact Us</h5>
					<ul class="list-unstyled">
						<li>Address: 123 Harvest Street, Farmtown, USA</li>
						<li>Phone: +1 (555) 123-4567</li>
						<li>Email: info@harvesthaven.com</li>
					</ul>
				</div>
				<div class="col-md-4 text-center">
					<h5>Follow Us</h5>
					<ul class="list-unstyled">
						<li><img src="icons/fb.jpeg" alt="facebook" class="icon img-fluid"> <img src="icons/tw.jpeg" alt="twitter" class="icon img-fluid"><img src="icons/ig.jpeg" alt="instagram" class="icon img-fluid"></li>
					</ul>
				</div>
			</div>
		</div>
	</section>
</div>
		`,
		created(){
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
		}};

const enquiry = {
	
  template: `
	<div>
      	<section>
        	<div class="container">
          		<div class="row justify-content-center">
            		<div class="col-xl-12 col-lg-12 col-md-12 col-sm-12">
              			<div class="card">
                			<div class="card-header bg-transparent">Enquiry Form</div>
                				<div class="card-body">
                  					<form>
										<div class="form-group">
											<label for="name">Name <span class="text-danger">*</span></label>
											<input type="text" class="form-control" id="name" v-model="name" placeholder="Enter your name" required>
											<span id="alertName" class="alertCSS">{{ alertName }}</span>
										</div>
										<div class="form-group">
											<label for="email">Email <span class="text-danger">*</span></label>
											<input type="email" class="form-control" id="email" v-model="email" placeholder="Enter your email" required>
											<span id="alertEmail" class="alertCSS">{{ alertEmail }}</span>
										</div>
										<div class="form-group">
											<label for="subject">Subject <span class="text-danger">*</span></label>
											<input type="text" class="form-control" id="subject" v-model="subject" placeholder="Enter subject" max="50" required>
											<div class="error-count-container">
												<span id="alertSub" class="alertCSS">{{ alertSub }}</span>
												<span>{{ subjectCount }}</span>
											</div>
										</div>
										<div class="form-group">
											<label for="message">Message <span class="text-danger">*</span></label>
											<textarea class="form-control" id="message" v-model="message" placeholder="Enter your message" rows="5"></textarea>
											<div class="error-count-container">
												<span id="alertMess" class="alertCSS">{{ alertMess }}</span>
												<span>{{ messageCount }}</span>
											</div>
										</div>
										<div class="text-center">
											<button type="button" class="btn btn-primary" @click="submitForm">Submit Enquiry</button>
										</div>
                  					</form>
                				</div>
              				</div>
            			</div>
          			</div>
        		</div>
      	</section>
    </div>
	`,
	data() {
    	return {
      		name: '',
      		email: '',
      		subject: '',
      		message: '',
		  	alertName: '',
		  	alertEmail: '',
		  	alertSub: '',
		  	alertMess: ''
    	};
  },
  computed: {
    subjectCount() {
      return ` (${this.subject.length}/50)`; // Count of characters entered in the subject field
    },
    messageCount() {
      return ` (${this.message.length}/1000)`; // Count of characters entered in the message field
    },
  },
  methods: {
    submitForm() {
      let error = 0;

      // Reset error messages
      this.alertName = '';
      this.alertEmail = '';
      this.alertSub = '';
      this.alertMess = '';

      // Validate name
      if (!this.name) {
        this.alertName = 'Name is required';
        error++;
      }

      // Validate email
      if (!this.email) {
        this.alertEmail = 'Email is required';
        error++;
      } else if (!this.validEmail(this.email)) {
        this.alertEmail = 'Invalid email format';
        error++;
      }

      // Validate subject
      if (!this.subject) {
        this.alertSub = 'Subject is required';
        error++;
      }

      // Validate message
      if (!this.message) {
        this.alertMess = 'Message is required';
        error++;
      }

      // If there are errors, prevent form submission
      if (error > 0) {
        return;
      }

      // If no errors, proceed to submit
      this.postData(this.name, this.email, this.subject, this.message);
    },
    postData(name, email, subject, message) {
      const postSQLApiURL = 'sql/email.php/';

      const requestOptions = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          uname: name,
          uemail: email,
          usub: subject,
          message: message
        })
      };

      fetch(postSQLApiURL, requestOptions)
        .then(response => {
      console.log('Response:', response);
      if (!response.ok) {
        throw new Error(`Network response was not ok: ${response.statusText}`);
      }
      // Check if response is JSON
      return response.json().catch(error => {
        throw new Error('Invalid JSON response');
      });
    })
        .then(data => {
          alert("Enquiry Sent Successfully");
          location.reload();
        })
        .catch(error => {
          console.error('There was a problem with the fetch operation:', error);
          alert('There was an error sending the enquiry. Please try again later.');
        });
    },
    validEmail(email) {
      // Regular expression to validate email format
      const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return re.test(email);
    }
  }
};

const product = {
	template: 
`
<div>	
        <section id="hero" style="margin-bottom: 100px;">
			<div class="container">
				<div class="row justify-content-end" id="filterFunction">
      				<div class="col-xl-3 col-lg-3 col-md-12 col-sm-12">
        				<button class="btn btn-success mb-2 float-end" @click="showAddFruitModal">Add Product</button>
      				</div>
				</div>
				<div class="" id="proManage">
      				<div class="row">
        				<div class="col-xl-9 col-lg-9 col-md-12 col-sm-12 d-flex align-items-center price-filter me-auto">
					  		<label for="priceRange" class="me-2">Filter by Price:</label>
					  		<button class="btn btn-success me-2 ml-3" @click="decrementPriceFilter">-</button>
					  		<input type="range" id="priceRange" class="ml-3" v-model="priceFilter" :min="0" :max="200" value="100">
							<span class="mr-2 ml-2"> {{ priceFilter }}</span>
					  		<button class="btn btn-success" @click="incrementPriceFilter">+</button>
					  		
        				</div>
						
        				<div class="col-xl-3 col-lg-3 col-md-12 col-sm-12 justify-content-end">
          					<input type="text" class="form-control mb-2" v-model="searchQuery" placeholder="Search...">
        				</div>
      				</div>
    			</div>

				<div class="row" id="product-section">
				  	<div class="col-xl-3 col-lg-4 col-md-6 col-sm-12" v-for="(fruit, index) in paginatedFruits" :key="fruit.id" @click="showProductDetails(fruit, index)">
						<div class="d-flex flex-column" style="border: 2px solid #000; margin-bottom: 10px;">
					  		<div class="product-image position-relative" style="position: relative;">
								<img :src="fruit.pimg" class="card-img-top" alt="fruitImage" style="height: 300px;">
								<div class="dropdown position-absolute" style="top: 0px; right: 0px;">
						  			<button type="button" class="btn btn-secondary no-arrow" data-bs-toggle="dropdown" @click.stop>...</button>
						  			<ul class="dropdown-menu">
										<li><a class="dropdown-item" @click.stop="showEditProductModal(fruit)">Edit Product</a></li>
										<li><a class="dropdown-item" @click.stop="confirmRemoveProduct(fruit, $event)">Remove Product</a></li>
									</ul>
								</div>
					  		</div>
					  		<hr style="margin: 0;">
					  		<div class="card-body flex-grow-1">
								<b><h5 class="card-title d-flex justify-content-center">{{ fruit.pname }}</h5></b>
								<p class="card-text d-flex justify-content-center">{{ fruit.pdescr | truncateDescription }}</p>
								<p class="card-text d-flex justify-content-center"><strong>Price: MYR{{ fruit.pprice }}</strong></p>
								<div class="d-flex justify-content-center align-items-center mb-3">
						  		<button class="btn btn-primary" @click.stop="addToCart(fruit)">Add to Cart</button>
							</div>
					  	</div>
					</div>
				  </div>
				</div>

				<div id="proPagination">
					<div class="d-flex justify-content-center mt-3" style="margin-bottom: 20px;">
						<div class="pagination">
							<button @click="prevPage" :disabled="currentPage === 1">Previous</button>
							<button v-for="page in totalPages"
									@click="goToPage(page)"
									:class="{ active: currentPage === page }">{{ page }}</button>
							<button @click="nextPage" :disabled="currentPage === totalPages">Next</button>
						</div>
					</div>
				</div>

				<div id="product-details-section" v-if="selectedProduct" class="d-flex flex-column overflow-auto bg-white">
  					<div class="container">
   						<div class="row">
  							<i class="bi bi-arrow-left-circle mb-3" @click="hideProductDetails" style="font-size: 2rem;"></i>
						</div>

				<div class="row border border-dark md-3">
				  <div class="col-md-6 d-flex justify-content-center align-items-center" style="overflow: hidden; height: 100%;">
					<img :src="selectedProduct.pimg" class="img-fluid rounded-start" alt="Product Image" style="max-height: 400px; padding: 5px;">
				  </div>
				  <div class="col-md-6 d-flex align-items-center justify-content-center" >
					<div class="card-body text-center">
					  <h2 class="card-title mb-4">{{ selectedProduct.pname }}</h2>
					  <p class="card-text fs-4 mb-4">{{ selectedProduct.pdescr }}</p>
					  <p class="card-text fs-5"><strong>Price: MYR{{ selectedProduct.pprice }}</strong></p>
					  <button class="btn btn-primary btn-lg" @click="addToCart(selectedProduct)">Add to Cart</button>
					</div>
				  </div>
				</div>
			  </div>
			</div>
			</div>
		</section>

        <footer class="fixed-bottom bg-light p-1">
			<div class="container">
				<div class="row">
					<div class="col-md-12">
						<div class="card-header bg-transparent">
							<div class="row">
								<div class="col-md-4 d-flex justify-content-center justify-content-md-left align-items-center">
									<span class="text">{{ cart.length }} Items</span>
								</div>
								<div class="col-md-8 d-flex justify-content-center justify-content-md-end align-items-center">
									<p v-if="cart.length > 0" class="text">
										MYR{{ total }}
										<button @click="checkout" class="btn btn-primary">Checkout</button>
									</p>
									<p v-else class="text">MYR 0.00</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</footer>

		
		<addpro></addpro>
		<editpro :cd="cd" :name="name" :descr="descr" :price="price" :type="type" :img="img"></editpro>

		<appcart :cart="cart" @product-removed="updateCart"></appcart>
    </div>
`,
	data() {
		return {
			searchQuery: '', // Search query for filtering products
			selectedProduct: null, // Selected product for displaying details
			cart: [], // Array to store products added to cart
			total: 0, // Total price of products in cart
			fruits: [], // Array to store all products (fruits)
			currentPage: 1, // Current page of pagination
			fruitsPerPage: 8, // Number of products (fruits) per page
			cd: '', // Code of the product being edited
			name: '', // Name of the product being edited
			descr: '', // Description of the product being edited
			price: 0, // Price of the product being edited
			type: null, // Type of the product being edited
			img: '', // Image URL of the product being edited
			filteredFruits: [], // Array to store filtered products (fruits)
			priceFilter: 200, // Maximum price filter value
			maxPrice: 200, // Maximum price limit
			minPrice: 0, // Minimum price limit
		};
	},
	computed: {
		paginatedFruits() {
			// Calculate start and end indices of current page
			const start = (this.currentPage - 1) * this.fruitsPerPage;
			const end = start + this.fruitsPerPage;
			// Return the sliced array of fruits for the current page
			return this.filteredFruits.slice(start, end);
		},
		totalPages() {
			// Calculate total number of pages based on filtered fruits and fruits per page
			return Math.ceil(this.filteredFruits.length / this.fruitsPerPage);
		},
		
	},
	methods: {
		addToCart(fruit) {
			// Add a fruit product to cart
			this.cart.push(fruit);
			this.calculateTotal();
			this.saveCart();
		},
		calculateTotal() {
			// Calculate total price of products in cart
			this.total = this.cart.reduce((acc, curr) => acc + parseFloat(curr.pprice), 0).toFixed(2);
		},
		checkout() {
			// Show checkout modal
			$('#cartModal').modal('show');
		},
		confirmRemoveProduct(fruit, event) {
			// Confirm removal of a product from the list
			event.stopPropagation();
			const confirmed = window.confirm("Are you sure you want to remove this product?");
			if (confirmed) {
				this.removeProduct(fruit.code);
			}
		},
		updateCart(updatedCart) {
			// Update the cart with new items
			this.cart = updatedCart;
			this.saveCart();
			this.calculateTotal();
		},
		removeProduct(pid) {
			// Remove a product from the list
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
					// Turn the response into usable data
					return response.json();
				})
				.then(data => {
					alert("Product Removed Successfully");
					location.reload();
				})
				.catch(error => {
					console.error('Error removing product:', error);
				});
		},
		saveCart() {
			// Save cart items to local storage
			localStorage.setItem('cart', JSON.stringify(this.cart));
		},
		loadCart() {
			// Load cart items from local storage
			const savedCart = localStorage.getItem('cart');
			this.cart = savedCart ? JSON.parse(savedCart) : [];
			this.calculateTotal();
		},
		showProductDetails(product, index) {
			// Show details of a product
			this.selectedProduct = product;
			this.index = index;
			document.getElementById('product-section').style.display = 'none';
			document.getElementById('filterFunction').style.display = 'none';
			document.getElementById('proManage').style.display = 'none';
			document.getElementById('proPagination').style.display = 'none';
		},
		hideProductDetails() {
			// Hide details of a product
			this.selectedProduct = null;
			document.getElementById('product-section').style.display = 'flex';
			document.getElementById('filterFunction').style.display = 'flex';
			document.getElementById('proManage').style.display = 'block';
			document.getElementById('proPagination').style.display = 'block';
		},
		showAddFruitModal() {
			// Show modal for adding a new fruit product
			$('#addpro').modal('show');
		},
		showEditProductModal(product) {
			// Show modal for editing a fruit product
			this.cd = product.code;
			this.name = product.pname;
			this.descr = product.pdescr;
			this.price = product.pprice;
			this.type = product.ptype;
			this.img = product.pimg;
			$('#editpro').modal('show');
		},
		filterProducts() {
			// Filter products based on search query and price filter
			const query = this.searchQuery.trim().toLowerCase();
			const typeFilter = this.$route.params.id.toLowerCase();
			

			if (this.searchQuery.toLowerCase() == '') {
				this.filteredFruits = this.fruits.filter(fruit => fruit.ptype == typeFilter && fruit.pprice < this.priceFilter);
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
			// Validate and submit contact form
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
			}

			// Validate email
			if (!this.email) {
				this.alertEmail = 'Email is required';
				error++;
			} else if (!this.validEmail(this.email)) {
				this.alertEmail = 'Invalid email format';
				error++;
			}

			// Validate subject
			if (!this.subject) {
				this.alertSub = 'Subject is required';
				error++;
			}

			// Validate message
			if (!this.message) {
				this.alertMess = 'Message is required';
				error++;
			}

			// If there are errors, prevent form submission
			if (error > 0) {
				return;
			} else {
				this.postData(this.name, this.email, this.subject, this.message);
			}
		},
		postData(nm, em, sub, mess) {
			// Send form data to server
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
				.then(data => {
					alert("Enquiry Sent Successfully");
					location.reload();
				})
				.catch(error => {
					console.error('Error sending enquiry:', error);
				});
		},
		validEmail(email) {
			// Validate email format using regular expression
			const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
			return re.test(email);
		},
		goToPage(pageNumber) {
			// Navigate to a specific page
			if (pageNumber > 0 && pageNumber <= this.totalPages) {
				this.currentPage = pageNumber;
			}
		},
		nextPage() {
			// Move to the next page
			if (this.currentPage < this.totalPages) {
				this.currentPage++;
			}
		},
		prevPage() {
			// Move to the previous page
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
		var readSQLApiURL = 'sql/api_function.php';

		fetch(readSQLApiURL)
			.then(response => response.json())
			.then(data => {
				console.log('data from API:', data);
				self.fruits = data;

				// BYPASS filter for testing:
				this.filteredFruits = this.fruits;
				this.currentPage = 1;
				this.filterProducts();  
			})
			.catch(error => {
				console.log(error);
				self.errorMessage = error;
			});

		this.loadCart();
},

	watch: {
		searchQuery(newVal) {
			this.filterProducts();
		},
		priceFilter(){
			this.filterProducts();
		},
		'$route.params.id': function(newId, oldId) {
			this.filterProducts();
		}
	},
	filters: {
		truncateDescription: function(value) {
		  if (value && value.length > 15) {
			return value.substring(0, 15) + '...';
		  }
		  return value;
		}
	  }
};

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
								<input type="text" class="form-control" id="proCode" v-model="cd" required>
							</div>
							<div class="mb-3">
								<label for="proName" class="form-label">Product Name <span class="text-danger">*</span></label>
								<input type="text" class="form-control" id="proName" v-model="nm" required>
							</div>
							<div class="mb-3">
								<label for="proImage" class="form-label">Product Image <span class="text-danger">*</span></label>
								<input type="file" class="form-control" id="proImage" @change="handleFileChange" required>
							</div>
							<div class="mb-3">
								<label for="proDescr" class="form-label">Product Description <span class="text-danger">*</span></label>
								<textarea class="form-control" id="proDescr" rows="3" v-model="descr" required></textarea>
							</div>
							<div class="mb-3">
								<label for="proPrice" class="form-label">Product Price <span class="text-danger">*</span></label>
								<input type="text" class="form-control" id="proPrice" v-model="price" required>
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
			if (!this.cd || !this.nm || !this.descr || !this.price || !this.type || !this.file) {
				alert("Please fill in all required fields.");
				return;
			}

			const postSQLApiURL = 'sql/api_function.php';   // <- no trailing /
			const self = this;

			// 1) upload image
			const formData = new FormData();
			formData.append('file', this.file);

			fetch('sql/upload.php', {                  // <- no trailing /
				method: 'POST',
				body: formData
			})
			.then(response => response.text())
			.then(newFileName => {
				console.log('uploaded filename:', newFileName);

				// 2) insert product row
				const body = {
					code: this.cd,
					pimg: 'img/product/' + newFileName,
					pname: this.nm,
					pdescr: this.descr,
					pprice: this.price,
					ptype: this.type.toLowerCase()
				};

				return fetch(postSQLApiURL, {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(body)
				});
			})
			.then(response => response.text())
			.then(text => {
				// text is what api_function.php echoed (insert_id or error)
				alert('Server response: ' + text);
				location.reload();
			})
			.catch(err => {
				console.error('Add product error:', err);
				alert('Failed to add product: ' + err);
			});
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
								<input type="text" class="form-control" id="eCode" v-model="ecd" readonly>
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

				fetch('sql/upload.php', {
					method: 'POST',
					body: formData
				})
        		.then(response => response.text())
        		.then(newFileName => {
					console.log(newFileName);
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
    <div class="col-md-5 d-flex justify-content-center align-items-center" >
      <img :src="item.pimg" class="img-fluid rounded-start" alt="Product Image">
    </div>
    <div class="col-md-7 d-flex justify-content-center align-items-center">
      <div class="card-body text-center">
        <h5 class="card-title">{{ item.pname }}</h5>
        <p class="card-text">Quantity: {{ item.quantity }}</p>
        <p class="card-text">Total Price: MYR {{ item.totalPrice.toFixed(2) }}</p>
        <button @click="removeFromCart(item)" class="btn btn-danger">Remove</button>
      </div>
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
				alert('Product Check Out Succesffully!');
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
						<router-link class="nav-link" to="/">Home</router-link>
                    </li>
                    <li class="nav-item">
						<router-link class="nav-link" :to="{ name: 'fruit', params: { id: 'fruit' } }">Fruit</router-link>
                    </li>
                    <li class="nav-item">
						<router-link class="nav-link" :to="{ name: 'vege', params: { id: 'vegetable' } }">Vegetable</router-link>
                    </li>
                    <li class="nav-item">
						<router-link class="nav-link" :to="{ name: 'seed', params: { id: 'seedling' } }">Seedling</router-link>
                    </li>
                    <li class="nav-item">
						<router-link class="nav-link" to="/enquiry">Enquiry</router-link>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    `
});






const routes = [
	{ path: '/', component: home },
    { path: '/enquiry', component: enquiry },
	{ path: '/fruit/:id', component: product, name: 'fruit' },
    { path: '/vege/:id', component: product, name: 'vege' },
	{ path: '/seed/:id', component: product, name: 'seed' }
];

const router = new VueRouter({
	routes
});

new Vue({
  el: "#app",
  router
});
