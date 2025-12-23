import style from "./Netflix.module.css";
import styled from "styled-components";

export const SeriesCard = ({data}) => {

const { id, img_url, name, rating, description, cast, genre, watch_url } = data;

const Button = styled.button({
  padding: "1.2rem 2.4rem",
  broder: "none",
  fontSize: "1.6rem",
  backgroundColor: `${rating >= 8.5 ? "#7dcea0" : "#f7dc6f" }`,
  color: "var(--btn-color)",
  fontWeight: "bold",
  cursor: "pointer",      
});

//const btn_style = {};

const ratingClass = rating >= 8.5 ? style.super_hit : style.average;

  return(
    <li className={style.card}>
      <div>
        <img src={img_url} alt={name} height="40%" width="40%" />
      </div>
        <div className={style["card-content"]}>
          <h2>Name: {name} </h2>
          <h3>
            Rating: 
            <span className={`${style.rating} ${ratingClass}`}>{rating}</span> 
          </h3>
          <p>Summary: {description}</p>
          <p>Genre: {genre.join(", ")} </p>
          <p>Cast: {cast.join(", ")}</p>
          <a href={watch_url} target="_blank">
            <Button>Watch Now</Button>
          </a>
        </div>            
    </li>
  );
};