import React from "react";

const GlassesList = ({ data, onSelect }) => {
  return (
    <div className="bg-white w-100 p-5 mt-2">
      <div className="row">
        {data.map((glasses) => (
          <div className="col-2" key={glasses.id}>
            <img
              src={glasses.url}
              alt={glasses.name}
              className="w-100 cursor-pointer"
              onClick={() => onSelect(glasses)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GlassesList;
