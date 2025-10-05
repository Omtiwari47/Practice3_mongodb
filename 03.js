const mongoose = require("mongoose");

// ✅ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/ecommerceDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ Connection Error:", err));

// ✅ Step 1: Define Schema with Nested Documents
const variantSchema = new mongoose.Schema({
  color: String,
  size: String,
  stock: Number
});

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  variants: [variantSchema] // Nested Array of Objects
});

// ✅ Step 2: Create Model
const Product = mongoose.model("Product", productSchema);

// ✅ Step 3: Insert Sample Data (Optional)
async function insertSampleData() {
  await Product.deleteMany(); // Clear old data

  const sampleProducts = [
    {
      name: "T-Shirt",
      price: 499,
      category: "Clothing",
      variants: [
        { color: "Red", size: "M", stock: 25 },
        { color: "Blue", size: "L", stock: 10 }
      ]
    },
    {
      name: "Sneakers",
      price: 2999,
      category: "Footwear",
      variants: [
        { color: "White", size: "9", stock: 15 },
        { color: "Black", size: "8", stock: 8 }
      ]
    },
    {
      name: "Backpack",
      price: 1299,
      category: "Accessories",
      variants: [
        { color: "Grey", size: "Large", stock: 12 },
        { color: "Blue", size: "Medium", stock: 5 }
      ]
    }
  ];

  await Product.insertMany(sampleProducts);
  console.log("✅ Sample products inserted successfully!");
}

// ✅ Step 4: Example Queries
async function runQueries() {
  console.log("\n📦 All Products:");
  const allProducts = await Product.find();
  console.log(allProducts);

  console.log("\n👕 Products in 'Clothing' Category:");
  const clothingProducts = await Product.find({ category: "Clothing" });
  console.log(clothingProducts);

  console.log("\n🎨 Projecting Variant Details (Only name and variants):");
  const variantProjection = await Product.find({}, { name: 1, variants: 1, _id: 0 });
  console.log(variantProjection);

  mongoose.connection.close();
}

// ✅ Step 5: Run Everything
insertSampleData().then(runQueries);
