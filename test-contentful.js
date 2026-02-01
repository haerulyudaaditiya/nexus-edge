import contentful from 'contentful';
import dotenv from 'dotenv';

dotenv.config();

const client = contentful.createClient({
  space: process.env.VITE_CONTENTFUL_SPACE_ID,
  accessToken: process.env.VITE_CONTENTFUL_ACCESS_TOKEN,
});

async function testFetch() {
  console.log("Testing Contentful Connection...");
  console.log("Space ID:", process.env.VITE_CONTENTFUL_SPACE_ID);
  
  try {
    const response = await client.getEntries({
      content_type: 'product',
    });
    
    console.log("✅ Success! Found", response.total, "entries.");
    if (response.items.length > 0) {
      console.log("First Item Fields:", JSON.stringify(response.items[0].fields, null, 2));
    } else {
      console.log("⚠️ No entries found. Check Content Type ID 'product' matches your Contentful model.");
    }
  } catch (error) {
    console.error("❌ Error fetching:", error.message);
    if (error.sys) console.error("Error details:", error.sys);
  }
}

testFetch();
