import "./App.css";
import ProductCard from "./components/ProductCard";
import type { ProductType } from "./types/ProductType";


function App() {
async function fetchproducts(){
  const response = await  fetch ('data .json');
  const data = await response.json();
  setProduct(data);
  console.log('fetch Products')
}



  const products: ProductType[] = [
    {
      img: "https://placehold.co/600x400",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      price: 250,
      id: 1,
      isNew: false,
    },
    {
      img: "https://placehold.co/600x400",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      price: 250,
      id: 2,
      isNew: true,
    },
    {
      img: "https://placehold.co/600x400",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      price: 450,
      id: 3,
      isNew: false,
    },
    {
      img: "https://placehold.co/600x400",
      desc: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
      price: 450,
      id: 3,
      isNew: false,
    },
    
  ];
  return (
    <>
      <div className="flex gap-4">
       {
        products.map( item  =><ProductCard product={item}  />)

       }
      </div>
    </>
  );
}

export default App;
