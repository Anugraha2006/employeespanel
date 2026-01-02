import styles from "./Employeecard.module.css";

function Employeecard(props) {
  return (
    <div className={styles.card}>
      <img src={props.avatar} alt="avatar" className={styles.avatar} />

      <h3>{props.name}</h3>
      <p>{props.email}</p>
      <p>{props.city}, {props.country}</p>
      <p>Status: {props.status}</p>
      <p>Skills: {props.skills.join(", ")}</p>
      <p>Hobby: {props.hobby}</p>

      <img src={props.profilePic} alt="profile" className={styles.image} />
      <img src={props.coverPic} alt="cover" className={styles.image} />
      <img src={props.favoriteFoodPic} alt="food" className={styles.image} />
    </div>
  );
}

export default Employeecard;
