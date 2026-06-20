export default function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Syed Collection</h4>
            <p>Premium fashion boutique bringing you the finest collection of contemporary and traditional wear. Experience luxury redefined.</p>
            <div className="contact-item">
              <span className="contact-label">Address:</span>
              <span>Road No 08, Military Road, Sukkur</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Email:</span>
              <span>info@syedcollection.pk</span>
            </div>
            <div className="contact-item">
              <span className="contact-label">Phone:</span>
              <span>0315 4901455</span>
            </div>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/women">Women</a></li>
              <li><a href="/men">Men</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Customer Care</h4>
            <ul>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Information</h4>
            <ul>
              <li><a href="#">Size Guide</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms &amp; Conditions</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="copyright">© {new Date().getFullYear()} Syed Collection. All Rights Reserved.</p>
          <div className="payment-methods">
            <span className="payment-item">COD</span>
            <span className="payment-item">BANK TRANSFER</span>
            <span className="payment-item">EASYPAISA</span>
            <span className="payment-item">JAZZCASH</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
