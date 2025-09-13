import { useNavigate } from 'react-router-dom';
import heroImage from '../assets/images/book.jpg'
import './Hero.css'
const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="heroSection">
      <div className="contentWrapper">
        <div className="heroImage">
          <img src={heroImage} alt="journal" width={500} height={500} />
        </div>

        <div className="heroText">
          <h1>Your Week, Wrapped in Words</h1>
          <p>
            Every Sunday, get a gentle email that reflects your week — thoughts,
            moods, and memories, just for you.
          </p>
          <button onClick={() => navigate('/book')}>Start Writing</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

