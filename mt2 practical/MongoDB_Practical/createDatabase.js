
const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();

        console.log("MongoDB Connected Successfully");

        const db = client.db("studentDB");

        const collections = await db.listCollections(
            { name: "student" }
        ).toArray();

        if (collections.length === 0) {
            await db.createCollection("student");
            console.log("Student collection created successfully");
        } else {
            console.log("Student collection already exists");
        }

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await client.close();
    }
}

main();
