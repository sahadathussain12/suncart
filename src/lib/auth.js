import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const client = new MongoClient(
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/suncart",
  { serverSelectionTimeoutMS: 5000 }
);

try {
  await client.connect();
} catch {
  // Auth needs MONGO_URI set in Vercel; public pages must not crash.
}
const db = client.db('suncart');

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    // Optional: if you don't provide a client, database transactions won't be enabled.
    client
  }),
   emailAndPassword: { 
    enabled: true, 
  }, 
    socialProviders: {
        google: { 
            clientId: process.env.CLIENT_ID , 
            clientSecret: process.env.CLIENT_SECRET  
        }, 
    },
});