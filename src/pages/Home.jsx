import React, { useContext } from 'react'
import Slider from '../Componenets/Slider'
import WeatherCard from '../Componenets/WeatherCard'
import NewsCard from '../Componenets/NewsCard'
import CryptoSlider from '../Componenets/CryptoSlider'
import ThemeContext from '../context/ThemeContext'
import NewsContext from '../context/News/NewsContext'
// import { useState ,news , index } from 'react'


const Home = () => {

  const {allnews} = useContext(NewsContext)

  const {theme} = useContext(ThemeContext)

  // const [allnews, setAllNews] = useState([]);

  return (
    <div
      className={
        theme ? "container-fluid p-5 bg-dark" : "container-fluid p-5 bg-light"
      }
    >
      <Slider />
      <CryptoSlider />
      <h1 className={theme ? "h3 text-light text-center" : " text-center"}>Latest News</h1>

      <div className="row my-3 g-2">
        <div className="col-md-4 col-sm-12">
          <WeatherCard />
        </div>

        <div className="col-md-8 col-sm-12">
          <NewsCard />
          <NewsCard />
          <NewsCard />
          <NewsCard />

          {/* {
        allnews?.map ((news , index) =>  <NewsCard  key={index} news={news}/>
        )
      } */}
        </div>
      </div>
    </div>
  );
}

export default Home
