// import { useReducer } from "react";

// import { createContext } from "react";

// import WeatherReducer from "../WeatherReducer";

// const WeatherContext = createContext()

// export const WeatherProvider = ({Children}) => {

//     const initialState = {

//         WeatherData : null
//     }

//     const [state , dispatch] = useReducer(WeatherReducer , initialState)

// return(

//     <WeatherContext.Provider value={{dispatch , ...state}}>

//     {Children}

//     </WeatherContext.Provider>

// )
// }

// export default WeatherContext