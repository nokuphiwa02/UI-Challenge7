import couch from "../../assets/table.png";
// import style from "./BottomSection.module.css";

export const BottomSection = () => {
  return (
    <div className="bottom">
      <div className="imageContainer">

        <img
          src={couch}
          alt="couch"
          className="image"
        />
      </div>
    </div>
  );
};
