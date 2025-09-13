import 'aos/dist/aos.css';
import AOS from 'aos';
import { useEffect } from 'react';
import './About.css';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <section id="about" className="about-section container py-4">
      {/* Top jumbotron-style section */}
      <div className="p-5 mb-4 bg-light rounded-3" data-aos="fade-up">
        <div className="container-fluid py-5 text-center">
          <h1 className="display-5 fw-bold text-primary">Echoes of the Week</h1>
          <p className="col-md-8 fs-5 mx-auto">
            A beautifully simple and secure journaling experience that helps you
            reflect, organize, and understand your emotions — delivered with a mood summary every Sunday.
          </p>
          <button className="btn btn-primary btn-lg mt-3" type="button">Start Journaling</button>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="row align-items-md-stretch">
        <div className="col-md-6 mb-4" data-aos="fade-right">
          <div className="h-100 p-5 text-white bg-dark rounded-3">
            <h2>Your Space, Your Words</h2>
            <p className='black'>
              Write freely and privately. Your journal is encrypted and accessible only to you.
              We value your voice, your emotions, and your privacy.
            </p>
            <button className="btn btn-outline-light" type="button">Learn More</button>
          </div>
        </div>
        <div className="col-md-6 mb-4" data-aos="fade-left">
          <div className="h-100 p-5 bg-body-tertiary border rounded-3">
            <h2>Weekly Reflections</h2>
            <p>
              Every Sunday, receive a personalized mood and activity summary in your inbox.
              It’s your week — reflected beautifully with AI-assisted sentiment insights.
            </p>
            <button className="btn btn-outline-secondary" type="button">How it Works</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
