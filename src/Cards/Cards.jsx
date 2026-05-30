import React from "react";

const Cards = ({ id, img }) => {
  return (
    <div className="container">
      <div className="cards">
        <h5>Id: {id}</h5>
        <img src={img} alt="Loading..." />
      </div>
    </div>
  );
};

export default Cards;