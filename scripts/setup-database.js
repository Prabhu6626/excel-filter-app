const { MongoClient } = require("mongodb")

async function setupDatabase() {
  const client = new MongoClient("mongodb://localhost:27019")

  try {
    await client.connect()
    console.log("Connected to MongoDB on port 27019")

    const db = client.db("dataset_filter")

    // Create indexes for better performance
    const collection = db.collection("datasets")

    await collection.createIndex({ CategoryFilter: 1 })
    await collection.createIndex({ BranchFilter: 1 })
    await collection.createIndex({ SupplierFilter: 1 })
    await collection.createIndex({ ArticleNo: 1 })
    await collection.createIndex({ count: -1 })

    console.log("Database indexes created successfully")

    // Check if collection exists and show stats
    const stats = await collection.stats().catch(() => null)
    if (stats) {
      console.log(`Collection has ${stats.count} documents`)
    } else {
      console.log("Collection is empty - ready for data upload")
    }
  } catch (error) {
    console.error("Database setup error:", error)
  } finally {
    await client.close()
  }
}

setupDatabase()
