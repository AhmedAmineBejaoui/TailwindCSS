import { useState } from "react";
import FeatureBox from "./FeatureBox";

export default function Features() {
  const [items] = useState([
    {
      icons: "icon-access-anywhere.svg",
      title: "Access your files, anywhere",
      desc: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere.",
    },
    {
      icons: "icon-collaboration.svg",
      title: "Real-time colloboration",
      desc: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere.",
    },
    {
      icons: "icon-any-file.svg",
      title: "store any Type of File",
      desc: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere.",
    },
    {
        icons: "icon-arrow.svg",
        title: "The next",
        desc: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere.",
      },
  ]);
  return (
    <section className="bp-[150px] ">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 gap[100px] w-[865px] mx-auto max-w-full">
          {items.map((item) => (
            <FeatureBox
              key={item.title}
              titlle={item.title}
              icon={item.icons}
              desc={item.desc}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
