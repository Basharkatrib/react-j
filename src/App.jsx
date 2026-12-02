import './App.css';
import Card from './Card';
import Navbar from './Navbar';

function App() {

  const products = [
    {
      id: 1,
      name: "Ipad",
      des: "Funny product",
      price: 200
    },
    {
      id: 2,
      name: "Mobile",
      des: "Funny product",
      price: 400
    },
    {
      id: 3,
      name: "Iphone",
      des: "Funny product",
      price: 800
    }
  ];


  return (
    <div>
      <Navbar />
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 bg-black p-5 sm:p-12'>
        {
          products.map((prod) => (<Card key={prod.id} name={prod.name} des={prod.des} price={prod.price} />))
        }
      </div>
    </div>
  );
}
export default App;
