const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="flex flex-col justify-center">
        <p className="font-mono">Built with curiosity & caffeine.</p>
      </div>
      <div className="socials">
        <a
          className="icon"
          href="https://github.com/vipulkmr02"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub profile"
        >
          <img src="/images/linkedin.png" alt="" />
        </a>
      </div>
      <div className="flex flex-col justify-center">
        <p className="text-center md:text-end">
          © {new Date().getFullYear()} Vipul Kumar. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
