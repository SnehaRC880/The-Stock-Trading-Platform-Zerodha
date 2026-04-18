require('dotenv').config();

const express = require("express");
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const cookieParser = require("cookie-parser");
const authRoute = require("./Routes/AuthRoute");

const {HoldingsModel} = require("./model/HoldingsModel");
const {PositionsModel} = require("./model/PositionsModel");
const OrdersModel = require("./model/OrderModel");

const PORT = process.env.PORT || 3002;
const url = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// app.get('/addHoldings',async(req,res) => {
//   let tempHoldings = [
//     {
//     name: "BHARTIARTL",
//     qty: 2,
//     avg: 538.05,
//     price: 541.15,
//     net: "+0.58%",
//     day: "+2.99%",
//   },
//   {
//     name: "HDFCBANK",
//     qty: 2,
//     avg: 1383.4,
//     price: 1522.35,
//     net: "+10.04%",
//     day: "+0.11%",
//   },
//   {
//     name: "HINDUNILVR",
//     qty: 1,
//     avg: 2335.85,
//     price: 2417.4,
//     net: "+3.49%",
//     day: "+0.21%",
//   },
//   {
//     name: "INFY",
//     qty: 1,
//     avg: 1350.5,
//     price: 1555.45,
//     net: "+15.18%",
//     day: "-1.60%",
//     isLoss: true,
//   },
//   {
//     name: "ITC",
//     qty: 5,
//     avg: 202.0,
//     price: 207.9,
//     net: "+2.92%",
//     day: "+0.80%",
//   },
//   {
//     name: "KPITTECH",
//     qty: 5,
//     avg: 250.3,
//     price: 266.45,
//     net: "+6.45%",
//     day: "+3.54%",
//   },
//   {
//     name: "M&M",
//     qty: 2,
//     avg: 809.9,
//     price: 779.8,
//     net: "-3.72%",
//     day: "-0.01%",
//     isLoss: true,
//   },
//   {
//     name: "RELIANCE",
//     qty: 1,
//     avg: 2193.7,
//     price: 2112.4,
//     net: "-3.71%",
//     day: "+1.44%",
//   },
//   {
//     name: "SBIN",
//     qty: 4,
//     avg: 324.35,
//     price: 430.2,
//     net: "+32.63%",
//     day: "-0.34%",
//     isLoss: true,
//   },
// ];
//    tempHoldings.forEach((item) => {
//      let newHolding = new HoldingsModel({
//         name: item.name,
//         qty: item.qty,
//         avg: item.avg,
//         price: item.price,
//         net: item.net,
//         day: item.day,
//      });
//      newHolding.save();
//    });
//    res.send("Done!");
//    console.log(" is Done!");
// })

// app.get('/addPositions',async(req,res) => {
//  let tempPositions = [
//   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   }, 
// ] 
//    tempPositions.forEach((item) =>{
//     let newPosition = new PositionsModel({
//     product: item.product,
//     name: item.name,
//     qty: item.qty,
//     avg: item.avg,
//     price: item.price,
//     net: item.net,
//     day: item.day,
//     isLoss: item.isLoss,
//     })
//     newPosition.save();
//    })
//    res.send("Done");
//    console.log("isDone");
// })

// app.get('/allHoldings',async(req,res) => {
//     let allHoldings = await HoldingsModel.find({});
//     res.json(allHoldings);
// })

app.get("/allHoldings", async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json({ success: true, data: allHoldings });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// app.get('/allPositions',async(req,res) => {
//     let allPositions = await PositionsModel.find({});
//     res.json(allPositions);
// })

app.get("/allPositions", async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json({ success: true, data: allPositions });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// app.post('/newOrder', async (req, res) => {
//     const newOrder = new OrdersModel({
//       name: req.body.name,
//       qty: req.body.qty,
//       price: req.body.price,
//       mode: req.body.mode,
//     });
//     newOrder.save();
//     res.send("saved");
// });

app.post('/newOrder', async (req, res) => {
  try {
    const newOrder = new OrdersModel({
      name: req.body.name,
      qty: req.body.qty,
      price: req.body.price,
      mode: req.body.mode,
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order saved successfully",
      order: newOrder
    });
  } catch (error) {
    console.error("Error saving order:", error);
    res.status(500).json({ error: "Failed to save order" });
  }
});

mongoose.connection.on("connected", () => {
  console.log("MongoDB connected");
});


const corsOption = {
    origin: "http://localhost:3000",
    methods: "GET, POST, PUT, DELETE, PATCH, HEAD",
    credentials: true,
    allowedHeaders: ['Authorization', 'Content-Type'],
};

app.use(cookieParser());
app.use(cors(corsOption));

app.use("/",authRoute);


// app.options("*", cors({
//   origin: "http://localhost:3000",
//   credentials: true,
// }));


// app.post("./newupdate",(req,res) => {
//     console.log("done");
//     res.send("done");
// })

// app.post("/newOrder", (req, res) => {
//   console.log("BODY:", req.body);
//   res.send("Received");
// });

app.use((req, res, next) => {
  console.log("ORIGIN:", req.headers.origin);
  next();
});



app.listen(PORT, () => {
    console.log("App started!");
    mongoose.connect(url);
    console.log("DB connected");
});