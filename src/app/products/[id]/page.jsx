import Image from "next/image";
import { Button } from "@heroui/react";
import Link from "next/link";
import { getProduct } from "@/lib/products";

const ProductDetailsPage = async ({ params }) => {
  const { id } = await params;

  const product = getProduct(id);

  if (!product) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <h1 className="text-3xl font-bold text-red-500">
          Product Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-0 sm:px-5 py-6 sm:py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-center bg-white shadow-xl rounded-2xl p-4 sm:p-8">

        {/* Product Image */}
        <div>
          <Image
            src={product.image}
            alt={product.name}
            width={600}
            height={600}
            className="w-full h-64 sm:h-[450px] object-cover rounded-xl"
          />
        </div>

        {/* Product Details */}
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-bold">
            {product.name}
          </h1>

          <p className="text-lg text-gray-600">
            {product.description}
          </p>

          <div className="space-y-2 text-lg">
            <p>
              <span className="font-semibold">Brand:</span>{" "}
              {product.brand}
            </p>

            <p>
              <span className="font-semibold">Category:</span>{" "}
              {product.category}
            </p>

            <p>
              <span className="font-semibold">Rating:</span> ⭐{" "}
              {product.rating}
            </p>

            <p>
              <span className="font-semibold">Stock:</span>{" "}
              {product.stock}
            </p>

            <p className="text-3xl font-bold text-orange-500">
              ${product.price}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 sm:gap-4 pt-5">
            <Link href="/signin">
              <Button color="warning" size="lg">
                Buy Now
              </Button>
            </Link>

            <Link href="/products">
              <Button color="primary" variant="bordered" size="lg">
                More Products
              </Button>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetailsPage;