import { Link } from 'react-router-dom';
import hero1 from '../assets/hero1.webp';
import hero2 from '../assets/hero2.webp';
import hero3 from '../assets/hero3.webp';
import hero4 from '../assets/hero4.webp';
const carouselImage = [hero1, hero2, hero3, hero4];

const Hero = () => {
   return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
         <div>
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight">
               We're changing the way people shop.
            </h1>
            <p className="mt-8 max-w-x1 text-lg leading-8">
               Lorem ipsum dolor sit amet consectetur adipisicing elit.
               Distinctio placeat maxime quibusdam et hic cupiditate.
            </p>
            <div className="mt-10">
               <Link to="products" className="btn btn-primary">
                  Our Products
               </Link>
            </div>
         </div>
         <div className="hidden lg:flex h-[28rem] carousel carousel-center bg-neutral rounded-box  space-x-4 p-4">
            {/* <div className="hidden lg:block bg-red-500 h-20"> */}
            {carouselImage.map((image, index) => {
               return (
                  <div key={image} className="carousel-item">
                     <img
                        src={image}
                        className="rounded-box h-full w-80 object-cover"
                     />
                  </div>
               );
            })}
         </div>
      </div>
   );
};

export default Hero;
