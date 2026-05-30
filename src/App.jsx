import React, { useEffect, useState } from "react";
import Cards from "./Cards/Cards";
import "./Cards/Cards.css";

const App = () => {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);

  const url = `https://picsum.photos/v2/list?page=${page}&limit=20`;

  const fetchData = async () => {
    try {
      const response = await fetch(url);
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.log(error);
    }
  };

  const pre = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  const next = () => {
    setPage(page + 1);
  };

  useEffect(() => {
    fetchData();
  }, [page]);

  return (
    <div className="main">
      <div className="tit">
        <h1>Image Gallery - Page {page}</h1>
      </div>

      <div className="cards-wrapper">
        {data.map(({ id, download_url }) => (
          <Cards key={id} id={id} img={download_url} />
        ))}
      </div>

      <div className="btn">
        <button onClick={pre}>Previous</button>
        <button onClick={next}>Next</button>
      </div>
    </div>
  );
};

export default App;