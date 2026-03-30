import { Suspense } from "react";
import Product from "../components/product";
import Reviews from "../components/reviews";

const ProductReviews = () => {
  return (
    <div>
      <h1>Product Reviews</h1>
      <Suspense fallback={<div>Loading product...</div>}>
        <Product />
      </Suspense>
      <Suspense fallback={<div>Loading reviews...</div>}>
        <Reviews />
      </Suspense>
    </div>
  );
};

export default ProductReviews;
