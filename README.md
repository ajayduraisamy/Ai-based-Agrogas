🌾 AgroGas Connect

AgroGas Connect is a full-stack agricultural marketplace platform that connects farmers and buyers.
It allows farmers to list their crops, buyers to place orders, and admins to manage users and orders.
The platform also features ML-based crop prediction using uploaded images and sends email notifications for OTP verification and order updates.


🔹 Features
User Features

Farmer & Buyer registration with OTP email verification

Secure login with JWT authentication

Profile management (view & edit)

Browse crops for buyers

Place orders with real-time email notifications

Farmers can manage their crops (add, edit, delete)

ML-based crop prediction by uploading images

Admin Features

View all farmers, buyers, and orders

Delete users and orders

Update order status

Technology Stack

Frontend: React + Vite + Bootstrap

Backend: Python Flask, JWT, Bcrypt

Database: MySQL (or your preferred relational DB)

ML Model: TensorFlow / Keras for crop classification

Email: SMTP (Gmail)

File Uploads: Crop images handled via Flask

Environment Management: .env file for secrets

🔹 Getting Started
Clone the Repository
git clone https://github.com/ajayduraisamy/Ai-based-Agrogas.git
cd AgroGas-Connect

Backend Setup (Flask)
Create a .env file:

SECRET_KEY=your_secret_key
Email=your_email@gmail.com
Password=your_email_password

Run the server:

python app.py

Frontend Setup (React + Vite)
cd frontend
npm install
npm run dev

🔹 API Overview
Auth & Users

POST /register/send-otp → Send OTP for registration

POST /register → Register new user

POST /login → Login and get JWT

Crops (Farmers)

POST /farmers/add → Add a crop

PUT /farmers/edit/:id → Edit a crop

DELETE /farmer/delete/:id → Delete a crop

GET /farmer/crops → Get farmer's crops

Orders

POST /buyers/order → Place an order

GET /buyers/orders/:buyer_id → Get buyer orders

GET /farmers/orders/:farmer_id → Get farmer orders

PUT /farmers/orders/update/:order_id → Update order status

Admin

GET /admin/farmers → Get all farmers

DELETE /admin/farmers/:id → Delete farmer

GET /admin/buyers → Get all buyers

DELETE /admin/buyers/:id → Delete buyer

GET /admin/orders → Get all orders

PUT /admin/orders/:id → Update order status

DELETE /admin/orders/:id → Delete order

ML Prediction

POST /predict → Upload crop image and predict crop type


🔹 Contributing

Fork the repository

Create a feature branch

Commit your changes

Create a Pull Request

🔹 License

MIT License © 2025 Ajay Duraisamy
