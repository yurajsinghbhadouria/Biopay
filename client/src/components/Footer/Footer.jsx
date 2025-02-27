import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">Biopay</div>
        <ul className="footer-links">
          <li><a href="/privacy">Privacy</a></li>
          <li><a href="/terms">Terms and Conditions</a></li>
          <li><a href="/contact">Contact Us</a></li>
        </ul>
        <div className="footer-social">
          <a href="#twitter"><i className="fab fa-twitter"></i></a>
          <a href="#linkedin"><i className="fab fa-linkedin"></i></a>
          <a href="#facebook"><i className="fab fa-facebook"></i></a>
        </div>
      </div>
      <p className="footer-copyright">&copy; 2023 Biopay. All rights reserved.</p>
    </footer>
  );
};

export default Footer;