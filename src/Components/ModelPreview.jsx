import React from "react";

const ModelPreview = ({ glasses }) => {
  return (
    <div className="img bg-white position-relative p-3 model-preview">
      {/* Model */}
      <img src="./glassesImage/model.jpg" alt="model" className="w-100" />

      {/* Glasses overlay */}
      <img src={glasses.url} alt={glasses.name} className="glasses-overlay" />

      {/* Info */}
      <div className="glasses-info">
        <h3 className="mb-1 text-primary fw-bold">{glasses.name}</h3>
        <p className="mb-0 fs-5">{glasses.desc}</p>
      </div>
    </div>
  );
};

export default ModelPreview;
