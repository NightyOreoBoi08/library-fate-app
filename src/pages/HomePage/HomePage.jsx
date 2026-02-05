import { Link } from 'react-router-dom';
import pcLogo from '../../assets/PCLOGO.png';
import selectButton from '../../assets/SelectButton.png';
import readButton from '../../assets/ReadButton.png';
import './home-page.css';

function Home() {
  return (
    <div className="home-container">
      <img
        src={pcLogo}
        alt="PC Logo"
        className="home-logo"
      />

      <Link to="/study">
        <button className="button" aria-label="Go to Pet">
          <img src={readButton} alt="Go to Pet" />
        </button>
      </Link>

      <Link to="/select">
        <button className="button" aria-label="Go to Pet Selection">
          <img src={selectButton} alt="Go to Pet Selection" />
        </button>
      </Link>
    </div>
  );
}

export default Home;