import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase";
import type { Product } from "../../types/type";

export default function ShowAllProducts() {
  const location = useLocation();
  const initialProducts: Product[] = location.state?.products || [];
  const category: string | undefined = location.state?.category;

  const [products, setProducts] = useState<Product[]>(initialProducts);

  useEffect(() => {
    // اگر فقط category پاس داده شده بود، از Firestore دیتا بگیر
    const fetchProducts = async () => {
      if (category) {
        const q = query(collection(db, "products"), where("category", "==", category));
        const querySnap = await getDocs(q);
        setProducts(
          querySnap.docs.map(
            (doc) => ({ id: doc.id, ...doc.data() } as Product)
          )
        );
      }
    };

    if (!initialProducts.length && category) {
      fetchProducts();
    }
  }, [category, initialProducts.length]);

  return (
    <div>
      <div className="grid lg:grid-cols-4 grid-cols-2 gap-4">
        {products.map((product) => (
          <Card key={product.id} sx={{ maxWidth: 345 }} className="my-3 mx-4">
            <CardActionArea>
              <CardMedia
                component="img"
                height="140"
                image={product.image_url}
                alt={product.image_alt}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {product.name}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {product.description}
                </Typography>
              </CardContent>
            </CardActionArea>
            <CardActions>
              <Link to={`/product/${product.id}`}>
                <Button size="small" color="primary">
                  Show
                </Button>
              </Link>
            </CardActions>
          </Card>
        ))}
      </div>
    </div>
  );
}
