import React from "react";

import amazon from "../assets/Company logo(4).png";
import dribbble from "../assets/Company logo.png";
import hubspot from "../assets/Company logo(1).png";
import notion from "../assets/Company logo(2).png";
import netflix from "../assets/Company logo(3).png";
import zoom from "../assets/Vector(1).png";

function BrandLogos() {

  const logos = [
    { name: "Amazon", image: amazon },
    { name: "Dribbble", image: dribbble },
    { name: "HubSpot", image: hubspot },
    { name: "Notion", image: notion },
    { name: "Netflix", image: netflix },
    { name: "Zoom", image: zoom },
  ];

  return (
    <section className="w-full mt-12 lg:mt-10">

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center justify-items-center gap-x-5 gap-y-8">

        {logos.map((logo) => (
          <div
            key={logo.name}
            className="w-full h-[65px] flex items-center justify-center"
          >
            <img
              src={logo.image}
              alt={logo.name}
              className="w-full max-w-[190px] max-h-[58px] h-auto object-contain transition-transform duration-300 hover:scale-105"
            />
          </div>
        ))}

      </div>

    </section>
  );
}

export default BrandLogos;