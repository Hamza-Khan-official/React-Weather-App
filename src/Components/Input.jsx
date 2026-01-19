import { use, useEffect, useState } from 'react';
import styles from './Input.module.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';


const Input = () => {


    let [CityName, setCityName] = useState("")

    let [City, setCity] = useState("");

    let [res, setRes] = useState("")

    let search_city = () => {
        setCity(...City, CityName)
    }

    let API_KEY = "0bb3bba34478da4ab98bddd62c31d504";


    useEffect(() => {
        try {
            axios
                .get((`https://api.openweathermap.org/data/2.5/weather?q=${CityName}&appid=${API_KEY}&units=metric`))
                .then((response) => setRes(response))
        } catch (error) {
            console.log(error)
        }


        console.log("this is useeffect function.")
    }, [City])



    return (
        <div className={styles.weatherWrapper}>
            {/* Background */}
            <div className={styles.backgroundOverlay}></div>

            {/* Main Content */}
            <div className={styles.weatherCard}>
                {/* Header Section */}
                <div className={styles.header}>
                    <h2 className={styles.appTitle}>Simple Weather App</h2>
                </div>

                {/* Search Section */}
                <div className={styles.searchSection}>
                    <input
                        type="text"
                        className={styles.searchInput}
                        placeholder="Enter a City Name...."
                        onChange={(e) => setCityName(e.target.value)}
                    // value={CityName}
                    />
                    <button onClick={search_city} className={styles.btnSearch}>Search</button>
                    <button className={styles.btnClear}>clear</button>
                </div>

                {/* Weather Data Grid */}
                <div className={styles.weatherGrid}>
                    {/* First Row - Top 3 boxes */}
                    <div className={styles.weatherBox}>
                        <h6>Wind</h6>
                        <p>14 km/h</p>
                    </div>

                    <div className={styles.weatherBox}>
                        <h6>Humidity</h6>
                        <p>55%</p>
                    </div>

                    <div className={styles.weatherBox}>
                        <h6>Pressure</h6>
                        <p>0 %</p>
                    </div>

                    {/* Second Row - Big box and small boxes */}
                    <div className={`${styles.weatherBox} ${styles.bigBox}`}>
                        <div className={styles.temperature}>
                            {`${Math.round(res.main.temp_min)}`}
                        </div>
                        <h4 className={styles.cityName}>Karachi</h4>
                    </div>

                    <div className={styles.weatherBox}>
                        <h6>Feels Like</h6>
                        <p>19.92 °C</p>
                    </div>

                    <div className={styles.weatherBox}>
                        <h6>Clouds</h6>
                        <p>0 %</p>
                    </div>

                    <div className={styles.weatherBox}>
                        <h6>Visibility</h6>
                        <p>10 km</p>
                    </div>

                    <div className={styles.weatherBox}>
                        <h6>Condition</h6>
                        <p>clear sky</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Input;