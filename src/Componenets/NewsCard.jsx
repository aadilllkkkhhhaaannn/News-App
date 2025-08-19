import React, { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

const NewsCard = ({ news }) => {
  // const [title , author , discription , url , urlToImage] = NewsCard

  const { theme } = useContext(ThemeContext);

  const customStyle = {
    height: "35vh",
    objectFit: "cover",
  };

  return (
    <div class={theme ? "card mb-3 p-3 bg-secondary text-dark" : "card mb-3 p-3"}>
      <div class="row g-0">
        <div class="col-md-4">
          <img
            style={customStyle}
            src="https://images.pexels.com/photos/3944454/pexels-photo-3944454.jpeg?cs=srgb&dl=pexels-cottonbro-3944454.jpg&fm=jpg"
            class="img-fluid rounded-start"
            alt="..."
          />
        </div>
        <div class="col-md-8">
          <div class="card-body">
            <h5 class="card-title">
              "Government Approves New Education Policy"
            </h5>
            <p class="card-text">
              Geopolitical Tensions: Geopolitical tensions persisted, with
              ongoing conflicts in regions like Ukraine, the Middle East, and
              parts of Africa. Diplomatic negotiations, sanctions, and
              international interventions aimed to address these conflicts.
            </p>
            <a> </a>
            <p class="card-text">
              <small class="text-body-secondary">Source : NDTV</small>
            </p>
            <p class="card-text">
              <small class="text-body-secondary">Date : 23-MAY-2024</small>
            </p>
            <button
              className={
                theme ? "btn btn-primary float-end" : "btn btn-dark float-end"
              }
            >
              Read more
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
