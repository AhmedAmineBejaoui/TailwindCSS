import { useState } from "react";
import { FaTwitter, FaInstagram, FaFacebookF } from "react-icons/fa";

function Footer() {
  const [contact] = useState([
    {
      icon: "icon-phone.svg",
      text: "+1-543-123-4567",
    },
    {
      icon: "icon-email.svg",
      text: "RwIgM@example.com",
    },
  ]);

  const [links] = useState([
    "About Us",
    "Contact Us",
    "Jobs",
    "Terms",
    "Press",
    "Privacy",
    "Blog",
  ]);

  const [socials] = useState(["facebook", "twitter", "instagram"]);

  return (
    <section className="bg-[#0c1524] pt-20 md:pt-16 pb-10 text-white">
      <div className="container mx-auto px-4">
        <a href="/">
          <img
            src="/src/assets/images/logo.svg"
            alt="logo-img"
            className="w-44 h-16 object-contain mx-auto md:mx-0"
          />
        </a>
        <div className="mt-8 flex flex-col md:flex-row justify-between gap-8">
          <div className="flex items-start gap-4 w-full md:w-1/3">
            <img
              src="/src/assets/images/icon-location.svg"
              alt="location-img"
              className="w-5 h-5 object-contain"
            />
            <p className="font-normal text-sm tracking-wide">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi,
              quod Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Recusandae sequi suscipit esse ipsam distinctio consequuntur.
            </p>
          </div>
          <div className="w-full md:w-1/3">
            {contact.map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-4 mb-4 last:mb-0"
              >
                <img
                  src={`/src/assets/images/${item.icon}`}
                  alt={`${item.icon}-img`}
                  className="w-5 h-5 object-contain"
                />
                <p className="font-normal text-sm tracking-wide">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
          <ul className="grid grid-cols-2 gap-4 w-full md:w-1/3">
            {links.map((link) => (
              <li key={link} className="my-2">
                <a
                  href={`/${link.toLowerCase().replace(/\s+/g, '')}`}
                  className="text-white opacity-90 hover:underline hover:text-primary hover:opacity-100 transition-opacity duration-200 text-base"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ul className="flex gap-4 mt-8 justify-center md:justify-start">
          {socials.map((social) => (
            <li key={social}>
              <a href="" className="group">
                <div className="w-10 h-10 flex items-center justify-center border border-white rounded-full bg-[#1c202c]">
                  {social === "facebook" ? (
                    <FaFacebookF className="group-hover:text-primary transition-all duration-200" />
                  ) : social === "twitter" ? (
                    <FaTwitter className="group-hover:text-primary transition-all duration-200" />
                  ) : (
                    <FaInstagram className="group-hover:text-primary transition-all duration-200" />
                  )}
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Footer;
