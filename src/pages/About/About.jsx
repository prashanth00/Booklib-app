import React from 'react';
import "./About.css";
import aboutImg from "../../images/about-img.jpg";

const About = () => {
  return (
    <section className='about'>
      <div className='container'>
        <div className='section-title'>
          <h2>About</h2>
        </div>

        <div className='about-content grid'>
          <div className='about-img'>
            <img src = {aboutImg} alt = "" />
          </div>
          <div className='about-text'>
            <h2 className='about-title fs-26 ls-1'>About BookHub</h2>
            <p className='fs-17'>Welcome to our online library, a place where knowledge, imagination, and learning come together. Our mission is to make reading accessible to everyone by providing a diverse collection of books across various genres, including fiction, non-fiction, science, technology, history, self-development, and more.</p>
            <p className='fs-17'>Whether you're a student seeking educational resources, a professional looking to expand your skills, or a passionate reader searching for your next great story, our platform offers an easy and enjoyable way to discover books that match your interests.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
