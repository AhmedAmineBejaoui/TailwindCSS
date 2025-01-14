import { useEffect, useRef } from "react"
import { useState } from "react"

function Header ()  {
    const headerRef= useRef();
  useEffect(() => {
        window.addEventListener("scroll", () => {
            if(window.scrollY > 100){
                headerRef.current.style.backgroundColor = "#0c1524"
                headerRef.current.style.padding="20px 0";
            }else{
                headerRef.current.style.background = "transparent";
                headerRef.current.style.padding="60px 0";
            }
        })
  }, [])
  const [links] = useState(["Features", "Team", "Signin"])
  return (
    <header ref={headerRef} className="pt-[60px] fixed top-0 left-0 w-full bg-[#1E2139] z-50 transation-all duration-200">
      <div className="container  mx-auto flex justify-between items-center gap-[30px] sm:gap-0 flex-col sm:flex-row"> 
            <a href="/">

            <img src="/src/assets/images/logo.svg" alt="logo-img" />

            </a>
            <nav>
              <ul className="flex justify-end gap-[50px]">
                  {links.map((link)=>(
                  <li key={link}>
                      <a href={`/${link.toLowerCase()}`} className="text-white opacity-[0.9] hover:underline hover:opacity-[1] transition-opacity duration-200">{link}</a>
                  </li>
                  ))}
              </ul>
            </nav>
      </div>
    </header>
  )
}

export default Header
