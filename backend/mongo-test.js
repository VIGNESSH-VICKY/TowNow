const { MongoClient } = require("mongodb");

const uri =
  "mongodb+srv://townowadmin:Townow12345@townowcluster.yvuahxl.mongodb.net/?retryWrites=true&w=majority&appName=TowNowCluster";

async function testConnection() {
  const client = new MongoClient(uri);

  try {
    console.log("Connecting to MongoDB...");
    await client.connect();

    console.log("✅ MongoDB Connected Successfully!");

    const db = client.db("townow");
    console.log("Database Name:", db.databaseName);

    await client.close();
    console.log("Connection Closed.");
  } catch (err) {
    console.error("❌ Error:");
    console.error(err);
  }
}

testConnection();