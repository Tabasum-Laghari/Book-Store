import Navbar from './components/Navbar'
import Banner from './components/Banner'
import Footer from './components/Footer'
import Freebook from './components/Freebook'

export default function App() {
  return (
    <>
      <Navbar />
      {/* pt-16 = height of the fixed navbar, so content isn't hidden behind it */}
      <main className="pt-16 min-h-screen">
        <Banner />
        <Freebook />
      </main>
      <Footer />
    </>
  )
}
