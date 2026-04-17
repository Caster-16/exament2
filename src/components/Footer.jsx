import { Link } from "react-router-dom";
import "../styles/footer.css";



function Footer() {
  return (
    <footer className="footer">
        <p>Síguenos en nuestras redes</p>
        <div className="social">
            <img src="/images/instagram.png" alt="instagram" />
            <img src="/images/facebook.png" alt="facebook" />
            <img src="/images/twitter.png" alt="twitter" />
        </div>
    </footer>
  );

}



export default Footer;