import React, { useContext } from 'react'
import ThemeContext from '../context/ThemeContext'
// import WeatherContext from '../context/WeatherContext'

const WeatherCard = () => {

    const {theme} = useContext(ThemeContext)
    // const {WeatherData} = useContext (WeatherContext)

    // if(!WeatherData){
    //     return(

    //         <div className="spinner-border text-primary" role="status">
    //         <span className="visually-hidden">Loading...</span>
    //         </div>

    //     )
    // }




  return (
    <div className={theme ? "card p-3 bg-secondary text-dark" : "card p-3"}>
      <p className="my-3">Today's Weather</p>
      <span className="d-flex align-items-center justify-content-between">
        <span>
          <h2>Indore</h2>
          <h2>43 °C</h2>
        </span>

        <span
          className="
    text-center"
        >
          <img style={{height : "100px"}}
            src={
              theme
                ? "https://cdn.weatherapi.com/weather/64x64/day/113.png"
                : "https://static.vecteezy.com/system/resources/thumbnails/008/854/797/small_2x/sunny-and-rainy-cloudy-day-weather-forecast-icon-meteorological-sign-3d-render-png.png"
            }
            alt=""
          />
          <p>sunny 🥵 </p>
        </span>
      </span>
    </div>
  );
}

export default WeatherCard