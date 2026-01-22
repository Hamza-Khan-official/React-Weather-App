import { useState } from 'react';
import styles from './Input.module.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';


const Input = () => {

    let [CityName, setCityName] = useState("")

    let [City, setCity] = useState(null);

    let API_KEY = "0bb3bba34478da4ab98bddd62c31d504";

    function api_call() {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${CityName}&appid=${API_KEY}&units=metric`)
            .then((res) => res.json())
            .then((response) => {
                if (response.cod !== 200) {
                    alert("Please enter a correct city name");
                    setCity(null);
                } else {
                    setCity(response);
                }
            })
            .catch((error) => {
                console.log(error);
                alert("Network error, try again");
            });
    }


    let clear = () => {
        setCityName("")
        setCity("")
    }

    // console.log(City);


    return (
        <>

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
                            value={CityName}
                        />
                        <button onClick={api_call} className={styles.btnSearch}
                            disabled={CityName === ""}>
                            <a className={styles.anker}> {CityName === "" ? "empty" : "Search"} </a>
                        </button>
                        <button onClick={clear} className={styles.btnClear}>
                            <div class={styles.blob1}></div>
                            <div class={styles.blob2}></div>
                            <div class={styles.inner}>Clear</div>
                        </button>
                    </div>

                    {


                        City && City.cod === 200 ?
                            <>
                                {/* Weather Data Grid */}
                                <div className={styles.weatherGrid}>
                                    {/* First Row - Top 3 boxes */}
                                    <div className={styles.weatherBox}>
                                        <h6>Wind</h6>
                                        <p>{Math.ceil(City.wind.speed * 3.6)} km/h</p>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Humidity</h6>
                                        <p>{City.main.humidity}%</p>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Pressure</h6>
                                        <p>{City.clouds.all} %</p>
                                    </div>

                                    {/* Second Row - Big box and small boxes */}
                                    <div className={`${styles.weatherBox} ${styles.bigBox}`}>
                                        <div className={styles.temperature}>
                                            {`${Math.round(City.main.temp_min)}`}
                                            <sup>o</sup>C
                                        </div>
                                        <h4 className={styles.cityName}>
                                            {CityName}
                                        </h4>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Feels Like</h6>
                                        <p>{City.main.feels_like} °C</p>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Clouds</h6>
                                        <p>{City.clouds.all} %</p>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Visibility</h6>
                                        <p>{City.visibility / 1000} km</p>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Condition</h6>
                                        <p>{City.weather[0].description}</p>
                                    </div>
                                </div>
                            </> :
                            <>
                                {/* Weather Data Grid */}
                                <div className={styles.weatherGrid}>
                                    {/* First Row - Top 3 boxes */}
                                    <div className={styles.weatherBox}>
                                        <h6>Wind</h6>
                                        <p></p>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Humidity</h6>
                                        <p></p>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Pressure</h6>
                                        <p></p>
                                    </div>

                                    {/* Second Row - Big box and small boxes */}
                                    <div className={`${styles.weatherBox} ${styles.bigBox}`}>
                                        <div className={styles.temperature}>
                                            {/* {`${Math.round(res.main.temp_min)}`} */}
                                        </div>
                                        <h4 className={styles.cityName}> Temperature</h4>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Feels Like</h6>
                                        <p></p>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Clouds</h6>
                                        <p></p>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Visibility</h6>
                                        <p></p>
                                    </div>

                                    <div className={styles.weatherBox}>
                                        <h6>Condition</h6>
                                        <p></p>
                                    </div>
                                </div>
                            </>

                    }
                </div>
            </div>
        </>
    );
}

export default Input;