import './Footer.css'

const Footer = () => {
  return (
    <div style={{paddingTop: '40px'}}>
      <p>© {new Date().getFullYear()} Cascadia Software Solutions, Inc. All rights reserved.</p>
      <p>Legal | Terms of Use | Privacy Policy</p>
    </div>
  );
};

export default Footer;
