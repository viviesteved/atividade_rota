import styles from './Cafe.module.css';


const Cafe = () => {
  return (
    <div>
      <h1 className={styles.titulo}>Nossas deliciosas comidas</h1>

      <div className={styles.comidas}>
        <div className={styles.cardComida}>
          <img src="/src/assets/leite.jpg" alt="Leite" className={styles.imgComida} />
          <h3 className={styles.precoComida}>R$:19,00</h3>
           <p className={styles.descricaoComida}>leite com café gelado, simples mas que agrada qualquer um</p>
        </div> 

        <div className={styles.cardComida}>
          <img src="/src/assets/Pao.jpg" alt="Pao" className={styles.imgComida} />
          <h3 className={styles.precoComida}>R$:23,00</h3>
           <p className={styles.descricaoComida}>Um pao quentinho rechado de queijo</p>
        </div>

        <div className={styles.cardComida}>
          <img src="/src/assets/gatoCafe.jpg" alt="cafe" className={styles.imgComida} />
          <h3 className={styles.precoComida}>R$:24,00</h3>
           <p className={styles.descricaoComida}>um café com leite quentinho, com um belo gatinho desenhado de leite batido feito pelos nossos carinhosos atendentes</p>
        </div>

        <div className={styles.cardComida}>
          <img src="/src/assets/Hamburguer.jpg" alt="burguer" className={styles.imgComida} />
          <h3 className={styles.precoComida}>R$:35,00</h3>
           <p className={styles.descricaoComida}>Um hamburguer bem grelhado, com alface, tomate, um suculento bife de angus de 180g</p>
        </div>
      </div> 
    
    </div>
  );
};

export default Cafe;