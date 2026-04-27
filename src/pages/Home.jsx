import Banner from '../components/Banner'
import Carousel from '../components/Carousel'
import Reviews from '../components/Reviews'
import Products from '../components/Products'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Banner />
      <Products />
      <Carousel />
      <Reviews />
      <Footer />
    </main>
  )
}
