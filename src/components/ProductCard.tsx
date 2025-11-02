import type { ProductType } from "../types/ProductType";

interface ProductCardProps {
product: ProductType
}

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <div className=" w-90 h-120 bg-white shadow ">
      <img className="mt-0" src={product.img} alt="" />
      <p className="mt-20 ">{product.desc}</p>
      <h1 className="font-bold items-start">RS.{product.price}</h1>
      <div>
        <button className="bg-amber-950 text-white font-bold content-center w-60 h-10 rounded-2xl mt-10">
         ORDER NOW
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
