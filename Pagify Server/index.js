import cors from "cors"
import express from "express"
import dotenv from "dotenv"
import mongodb from "mongodb"
dotenv.config();
const app = express();
const port = process.env.PORT || 5000; 

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Pagify Server is running");
})

app.listen(port, () => {
    console.log(`Pagify server is running on port ${port}`)
})