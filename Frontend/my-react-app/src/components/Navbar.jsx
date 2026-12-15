
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [sticky, setSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setSticky(true)
      } else {
        setSticky(false)
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navItem = (
    <>
      <li><a href="#home">Home</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#courses">Course</a></li>
      <li><a href="#contact">Contact</a></li>
    </>
  )

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 duration-200 transition-all ease-in-out ${
        sticky
          ? 'bg-base-200 shadow-md'
          : 'bg-base-100'
      }`}
    >
      <div className="max-w-screen-2xl mx-auto px-4 md:px-10">

        <div className="navbar">

          <div className="navbar-start">

            <div className="dropdown lg:hidden">
              <div tabIndex={0} role="button" className="btn btn-ghost">
                ☰
              </div>

              <ul className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
                {navItem}
              </ul>
            </div>

            <a href="#" className="btn btn-ghost text-xl">
              BookStore
            </a>

          </div>

          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal">
              {navItem}
            </ul>
          </div>

          <div className="navbar-end gap-3">

            <label className="input input-bordered hidden md:flex items-center gap-2">
              <input type="search" className="grow" placeholder="Search" />
            </label>

            <label className="swap swap-rotate">
              <input
                type="checkbox"
                className="theme-controller"
                value="synthwave"
              />
              <span className="swap-off">☀️</span>
              <span className="swap-on">🌙</span>
            </label>

            <a href="#" className="btn">
              Login
            </a>

          </div>

        </div>
      </div>
    </div>
  )
}
