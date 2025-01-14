import { useState } from "react";
import TestimonialsBox from "./TestimonialsBox";

function Testimonials() {
  const [testData] = useState([
    {
      id: 1,
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, incidunt quos id rerum beatae minus voluptatem ipsam placeat error. Soluta optio facilis voluptatibus quos ex consequuntur officiis in quam natus.",
      image: "profile-1.jpg",
      position: "Founder & CEO , Huddle",
      name: "Anisha Li",
    },
    {
        id: 2,
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, incidunt quos id rerum beatae minus voluptatem ipsam placeat error. Soluta optio facilis voluptatibus quos ex consequuntur officiis in quam natus.",
        image: "profile-2.jpg",
        position: "Founder & CEO , Huddle",
        name: "Zara Lim",
      },
      {
        id: 3,
        description:
          "Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit, incidunt quos id rerum beatae minus voluptatem ipsam placeat error. Soluta optio facilis voluptatibus quos ex consequuntur officiis in quam natus.",
        image: "profile-3.jpg",
        position: "Founder & CEO , Huddle",
        name: "Victor Crest",
      },
  ]);
  return (
    <section className="pb-[350px] ">
      <div className="container relative">
        <div className="absolute left-[20px] top-[-35px] ">
            <img src="/src/assets/images/bg-quotes.png" alt="quotes" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[40px] relative z-10">
            {testData.map((item) => (
                <TestimonialsBox key={item.id} item={item}  description={item.description} image={item.image} position={item.position} name={item.name}/>
            ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
