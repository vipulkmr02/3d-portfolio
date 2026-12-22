const Footer = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="flex flex-col justify-center">
        <p className="font-mono">Built with curiosity & caffeine.</p>
      </div>
      <div className="socials">
        <a
          href="https://github.com/vipulkmr02"
          target="_blank"
          rel="noreferrer"
          className="text-white-50 hover:text-white underline underline-offset-4"
        >
          GitHub ↗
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
