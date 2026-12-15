
import { useState } from 'react'
import Bnrimg from '../assets/Bnrimg.jpg'

export default function Banner() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    const email = new FormData(e.currentTarget).get('email')

    console.log('Subscribe:', email)

    setSubscribed(true)
  }

  return (
    <div className="max-w-screen-2xl container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center gap-8 pt-10 pb-10">

      {/* Left Side */}
      <div className="w-full md:w-1/2 order-2 md:order-1">

        <div className="space-y-6 text-center md:text-left">

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
            Hello, Welcome here to learn something{' '}
            <span className="text-pink-500">
              new everyday!!!
            </span>
          </h1>

          <p className="text-base sm:text-lg">
            Discover a world of knowledge and expand your horizons with our
            diverse range of courses.
          </p>

          {/* Email Subscription */}
          <form
            onSubmit={handleSubmit}
            className="join w-full max-w-md mx-auto md:mx-0"
          >
            <div className="flex-1">

              <label className="input validator join-item w-full">

                <svg
                  className="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </g>
                </svg>

                <input
                  type="email"
                  name="email"
                  placeholder="mail@site.com"
                  required
                />

              </label>

              <div className="validator-hint hidden">
                Enter valid email address
              </div>

            </div>

            <button type="submit" className="btn btn-neutral join-item">
              Join
            </button>

          </form>

          {/* Success Message */}
          {subscribed && (
            <p className="text-success font-medium">
              Thanks for joining!
            </p>
          )}

          {/* Browse Courses */}
          <div className="flex justify-center md:justify-start">
            <button
              type="button"
              className="btn btn-secondary w-full sm:w-auto"
            >
              Browse Courses
            </button>
          </div>

        </div>
      </div>

      {/* Right Side - Image */}
      <div className="w-full md:w-1/2 order-1 md:order-2 flex justify-center items-center">

        <img
          src={Bnrimg}
          className="w-full max-w-xs sm:max-w-sm md:max-w-md object-contain"
          alt="Learning banner"
        />

      </div>

    </div>
  )
}
