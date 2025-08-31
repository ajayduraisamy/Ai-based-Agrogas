from flask import Flask, jsonify, request, send_from_directory, session
from model import get_db_connection
import os
from flask_bcrypt import Bcrypt
import jwt
import datetime
from werkzeug.utils import secure_filename
from functools import wraps
from flask_mail import Mail, Message
import random
from flask_cors import CORS
import dotenv
import smtplib
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from flask_jwt_extended import jwt_required, get_jwt_identity
dotenv.load_dotenv()

app = Flask(__name__)
app.config['SECRET_KEY'] = os.getenv("SECRET_KEY")
CORS(app, resources={r"/*": {"origins": "http://localhost:5173"}}, supports_credentials=True)

bcrypt = Bcrypt(app)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER





otp_store = {}

EMAIL_USER = os.getenv("Email")
EMAIL_PASS = os.getenv("Password")


@app.route('/')
def home():
    return "AgroGas Connect Backend Running "


@app.route('/register/send-otp', methods=['POST'])
def send_otp():
    data = request.json
    email = data['email']
    otp = str(random.randint(100000, 999999))  
    otp_store[email] = otp  

    try:

        message = MIMEMultipart()
        message['From'] = EMAIL_USER
        message['To'] = email
        message['Subject'] = 'AgroGas Email Verification'
        message.attach(MIMEText(f"Your OTP for AgroGas registration is: {otp}", 'plain'))

        server = smtplib.SMTP('smtp.gmail.com', 587)
        server.starttls()
        server.login(EMAIL_USER, EMAIL_PASS)
        server.send_message(message)
        server.quit()

        return jsonify({"message": "OTP sent to email!"})
    except Exception as e:
        print("SMTP error:", e)
        return jsonify({"error": "Failed to send OTP"}), 500




@app.route('/register', methods=['POST'])
def register():
    data = request.json
    name = data['name']
    email = data['email']
    number = data['number']
    password = data['password']
    address = data['address']
    aadhar_id = data['aadhar_id']
    role = data.get('role', 'buyer')
    otp = data['otp']


    if otp_store.get(email) != otp:
        return jsonify({"error": "Invalid or expired OTP"}), 400

    hashed_pw = bcrypt.generate_password_hash(password).decode('utf-8')
    conn = get_db_connection()
    cursor = conn.cursor()

    try:
        cursor.execute("""INSERT INTO users (name, email, number, password, address, role, aadhar_id, is_verified) 
                          VALUES (%s, %s, %s, %s, %s, %s, %s, %s)""",
                       (name, email, number, hashed_pw, address, role, aadhar_id, True))
        conn.commit()

        otp_store.pop(email, None)

        return jsonify({"message": "User registered successfully!"}), 201
    except:
        return jsonify({"error": "Email or Aadhar already exists"}), 400
    finally:
        cursor.close()
        conn.close()

#  Login User
@app.route('/login', methods=['POST'])
def login():
    data = request.json
    print("Login attempt:", data)
    email = data['email']
    password = data['password']
    
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE email=%s", (email,))
    user = cursor.fetchone()
    cursor.close()
    conn.close()
    
    if not user or not bcrypt.check_password_hash(user['password'], password):
        return jsonify({"error": "Invalid credentials"}), 401
    
    # Create JWT Token
    token = jwt.encode({
        "user_id": user['id'],
        "role": user['role'],
        "name": user["name"],
        "number": user["number"],
        "address": user["address"],
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=2)
    }, app.config['SECRET_KEY'], algorithm="HS256")
    session['user_id'] = user['id']
    print("Session user_id set to:", session['user_id'])
    print("User logged in:", user['email'])

    print("Token generated:", token)
  
    return jsonify({"token": token, "role": user['role'], "name": user['name'], "id": user['id']})






@app.route('/farmers/add', methods=['POST', 'OPTIONS'])
def add_farmer():
    if request.method == "OPTIONS":
        return jsonify({"msg": "Preflight OK"}), 200  


    auth_header = request.headers.get("Authorization")
    if not auth_header:
        return jsonify({"error": "Missing Authorization header"}), 401
    
    try:
        token = auth_header.split(" ")[1]  
        decoded = jwt.decode(token, app.config['SECRET_KEY'], algorithms=["HS256"])
        farmer_id = decoded["user_id"]
    except Exception as e:
        return jsonify({"error": "Invalid token", "details": str(e)}), 401

    # Form data
    data = request.form
    name = data['name']
    crop_type = data['crop_type']
    quantity = data['quantity']
    moisture_content = data['moisture_content']
    water_level = data['water_level']
    phone_number = data.get('phone_number')
    address = data.get('address')
    humidity = data.get('humidity')
    image = request.files.get('image')

    image_path = None
    if image:
        filename = secure_filename(image.filename)
        image_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        image.save(image_path)

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO crops 
        (name, farmer_id, crop_type, quantity, moisture_content, water_level, phone_number, address, humidity, image) 
        VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)
    """, (name, farmer_id, crop_type, quantity, moisture_content, water_level, phone_number, address, humidity, image_path))
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message": "Crop added successfully!", "image_path": image_path})

# 🔹 Edit Farmer
@app.route('/farmers/crop/<int:crop_id>', methods=['GET'])
def get_crop(crop_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM crops WHERE id=%s", (crop_id,))
    crop = cursor.fetchone()
    cursor.close()
    conn.close()

    if not crop:
        return jsonify({"error": "Crop not found"}), 404

    return jsonify(crop)

@app.route('/farmers/edit/<int:crop_id>', methods=['PUT'])
def edit_crop(crop_id):
    data = request.form
    name = data.get('name')
    crop_type = data.get('crop_type')
    quantity = data.get('quantity')
    moisture_content = data.get('moisture_content')
    water_level = data.get('water_level')
    image = request.files.get('image')

    conn = get_db_connection()
    cursor = conn.cursor()

    # Get old image path
    cursor.execute("SELECT image FROM crops WHERE id=%s", (crop_id,))
    old_record = cursor.fetchone()
    old_image_path = old_record[0] if old_record else None

    image_path = old_image_path
    if image:
       
        if old_image_path and os.path.exists(old_image_path):
            os.remove(old_image_path)

        filename = secure_filename(image.filename)
        image_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        image.save(image_path)

    cursor.execute("""UPDATE crops
                      SET name=%s, crop_type=%s, quantity=%s,
                          moisture_content=%s, water_level=%s, image=%s
                      WHERE id=%s""",
                   (name, crop_type, quantity, moisture_content, water_level, image_path, crop_id))
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message": "Crop updated successfully!"})



@app.route('/farmer/delete/<int:crop_id>', methods=['DELETE'])
def delete_crop(crop_id):
    conn = get_db_connection()
    cursor = conn.cursor()


    cursor.execute("SELECT image FROM crops WHERE id=%s", (crop_id,))
    record = cursor.fetchone()
    if record and record[0]:
        try:
            os.remove(record[0])  
        except:
            pass

    cursor.execute("DELETE FROM crops WHERE id=%s", (crop_id,))
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message": "Crop deleted successfully!"})


# 🔹 Get Orders for a Farmer
@app.route('/farmers/orders/<int:farmer_id>', methods=['GET'])
def get_farmer_orders(farmer_id):
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("""
            SELECT o.id, u.name as buyer_name, u.number as buyer_number, c.crop_type, 
                   o.quantity, o.status, o.created_at
            FROM orders o
            JOIN crops c ON o.crop_id = c.id
            JOIN users u ON o.buyer_id = u.id
            WHERE o.farmer_id = %s
        """, (farmer_id,))
        orders = cursor.fetchall()
        return jsonify(orders)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()




@app.route('/farmers/orders/update/<int:order_id>', methods=['PUT'])
def update_order_status(order_id):
    data = request.json
    new_status = data.get("status")  

    if new_status not in ["confirmed", "rejected", "completed"]:
        return jsonify({"error": "Invalid status"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE orders SET status=%s WHERE id=%s", (new_status, order_id))
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message": f"Order status updated to {new_status}"})


# Get farmer profile by ID
@app.route("/farmers/<int:id>", methods=["GET"])
def get_farmer_profile(id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT id, name, email, number as phone, address, role, aadhar_id as aadhar FROM users WHERE id=%s AND role='farmer'", (id,))
    farmer = cursor.fetchone()
    cursor.close()
    conn.close()

    if not farmer:
        return jsonify({"error": "Profile not found"}), 404

    return jsonify(farmer)

@app.route('/farmer/crops', methods=['GET'])

def get_farmer_crops():
    if request.method == "OPTIONS":
        return jsonify({"msg": "Preflight OK"}), 200

    
    auth_header = request.headers.get("Authorization")
    if not auth_header:
        return jsonify({"error": "Missing Authorization header"}), 401
    
    try:
        token = auth_header.split(" ")[1] 
        decoded = jwt.decode(token, app.config['SECRET_KEY'], algorithms=["HS256"])
        farmer_id = decoded["user_id"]
    except Exception as e:
        return jsonify({"error": "Invalid token", "details": str(e)}), 401  
    
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM crops WHERE farmer_id = %s", (farmer_id,))
    crops = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(crops)

UPLOAD_FOLDER = os.path.join(os.getcwd(), 'uploads')

@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)



@app.route('/buyers/crops', methods=['GET'])
def get_crops():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM crops")
    crops = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(crops)

# 🔹 Place Order
@app.route('/buyers/order', methods=['POST'])
def place_order():
    data = request.json
    buyer_id = data['buyer_id']
    farmer_id = data['farmer_id']
    crop_id = data['crop_id']
    quantity = data['quantity']

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""INSERT INTO orders (buyer_id, farmer_id, crop_id, quantity, status) 
                      VALUES (%s, %s, %s, %s, %s)""",
                   (buyer_id, farmer_id, crop_id, quantity, "pending"))
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message": "Order placed successfully!"})




@app.route('/buyers/orders/<int:buyer_id>', methods=['GET'])
def get_my_orders(buyer_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    query = """
        SELECT 
            o.id,
            u.name AS farmer_name,
            c.name AS crop_name,
            c.crop_type,
            o.quantity,
            o.status,
            o.created_at
        FROM orders o
        JOIN crops c ON o.crop_id = c.id
        JOIN users u ON o.farmer_id = u.id AND u.role='farmer'
        WHERE o.buyer_id = %s
        ORDER BY o.created_at DESC
    """
    cursor.execute(query, (buyer_id,))
    orders = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(orders)





@app.route("/buyer/profile/<int:id>", methods=["GET"])
def get_buyer_profile(id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT id, name, email, number as phone, address, role, aadhar_id as aadhar FROM users WHERE id=%s AND role='buyer'", (id,))
    buyer = cursor.fetchone()
    cursor.close()
    conn.close()

    if not buyer:
        return jsonify({"error": "Profile not found"}), 404

    return jsonify(buyer)





# ----------------- FARMER MANAGEMENT -----------------
@app.route("/admin/farmers", methods=["GET"])

def get_all_farmers():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE role='farmer'")
    farmers = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(farmers)


@app.route("/admin/farmers/<int:id>", methods=["DELETE"])

def admin_delete_farmer(id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM users WHERE id=%s AND role='farmer'", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({"message": "Farmer deleted"})


# ----------------- BUYER MANAGEMENT -----------------
@app.route("/admin/buyers", methods=["GET"])

def get_all_buyers():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE role='buyer'")
    buyers = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(buyers)


@app.route("/admin/buyers/<int:id>", methods=["DELETE"])

def admin_delete_buyer(id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM users WHERE id=%s AND role='buyer'", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({"message": "Buyer deleted"})


# ----------------- ORDER MANAGEMENT -----------------
@app.route("/admin/orders", methods=["GET"])

def get_all_orders():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM orders")
    orders = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify(orders)


@app.route("/admin/orders/<int:id>", methods=["PUT"])

def admin_update_order_status(id):
    data = request.json
    status = data.get("status")

    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("UPDATE orders SET status=%s WHERE id=%s", (status, id))
    conn.commit()
    cursor.close()
    conn.close()

    return jsonify({"message": "Order status updated"})


@app.route("/admin/orders/<int:id>", methods=["DELETE"])

def admin_delete_order(id):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM orders WHERE id=%s", (id,))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({"message": "Order deleted"})


import numpy as np
import pickle

from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
from PIL import Image
import io



# Load ML model & labels once
model = load_model("final_crop_model.h5")
with open("class_labels.pkl", "rb") as f:
    class_indices = pickle.load(f)
class_labels = [k for k, v in sorted(class_indices.items(), key=lambda item: item[1])]

# Preprocess image
def preprocess_image(img, target_size=(224, 224)):
    from tensorflow.keras.preprocessing import image as keras_image
    img = img.resize(target_size)
    img_array = keras_image.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)
    img_array /= 255.0
    return img_array


@app.route("/predict", methods=["POST"])
def predict():
    if "image" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["image"]

    # ✅ Extract farmer info from JWT
    token = request.headers.get("Authorization", "").replace("Bearer ", "")
    if not token:
        return jsonify({"error": "Unauthorized"}), 401

    try:
        decoded = jwt.decode(token, app.config["SECRET_KEY"], algorithms=["HS256"])
           
        farmer_id = decoded.get("user_id")            # user id from users table
        number = decoded.get("number", "0000") # fallback if not in token
        address = decoded.get("address", "Unknown")  # fallback if not in token
        print("Decoded JWT:", decoded)
        print("Farmer ID:", farmer_id)
        print("Phone Number:", number)
        print("Address:", address)
    except Exception as e:
        return jsonify({"error": "Invalid token", "details": str(e)}), 401

    try:
        # Save uploaded image into uploads folder
        filename = os.path.join(app.config["UPLOAD_FOLDER"], file.filename)
        file.save(filename)

        # Preprocess
        img = Image.open(filename).convert("RGB")
        img_array = preprocess_image(img)

        # Predict
        preds = model.predict(img_array)
        class_idx = np.argmax(preds, axis=1)[0]
        class_name = class_labels[class_idx]
        confidence = float(preds[0][class_idx] * 100)

        # ✅ Insert into DB (linked with users table farmer_id)
        conn = get_db_connection()
        cursor = conn.cursor()
        sql = """INSERT INTO crops 
                 (name, farmer_id, crop_type, quantity, 
                  moisture_content, water_level, image, phone_number, address, humidity) 
                 VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)"""
        values = (
            "ML_Predicted",              
            farmer_id,                  
            class_name,                  
            random.randint(1, 20),       
            random.randint(5, 80),      
            random.randint(100, 500),    
            filename,                   
            number,                      
            address,                    
            random.randint(5, 90)       
        )
        cursor.execute(sql, values)
        conn.commit()
        conn.close()

        return jsonify({
            "message": "Crop stored successfully",
            "predicted_label": class_name,
            "confidence": confidence
            
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500



if __name__ == "__main__":
    app.run(debug=True)
