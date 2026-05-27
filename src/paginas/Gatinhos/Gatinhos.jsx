import styles from './Gatinhos.module.css'

const Gatinhos = () =>{
    return (<div>
        <h1 className={styles.titulo}>Conheça nossos gatinhos</h1>
      

      <div className={styles.gatos}>

        
        <div className={styles.cardGatos}>
         <img src="/src/assets/Egito.jpg" alt="Egito" className={styles.imgGato}></img>
<p className={styles.gatoDescricao}>Diretamente das dinastias antigas para o nosso lounge, o Egito é a nossa divindade residente. Esse Sphynx maravilhoso não esconde suas origens reais e adora ostentar seus figurinos (ele sabe que é a estrela do lugar!). Sem pelos, mas cheio de calor humano, ele é extremamente carinhoso e vai amar se aconchegar no seu colo para se esquentar enquanto você toma o seu cappuccino.</p>
</div> 

 <div className={styles.cardGatos}>
     <img src="/src/assets/gordo.jpg" alt="Gordo" className={styles.imgGato}></img>
     <p className={styles.gatoDescricao}>
        O Gordo é um verdadeiro buraco negro de carisma: nada escapa ao seu magnetismo (e ele tem seu próprio campo gravitacional!). Esse gatão preto é a definição viva de "gostosura". Ele passa a maior parte do dia testando a resistência do chão do café e garantindo que os tapetes sejam bem utilizados. Se você procura um companheiro calmo, fofinho e mestre na arte do cochilo, achou o seu par ideal.
     </p>
</div>

<div className={styles.cardGatos}>
      <img src="/src/assets/siames.jpg" alt="Siames" className={styles.imgGato}></img>
     <p className={styles.gatoDescricao}>Com um olhar hipnotizante e uma máscara facial perfeita, o nosso Siamês é o mestre de relações públicas do café. Ele sabe exatamente como usar esses olhos gigantes e expressivos para conseguir um carinho extra ou um sachê. Super sociável, curioso e elegante, ele adora dar as boas-vindas aos clientes e garantir que todo mundo se sinta em casa.</p>
     </div>

<div className={styles.cardGatos}>
      <img src="/src/assets/bigode.jpg" alt="Bigode" className={styles.imgGato}></img>
    
      <p className={styles.gatoDescricao}>O Bigode é o nosso mestre da expressão facial. Com suas sobrancelhas perfeitamente desenhadas pela natureza e um "cabelinho" impecável, ele parece um filósofo incompreendido ou um detetive de filme antigo. Apesar da cara de poucos amigos e do olhar profundo, ele adora uma boa companhia e é o crítico oficial da qualidade dos nossos sofás. Vem tentar arrancar um sorriso dele!</p>
      </div>
    </div> 
    </div>
    
        

    )
}

export default Gatinhos