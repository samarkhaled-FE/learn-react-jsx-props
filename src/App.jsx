
import Header from './Components/Header/Header';
import Menu from './Components/Menu/Menu';
import PizzaList from './Components/PizzaList/PizzaList';
import Footer from './Components/Footer/Footer';
import './App.css';


const pizzaData = [
  {
    number: 1,
    title: 'Focaccia',
    describtion: 'Bread with italian olive oil and rosemary',
    img: '/pizzas/focaccia.jpg',
    price: 6,
    soldOut: false,
  },
  {
    number: 2,
    title: 'Pizza Margherita',
    describtion: 'Tomato and mozarella',
    img: '/pizzas/margherita.jpg',
    price: 10,
    soldOut: false,
  },
  {
    number: 3,
    title: 'Pizza Spinaci',
    describtion: 'Tomato, mozarella, spinach, and ricotta cheese',
    img: '/pizzas/spinaci.jpg',
    price: 12,
    soldOut: false,
  },
  {
    number: 4,
    title: 'Pizza Funghi',
    describtion: 'Tomato, mozarella, mushrooms, and onion',
    img: '/pizzas/funghi.jpg',
    price: 12,
    soldOut: false,
  },
  {
    number: 5,
    title: 'Pizza Salamino',
    describtion: 'Tomato, mozarella, and pepperoni',
    img: '/pizzas/salamino.jpg',
    price: 15,
    soldOut: true,
  },
  {
    number: 6,
    title: 'Pizza Prosciutto',
    describtion: 'Tomato, mozarella, ham, arugula, and burrata cheese',
    img: '/pizzas/prosciutto.jpg',
    price: 18,
    soldOut: false,
  },
];

function App() {
  return (
    <>
      <Header />
      <Menu />
      <PizzaList pizzas={pizzaData} />
      <Footer />
    </>
  );
}

export default App
