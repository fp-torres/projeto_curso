import Image from "next/image";
import styles from "./page.module.css";

const Home: React.FC = () => {
  return (
    <div className={styles.page}>
   <h1>BEM VINDOS</h1>
   
      <button className="button is-primary">Botão Estilizado</button>
    </div>
  );
}

export default Home;