import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import { MongoClient, ServerApiVersion } from "mongodb";
dotenv.config();
const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri =
  `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.mvfiisx.mongodb.net/?appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});


async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    
    const photocardCollection = client.db("lergeDataDB").collection("photocardCollection");

    app.get("/photoCards", async(req, res) => {
        const page = parseInt(req.query.page || 1);
        const limit = parseInt(req.query.limit || 10);
        const skip = (page - 1) * limit

        const cursor = photocardCollection.find().skip(skip).limit(limit)
        const result = await cursor.toArray();

        const totalItems = await photocardCollection.countDocuments();
        const totalPages = Math.ceil(totalItems / limit);
        
        res.send({
            totalItems,
            totalPages,
            currentPage: page,
            data: result
        });
    })

    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Pagify Server is running");
});

app.listen(port, () => {
  console.log(`Pagify server is running on port ${port}`);
});
