import { useEffect, useState } from 'react'
import SliderModule from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

// Kuch environments mein default import { default: Slider } ki shakl mein aata hai
const Slider = SliderModule.default ?? SliderModule

export default function Freebook() {
  const [list, setList] = useState([])

  // public/list.json ko fetch se load karein (import nahi karein)
  useEffect(() => {
    fetch('/list.json')
      .then((res) => res.json())
      .then((data) => setList(data))
      .catch((err) => console.error('list.json load nahi hua:', err))
  }, [])

  // Filter free books
  const filterData = list.filter((data) => data.category === 'free')

  // Slider settings
  const settings = {
    dots: true,
    infinite: filterData.length > 3,
    speed: 500,
    slidesToShow: Math.min(filterData.length, 3),
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: Math.min(filterData.length, 2),
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  }

  return (
    <div className="max-w-screen-2xl container mx-auto px-4 md:px-8 pt-10 pb-10">

      {/* Heading */}
      <h1 className="text-3xl font-bold text-center my-10">
        Free Books
      </h1>

      <p className="text-center mb-8">
        Here are some free books you can download!
      </p>

      {/* Books Slider */}
      {filterData.length > 0 ? (
        <Slider {...settings}>
          {filterData.map((book) => (
            <div key={book.id} className="px-3">
              <div className="border rounded-lg p-4 shadow-md">

                <h2 className="text-xl font-bold mb-2">
                  {book.name}
                </h2>

                <p className="text-gray-600 mb-4">
                  {book.title}
                </p>

                <p className="text-sm text-green-600 font-semibold">
                  Free
                </p>

              </div>
            </div>
          ))}
        </Slider>
      ) : (
        <p className="text-center text-gray-500">
          No free books available.
        </p>
      )}

    </div>
  )
}