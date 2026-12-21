import Product from "../components/Product"
import Header from "../components/Header"
import Hero from "../components/Hero"
import Productcard from "../components/Productcard"
import ProductCard from "../components/Productcard"


const products = [
  {
    id: 1,
    name: "One 8 ",
    category: "Casual shoes",
    price: 9230,
    rating: 4.5,
    image: "https://one8.com/cdn/shop/files/V10018201_03_1906df54-7626-4b19-9f5e-1cb445922b2b.jpg?v=1794831868&width=2048"
  },
  {
    id: 2,
    name: "Nivea Dominator 2.o",
    category: "Sports Shoes",
    price: 3499,
    rating: 4.7,
    image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/shoe/l/a/4/-original-imahrrjrmunkzh4x.jpeg?q=70"
  },
  {
    id: 3,
    name: "High-Tops Casual Shoes with Lace-Fastening",
    category: "Casual Shoes",
    price: 4745,
    rating: 4.3,
    image: "https://assets-jiocdn.ajio.com/medias/sys_master/root/20230901/KlrN/64f20832afa4cf41f59dad95/-473Wx593H-465049296-tan-MODEL.jpg"
  },
  {
    id: 4,
    name: "Air Jordan 1 Retro HighReebok Classic",
    category: "Sneakers",
    price: 14999,
    rating: 4.4,
    image: "https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/f/f/ff7c9fbNike-DZ5485-003_7.jpg?rnd=20200526195200&tr=w-1536"
  }
];


const Home = () => {
  return (
<> 
    <Header/>
    <Hero/>
    <Productcard/>

    
      
</>
  )
}

export default Home