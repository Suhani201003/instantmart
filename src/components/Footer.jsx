import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h2>Swiggy</h2>
          <p>© 2026 Bundl Technologies Pvt. Ltd</p>
        </div>
        <div className="footer-columns">

          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li>Fruits & Vegetables</li>
              <li>Dairy & Eggs</li>
              <li>Snacks & Beverages</li>
              <li>Household Items</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>We deliver to</h4>
            <ul>
              <li>Bangalore</li>
              <li>Delhi</li>
              <li>Mumbai</li>
              <li>Pune</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li>About</li>
              <li>Careers</li>
              <li>Team</li>
              <li>Instamart</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li>Terms & Conditions</li>
              <li>Privacy Policy</li>
              <li>Cookie Policy</li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
