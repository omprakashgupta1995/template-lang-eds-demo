import React from 'react';

const SiteHero = ({ data }) => {
  return (
    <>
      <div className="hero-image">
        <img src={data.image} alt="sushi" data-aos="fade-up" />
        <h2 data-aos="fade-up my-new">
          日 <br />
          本 <br />
          食
        </h2>
        <div className="hero-image__overlay"></div>
      </div>

      <div className="hero-content">
        <div className="hero-content-info" data-aos="fade-left">
          <h1>{data.headline}</h1>
          <p>{data.description} </p>
          <p>My Desp</p>

          <div className="hero-content__buttons">
            <button className="hero-content__order-button">
              {data.ctaOrderNow}
            </button>
            <button className="hero-content__play-button">
              {data.ctaHowToOrder}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SiteHero;
