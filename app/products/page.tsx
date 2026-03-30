import Link from "next/link";
import React from "react";

const ProductPage = () => {
  return (
    <div>
      <h1>Featured Products</h1>
      <Link href="/products/1">View Product 1</Link>
      <Link href="/products/2" className="ml-4">
        View Product 2
      </Link>
      <Link href="/products/3" className="ml-4">
        View Product 3
      </Link>
    </div>
  );
};

export default ProductPage;
