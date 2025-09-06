import CityItem from "./CityItem";
import styles from "./CityList.module.css";
import Spinner from "./Spinner";
/* eslint-disable react/prop-types */
function CityList({ cities, isLoading }) {
  if (isLoading) return <Spinner></Spinner>;
  console.log(cities);
  return (
    <ul className={styles.cityList}>
      {cities.map((city) => (
        <CityItem key={city.id} city={city}></CityItem>
      ))}
    </ul>
  );
}

export default CityList;
