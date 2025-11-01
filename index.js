const express = require ('express')
const cors = require ('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express()
const port = process.env.PORT || 3000


app.use(cors());
app.use(express.json());


const uri = "mongodb+srv://smartdb:1rCyR26K5DVVgROi@cluster0.obmjqd4.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

app.get('/', (req, res)=>{
    res.send('Smart Server Is Running')
})

async function run() {
  try {
    await client.connect();

    const db = client.db('smart_db')
    const productsCollection = db.collection('products')

    // GET all products
app.get('/products', async (req, res) => {
    const cursor = productsCollection.find();
    const result = await cursor.toArray();
    res.send(result);
});

    //GET products by ID
app.get('/products/:id', async (req, res) =>{
    const id = req.params.id;
    const query = { _id: new ObjectId(id) };
    const result = await productsCollection.findOne(query);
    res.send(result);
})

// POST a new product
app.post('/products', async (req, res) => {
    const newProduct = req.body;
    const result = await productsCollection.insertOne(newProduct);
    res.send(result);
});

    //PATCH
    app.patch('/product/:id', async (req, res) => {
        const id = req.params.id;
        const updatedProducts = req.body;
        const query = { _id: new ObjectId(id) }; 
        const update = {
            $set: {
                name: updatedProducts.name,
                price: updatedProducts.price
            }
        };
        const result = await productsCollection.updateOne(query, update);
        res.send(result);
    });


    // DELETE 
    app.delete('/products/:id', async(req, res) =>{
        const id = req.params.id;
        const query = {_id: new ObjectId(id)};
        const result = await productsCollection.deleteOne(query);
        res.send(result);
    })


    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {

  }
}
run().catch(console.dir);

app.listen(port, () =>{
    console.log(`Smart Server Is Running on Port, ${port}` )
})


