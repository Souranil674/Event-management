const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root",  
    database: "event_management"
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.log(" Database connection failed:");
        console.log(err.message);
        return;
    }
    console.log("✅ MySQL Connected Successfully");
});


// ================= USER SIGNUP =================
app.post("/signup", (req, res) => {
    const { name, email, password } = req.body;

    db.query(
        "INSERT INTO users (name,email,password) VALUES (?,?,?)",
        [name, email, password],
        (err) => {
            if (err) {
                res.send("Error inserting user");
            } else {
                res.send("User Registered Successfully");
            }
        }
    );
});


// ================= USER LOGIN =================
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    db.query(
        "SELECT * FROM users WHERE email=? AND password=?",
        [email, password],
        (err, result) => {
            if (err) {
                res.send("Database error");
            } else if (result.length > 0) {
                res.send("Login Successful");
            } else {
                res.send("Invalid Credentials");
            }
        }
    );
});


// ================= ADD PRODUCT =================
app.post("/addProduct", (req, res) => {
    const { name, price, vendor_id } = req.body;

    db.query(
        "INSERT INTO products (name,price,vendor_id,status) VALUES (?,?,?,?)",
        [name, price, vendor_id, "Pending"],
        (err) => {
            if (err) res.send("Error adding product");
            else res.send("Product Added Successfully");
        }
    );
});


// ================= GET PRODUCTS =================
app.get("/products", (req, res) => {
    db.query("SELECT * FROM products", (err, result) => {
        if (err) res.send("Error fetching products");
        else res.json(result);
    });
});


// ================= PLACE ORDER =================
app.post("/order", (req, res) => {
    const { user_id, product_id } = req.body;

    db.query(
        "INSERT INTO orders (user_id,product_id,status) VALUES (?,?,?)",
        [user_id, product_id, "Ordered"],
        (err) => {
            if (err) res.send("Error placing order");
            else res.send("Order Placed Successfully");
        }
    );
});


// ================= START SERVER =================
app.listen(5000, () => {
    console.log("🚀 Server running on http://localhost:5000");
});
