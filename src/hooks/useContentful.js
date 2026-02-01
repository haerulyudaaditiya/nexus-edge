import { createClient } from 'contentful';
import { useState, useEffect } from 'react';

const client = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
});

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await client.getEntries({
          content_type: 'product', // Note: Content type ID is case-sensitive, usually lowercase
        });

        const formattedProducts = response.items.map((item) => {
          const { fields, sys } = item;
          return {
            id: sys.id,
            productName: fields.productName,
            slug: fields.slug,
            price: fields.price,
            description: fields.description,
            // Assuming cosImageUrl is a string URL. If it's an asset, we'd need fields.cosImageUrl.fields.file.url
            cosImageUrl: fields.cosImageUrl, 
            accentColor: fields.accentColor,
          };
        });

        setProducts(formattedProducts);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return { products, loading, error };
};
