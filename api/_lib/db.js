// MongoDB Atlas connection helper.
// Serverless functions can be re-used between requests, so the connection promise is
// cached on `global` to avoid opening a new connection on every request.
const seed = require("./seed");

const cache = global._spMongo || (global._spMongo = { promise: null });

async function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");
  if (!cache.promise) {
    const { MongoClient } = require("mongodb"); // loaded here so the site still works without a database
    cache.promise = new MongoClient(uri, { maxPoolSize: 5, serverSelectionTimeoutMS: 8000 })
      .connect()
      .catch((err) => { cache.promise = null; throw err; });
  }
  const client = await cache.promise;
  return client.db(process.env.MONGODB_DB || "socialpulse");
}

// Read a catalogue collection (packages / portfolio). Seeds it on first use.
// If the DB is unreachable we serve the built-in data so the website never breaks.
async function getCatalog(name) {
  try {
    const col = (await getDb()).collection(name);
    if ((await col.countDocuments()) === 0) await col.insertMany(seed[name].map((d) => ({ ...d })));
    return { items: await col.find({}, { projection: { _id: 0 } }).sort({ id: 1 }).toArray(), source: "mongodb" };
  } catch (err) {
    console.error(`getCatalog(${name}) fallback:`, err.message);
    return { items: seed[name], source: "fallback" };
  }
}

// Insert a document. Returns { db, id } or null if the database is unavailable.
async function saveRecord(collection, doc) {
  try {
    const db = await getDb();
    const r = await db.collection(collection).insertOne(doc);
    return { db, id: r.insertedId };
  } catch (err) {
    console.error(`saveRecord(${collection}) failed:`, err.message);
    return null;
  }
}

async function attachAiResult(saved, collection, ai) {
  if (!saved) return;
  try {
    await saved.db.collection(collection).updateOne(
      { _id: saved.id },
      { $set: { aiResponse: ai.text, aiSource: ai.source, aiAt: new Date() } }
    );
  } catch (err) {
    console.error("attachAiResult failed:", err.message);
  }
}

module.exports = { getDb, getCatalog, saveRecord, attachAiResult };
