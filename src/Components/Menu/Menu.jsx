import MenuLink from "../Menulink/Menulink"
import styles from "./Menu.module.css"


const Menu = () =>{

    return (
        <header>
            <nav className={styles.navegacao}>
                 <div className={styles.logo}>
                
                    <img src="/src/assets/Logo.png" alt="Logo" className={styles.imglogo}></img>
                    <h2>Vica Coffee</h2>
                </div>
                
                
                <div className={styles.botao}>
                    
                <MenuLink to='/Home'>
                     Home
                </MenuLink>
</div>
<div className={styles.botao}>
                <MenuLink to='/Gatinhos'>
                   Nossos Gatinhos
                </MenuLink>
</div>
<div className={styles.botao}>
                 <MenuLink to='/Cafe'>
                    Café
                </MenuLink>

                </div>
               
              

            </nav>
        </header>
    )
}

export default Menu;