import CountryItem from "./CountryItem";
import styles from "./CountryList.module.css";
import Spinner from "./Spinner";
/* eslint-disable react/prop-types */
function CountryList({ cities, isLoading }) {
  if (isLoading) return <Spinner></Spinner>;
  console.log(cities);

  const countries = cities.reduce(
    (arr, city) => {
      if (!arr.map((el) => el.country).includes(city.country))
        return [
          ...arr,
          { country: city.country, emoji: city.emoji, id: city.id },
        ];
      else return arr;
    },

    []
  );

  return (
    <ul className={styles.countryList}>
      {countries.map((country) => (
        <CountryItem key={country.id} country={country}></CountryItem>
      ))}
    </ul>
  );
}

export default CountryList;
