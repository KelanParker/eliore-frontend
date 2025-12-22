# ELIORE 🌸

![Project Status](https://img.shields.io/badge/status-demo%20version-yellow) ![License](https://img.shields.io/badge/license-MIT-green) ![Frontend](https://img.shields.io/badge/frontend-React-blue) ![Backend](https://img.shields.io/badge/backend-Node.js-orange)

**ELIORE** is a modern e-commerce website for cosmetics products. It provides a smooth and interactive shopping experience for users to browse products, add to cart, and manage orders.

> ⚠️ **Note:** This is a **demo version** of ELIORE. The project is under development and will be hosted online soon.

---

## Demo Preview 🎨

![ELIORE Homepage](https://via.placeholder.com/800x400.png?text=ELIORE+Homepage)
*Homepage showcasing featured products*

![Product Page](https://via.placeholder.com/800x400.png?text=Product+Page)
*Detailed product page with images, description, and add-to-cart button*

---

## Features ✨

* Browse cosmetics products with images and descriptions
* Product detail pages
* Shopping cart & checkout (demo)
* User authentication (signup/login)
* Admin dashboard to manage products and orders
* Fully responsive design for mobile and desktop

---

## Tech Stack 🛠️

**Frontend:** React.js, Tailwind CSS, Redux, Axios
**Backend:** Node.js, Express.js, MongoDB, JWT, Bcrypt
**Other Tools:** Git & GitHub, Postman

---

## Project Structure 📂

### Frontend (`eliore-frontend`)

```
eliore-frontend/
├─ public/
├─ src/
│  ├─ components/
│  ├─ pages/
│  ├─ redux/
│  └─ App.js
├─ package.json
└─ tailwind.config.js
```

### Backend (`eliore-backend`)

```
eliore-backend/
├─ controllers/
├─ models/
├─ routes/
├─ middleware/
├─ config/
├─ server.js
└─ package.json
```

---

## Installation & Setup ⚡

### Backend Setup

1. Clone the backend repo:

```bash
git clone https://github.com/KelanParker/eliore-backend.git
cd eliore-backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file:

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

4. Start the backend server:

```bash
npm run dev
```

---

### Frontend Setup

1. Clone the frontend repo:

```bash
git clone https://github.com/KelanParker/eliore-frontend.git
cd eliore-frontend
```

2. Install dependencies:

```bash
npm install
```

3. Configure API base URL (if needed):

```javascript
// Example in src/api.js
const BASE_URL = "http://localhost:5000/api";
```

4. Start the frontend server:

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

---

## Usage 🛒

* Sign up or log in to browse and purchase products.
* Admin users can manage products and orders via the dashboard.
* Add products to the cart and checkout (demo payment or placeholder).

---

## Future Improvements 🚀

* Add real payment gateway integration (Stripe/PayPal)
* Product search, filtering, and sorting
* Advanced admin dashboard analytics
* Full deployment and hosting online

---

## Contributing 🤝

Contributions are welcome! Feel free to:

* Fork the repo
* Make improvements
* Submit a pull request

---

## License 📄

This project is licensed under the **MIT License**.

---
