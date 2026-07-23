import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_BRANDS } from "./src/data/mockProducts.ts";
import { Product, Order, OrderCustomer, OrderItem } from "./src/types.ts";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // MongoDB-style dataset collections in server state
  let productsCollection: Product[] = [...MOCK_PRODUCTS];
  let ordersCollection: Order[] = [
    {
      id: "ET-883921",
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      customer: {
        fullName: "Samiul Islam",
        phone: "+880 1711-223344",
        email: "samiul@example.com",
        address: "House 42, Road 11, Banani",
        cityDivision: "Dhaka Division",
        district: "Dhaka",
        notes: "Please call before delivery"
      },
      items: [
        {
          productId: "prod-iphone-16-pro-max",
          productName: "Apple iPhone 16 Pro Max",
          brand: "Apple",
          variantName: "256GB / Desert Titanium",
          unitPrice: 185000,
          quantity: 1,
          image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=800&q=80"
        }
      ],
      subtotal: 185000,
      discountAmount: 0,
      shippingFee: 120,
      totalAmount: 185120,
      paymentMethod: "bkash",
      paymentStatus: "Paid",
      orderStatus: "Out for Delivery",
      trackingHistory: [
        { title: "Order Placed", description: "Order confirmed via bKash payment", timestamp: "2026-07-20 10:15 AM", completed: true },
        { title: "Processing & Quality Check", description: "Serial number verified and packed with Dazzle warranty card", timestamp: "2026-07-20 02:30 PM", completed: true },
        { title: "Handed over to Express Courier", description: "In transit with Pathao Express Rider", timestamp: "2026-07-21 09:00 AM", completed: true },
        { title: "Delivered to Customer", description: "Rider on the way to Banani, Dhaka", timestamp: "2026-07-22 11:00 AM", completed: false }
      ]
    }
  ];

  // User collection for authentication
  let usersCollection = [
    {
      id: "usr-demo-1",
      fullName: "Samiul Islam",
      phone: "+880 1711-223344",
      email: "samiul@example.com",
      address: "House 42, Road 11, Banani",
      cityDivision: "Dhaka Division",
      district: "Dhaka",
      createdAt: new Date().toISOString()
    }
  ];

  // Auth REST Endpoints
  app.post("/api/auth/login", (req, res) => {
    const { identifier } = req.body; // identifier can be phone or email
    if (!identifier || !identifier.trim()) {
      return res.status(400).json({ success: false, message: "Phone number or email required" });
    }

    const cleanId = identifier.trim().toLowerCase();
    let user = usersCollection.find(
      u => u.phone.toLowerCase().includes(cleanId) || u.email.toLowerCase() === cleanId
    );

    if (!user) {
      user = {
        id: `usr-${Date.now()}`,
        fullName: cleanId.includes("@") ? cleanId.split("@")[0] : "Elite Customer",
        phone: cleanId.includes("@") ? "+880 1711-223344" : identifier,
        email: cleanId.includes("@") ? identifier : `${cleanId.replace(/\D/g, "") || "user"}@dazzle.bd`,
        address: "House 24, Road 7, Banani",
        cityDivision: "Dhaka Division",
        district: "Dhaka",
        createdAt: new Date().toISOString()
      };
      usersCollection.push(user);
    }

    res.json({
      success: true,
      message: "Successfully logged in!",
      user
    });
  });

  app.post("/api/auth/register", (req, res) => {
    const { fullName, phone, email, address, cityDivision, district } = req.body;
    if (!fullName || !phone) {
      return res.status(400).json({ success: false, message: "Full Name and Phone Number are required" });
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      fullName,
      phone,
      email: email || `${phone.replace(/\D/g, "") || "user"}@dazzle.bd`,
      address: address || "House 1, Road 2",
      cityDivision: cityDivision || "Dhaka Division",
      district: district || "Dhaka",
      createdAt: new Date().toISOString()
    };

    usersCollection.push(newUser);
    res.status(201).json({
      success: true,
      message: "Account created successfully!",
      user: newUser
    });
  });

  app.get("/api/auth/demo", (_req, res) => {
    res.json({
      success: true,
      user: usersCollection[0]
    });
  });

  // Initialize Gemini AI Client lazily/safely
  const getGeminiClient = () => {
    if (!process.env.GEMINI_API_KEY) {
      return null;
    }
    return new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  };

  // REST APIs
  // 1. Get Products with MongoDB-style query filters
  app.get("/api/products", (req, res) => {
    try {
      const { category, brand, q, minPrice, maxPrice, warranty, sort, flashDeal } = req.query;

      let result = [...productsCollection];

      if (category && category !== 'all') {
        result = result.filter(p => p.category === category);
      }

      if (brand && brand !== 'All Brands') {
        result = result.filter(p => p.brand.toLowerCase() === (brand as string).toLowerCase());
      }

      if (q) {
        const queryStr = (q as string).toLowerCase().trim();
        result = result.filter(p =>
          p.name.toLowerCase().includes(queryStr) ||
          p.brand.toLowerCase().includes(queryStr) ||
          p.shortDescription.toLowerCase().includes(queryStr) ||
          p.categoryLabel.toLowerCase().includes(queryStr)
        );
      }

      if (minPrice) {
        result = result.filter(p => p.price >= Number(minPrice));
      }

      if (maxPrice) {
        result = result.filter(p => p.price <= Number(maxPrice));
      }

      if (warranty && warranty !== 'All') {
        result = result.filter(p => p.warrantyType === warranty);
      }

      if (flashDeal === 'true') {
        result = result.filter(p => p.isFlashDeal);
      }

      // Sorting logic
      if (sort === 'price-low') {
        result.sort((a, b) => a.price - b.price);
      } else if (sort === 'price-high') {
        result.sort((a, b) => b.price - a.price);
      } else if (sort === 'rating') {
        result.sort((a, b) => b.rating - a.rating);
      } else if (sort === 'discount') {
        result.sort((a, b) => (b.flashDealDiscount || 0) - (a.flashDealDiscount || 0));
      }

      res.json({
        success: true,
        count: result.length,
        products: result
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // 2. Get Single Product
  app.get("/api/products/:id", (req, res) => {
    const product = productsCollection.find(p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, product });
  });

  // 3. Get Categories
  app.get("/api/categories", (_req, res) => {
    res.json({ success: true, categories: MOCK_CATEGORIES });
  });

  // 4. Get Brands
  app.get("/api/brands", (_req, res) => {
    res.json({ success: true, brands: MOCK_BRANDS });
  });

  // 5. Create Order
  app.post("/api/orders", (req, res) => {
    try {
      const { customer, items, subtotal, discountAmount, shippingFee, paymentMethod } = req.body;

      if (!customer || !items || items.length === 0) {
        return res.status(400).json({ success: false, message: "Invalid order details" });
      }

      const randomNum = Math.floor(100000 + Math.random() * 900000);
      const trackingCode = `ET-${randomNum}`;

      const totalAmount = subtotal - (discountAmount || 0) + (shippingFee || 0);

      const newOrder: Order = {
        id: trackingCode,
        createdAt: new Date().toISOString(),
        customer: customer as OrderCustomer,
        items: items as OrderItem[],
        subtotal,
        discountAmount: discountAmount || 0,
        shippingFee: shippingFee || 0,
        totalAmount,
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'Cash on Delivery' : 'Paid',
        orderStatus: 'Order Placed',
        trackingHistory: [
          {
            title: "Order Placed",
            description: `Order successfully received via ${paymentMethod.toUpperCase()}`,
            timestamp: new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" }),
            completed: true
          },
          {
            title: "Processing & Serial Check",
            description: "Verifying device IMEIs/Serial numbers and assigning warranty",
            timestamp: "Pending",
            completed: false
          },
          {
            title: "Dispatched",
            description: "Handed to courier for delivery",
            timestamp: "Pending",
            completed: false
          },
          {
            title: "Delivered",
            description: "Item delivered to customer",
            timestamp: "Pending",
            completed: false
          }
        ]
      };

      ordersCollection.unshift(newOrder);

      // Decrement stock in dataset
      items.forEach((item: OrderItem) => {
        const prod = productsCollection.find(p => p.id === item.productId);
        if (prod) {
          prod.stockCount = Math.max(0, prod.stockCount - item.quantity);
        }
      });

      res.status(201).json({
        success: true,
        order: newOrder,
        message: "Order placed successfully!"
      });
    } catch (err: any) {
      res.status(500).json({ success: false, error: err.message });
    }
  });

  // 6. Look up Order by tracking ID or phone
  app.get("/api/orders/lookup", (req, res) => {
    const { trackingCode, phone } = req.query;

    if (!trackingCode && !phone) {
      return res.status(400).json({ success: false, message: "Please provide tracking code or phone number" });
    }

    let foundOrders = [...ordersCollection];

    if (trackingCode) {
      foundOrders = foundOrders.filter(o => o.id.toLowerCase() === (trackingCode as string).toLowerCase().trim());
    } else if (phone) {
      foundOrders = foundOrders.filter(o => o.customer.phone.includes((phone as string).trim()));
    }

    res.json({
      success: true,
      count: foundOrders.length,
      orders: foundOrders
    });
  });

  // 7. Get Recent Orders
  app.get("/api/orders", (_req, res) => {
    res.json({ success: true, count: ordersCollection.length, orders: ordersCollection });
  });

  // 8. AI Tech Assistant API (Powered by Gemini)
  app.post("/api/ai-assistant", async (req, res) => {
    try {
      const { userQuery, contextProduct } = req.body;

      const ai = getGeminiClient();
      if (!ai) {
        return res.json({
          success: true,
          answer: "Elite Tech AI Assistant is ready! For instant advice, our products come with 100% genuine manufacturer or Dazzle Bangladesh warranty. You can ask me to compare devices, pick the best phone under ৳150,000, or check specs."
        });
      }

      const productsSummary = productsCollection.map(p =>
        `- ${p.name} (${p.brand}): ৳${p.price.toLocaleString()} BDT, Specs: ${p.specs.map(s => `${s.label}:${s.value}`).join('; ')}`
      ).join('\n');

      const systemPrompt = `You are "Elite Tech AI Advisor" for Elite Tech from Dazzle Bangladesh (dazzle.com.bd).
You are an expert gadget, laptop, smartphone, and audio consultant in Bangladesh.
All prices are in Bangladeshi Taka (BDT ৳).

Here is our currently available stock catalog:
${productsSummary}

Key Store Policies:
- 100% Genuine Authentic Tech with Official or Dazzle Warranty
- Fast 4-hour express delivery inside Dhaka city, 24-48 hours all across Bangladesh
- Payment via bKash, Nagad, Cash on Delivery, and Credit/Debit Cards
- 0% EMI options available up to 12 months with leading BD banks

Rule: Give helpful, concise, well-formatted bullet points comparing or recommending products from our catalog or explaining specs. If asking for budget recommendation in BDT, match closest products. Always maintain a polite, tech-expert tone.`;

      const userContent = contextProduct
        ? `Customer is viewing product: ${contextProduct.name} (৳${contextProduct.price.toLocaleString()}). Question: ${userQuery}`
        : userQuery;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: userContent,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7
        }
      });

      res.json({
        success: true,
        answer: response.text || "Thank you for asking Elite Tech! Please let us know if you need further help with our gadget catalog."
      });
    } catch (err: any) {
      console.error("AI Assistant Error:", err);
      res.status(500).json({
        success: false,
        error: "Could not generate AI advice at the moment.",
        fallbackAnswer: "Elite Tech from Dazzle offers 100% genuine gadgets with official warranty and fast delivery across Bangladesh. Please browse our product catalog or contact customer support at +880 1700-000000."
      });
    }
  });

  // Vite Middleware or Production Static Serve
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Elite Tech Server] Running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
