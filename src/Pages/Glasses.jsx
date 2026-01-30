import React, { useState } from "react";
import ModelPreview from "../Components/ModelPreview";
import GlassesList from "../Components/GlassesList";

const dataGlasses = [
  {
    id: 1,
    price: 30,
    name: "GUCCI G8850U",
    url: "./glassesImage/v1.png",
    desc: "Light pink square lenses define these sunglasses, ending with a mother of pearl effect tip.",
  },
  {
    id: 2,
    price: 50,
    name: "GUCCI G8759H",
    url: "./glassesImage/v2.png",
    desc: "Light pink square lenses define these sunglasses, ending with a mother of pearl effect tip.",
  },
  {
    id: 3,
    price: 30,
    name: "DIOR D6700HQ",
    url: "./glassesImage/v3.png",
    desc: "Light pink square lenses define these sunglasses, ending with a mother of pearl effect tip.",
  },
  {
    id: 4,
    price: 70,
    name: "DIOR D6005U",
    url: "./glassesImage/v4.png",
    desc: "Light pink square lenses define these sunglasses, ending with a mother of pearl effect tip.",
  },
  {
    id: 5,
    price: 40,
    name: "PRADA P8750",
    url: "./glassesImage/v5.png",
    desc: "Light pink square lenses define these sunglasses, ending with a mother of pearl effect tip.",
  },
  {
    id: 6,
    price: 60,
    name: "PRADA P9700",
    url: "./glassesImage/v6.png",
    desc: "Light pink square lenses define these sunglasses, ending with a mother of pearl effect tip.",
  },
  {
    id: 7,
    price: 80,
    name: "FENDI F8750",
    url: "./glassesImage/v7.png",
    desc: "Light pink square lenses define these sunglasses, ending with a mother of pearl effect tip.",
  },
  {
    id: 8,
    price: 100,
    name: "FENDI F8500",
    url: "./glassesImage/v8.png",
    desc: "Light pink square lenses define these sunglasses, ending with a mother of pearl effect tip.",
  },
  {
    id: 9,
    price: 60,
    name: "FENDI F4300",
    url: "./glassesImage/v9.png",
    desc: "Light pink square lenses define these sunglasses, ending with a mother of pearl effect tip.",
  },
];

const Glasses = () => {
  const [selectedGlasses, setSelectedGlasses] = useState(dataGlasses[0]);

  const handleChangeGlasses = (glasses) => {
    setSelectedGlasses(glasses);
  };

  return (
    <div>
      <h1 className="display-1 text-center text-light bg-dark bg-opacity-75 p-5">
        TRY GLASSES APP ONLINE
      </h1>

      <div className="container mt-5">
        <div className="d-flex justify-content-between">
          <ModelPreview glasses={selectedGlasses} />

          <div className="img bg-white p-3">
            <img
              src="./glassesImage/model.jpg"
              alt="model2"
              className="w-100"
            />
          </div>
        </div>

        <GlassesList data={dataGlasses} onSelect={setSelectedGlasses} />
      </div>
    </div>
  );
};

export default Glasses;
