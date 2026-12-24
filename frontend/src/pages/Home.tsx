import { Link } from "react-router-dom";

import { useState, useEffect } from "react";
import { getAllRestaurants } from "../services/restaurantService";
import type { Restaurant } from "../types/Restaurant";

import RestaurantCard from "../components/RestaurantCard";
import heroBg from "../assets/restaurants/smash-club.jpg";
import "../styles/Home.css";

export default function Home() {

  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);

  useEffect(() => {

    const loadRestaurants = async () => {
      try {
        const data = await getAllRestaurants();
        setRestaurants(data);
      } catch (error) {
        console.error("Error loading restaurants:", error);
      }
    };

    loadRestaurants();

  }, []);

  // Get top-rated restaurants
  const topRated = [...restaurants]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);

  // Get fastest delivery restaurants
  const nearestRestaurants = [...restaurants]
      .sort((a, b) => a.deliveryMin - b.deliveryMin)
      .slice(0, 3);


  const steps = [
    { number: "01", title: "Find your flavor.", description: "Explore local restaurants and discover a dish worth craving." },
    { number: "02", title: "Make it yours.", description: "Choose your favorites and build your order." },
    { number: "03", title: "Enjoy every bite.", description: "Get comfortable and enjoy your next meal." },
  ];

  return (
      <div className="home-page">
        <main>
          <section className="hero">
            <div className="hero-container">
              <div className="hero-content">
                <span className="hero-eyebrow">Brooklyn’s late-night delivery</span>
                <h1 className="hero-title">
                  <span className="title-white">Big cravings.</span>
                  <span className="title-pink">Late nights.</span>
                </h1>
                <p className="hero-subtitle">The best of Brooklyn, delivered hot. From smash burgers to midnight ramen, order what you’re craving.</p>
                <Link to="/restaurants" className="hero-cta">Explore restaurants <span aria-hidden="true">→</span></Link>
                <p className="hero-note">Local favorites. Your next bite is closer than you think.</p>
              </div>
              <figure className="hero-image">
                <img src={heroBg} alt="Featured food from Smash Club" fetchPriority="high" />
                <figcaption className="hero-image-caption"><span>01 / FEATURED BITE</span><span>SMASH CLUB</span></figcaption>
              </figure>
            </div>
          </section>

          <section className="showcase-section" aria-labelledby="top-rated-heading">
            <div className="showcase-container">
              <div className="showcase-header">
                <div><span className="showcase-eyebrow">01 / THE LOCAL EDIT</span><h2 id="top-rated-heading">Brooklyn favorites</h2><p className="showcase-subtitle">Discover our highest-rated restaurants.</p></div>
                <Link to="/restaurants?sort=rating" className="view-all-btn">View all <span aria-hidden="true">→</span></Link>
              </div>
              <div className="restaurant-showcase-grid">
                {topRated.map((restaurant) => (
                    <Link
                        key={restaurant.id}
                        to={`/restaurants/${restaurant.id}`}
                        style={{
                          color: "inherit",
                          textDecoration: "none"
                        }}
                    >
                      <RestaurantCard restaurant={restaurant} />
                    </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="showcase-section" aria-labelledby="fastest-delivery-heading">
            <div className="showcase-container">
              <div className="showcase-header">
                <div><span className="showcase-eyebrow">02 / QUICK BITES</span><h2 id="fastest-delivery-heading">Good food. Less waiting.</h2><p className="showcase-subtitle">Explore restaurants with the shortest estimated delivery times.</p></div>
                <Link to="/restaurants?sort=time" className="view-all-btn">View all <span aria-hidden="true">→</span></Link>
              </div>
              <div className="restaurant-showcase-grid">
                {nearestRestaurants.map((restaurant) => (
                    <Link
                        key={restaurant.id}
                        to={`/restaurants/${restaurant.id}`}
                        style={{
                          color: "inherit",
                          textDecoration: "none"
                        }}
                    >
                      <RestaurantCard restaurant={restaurant} />
                    </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="how-section">
            <div className="showcase-container">
              <span className="showcase-eyebrow">03 / THE NIGHTBITE EXPERIENCE</span>
              <h2>Three steps to your next bite.</h2>
              <div className="how-grid">
                {steps.map((step) => <article className="how-step" key={step.number}><span className="step-number">{step.number}</span><h3>{step.title}</h3><p>{step.description}</p></article>)}
              </div>
            </div>
          </section>

          <section className="final-cta">
            <div className="final-cta-container">
              <div><span className="showcase-eyebrow">04 / STILL HUNGRY?</span><h2>Make tonight<br /> <span>taste better.</span></h2><p>Whatever you’re craving, there’s a local favorite waiting for you.</p></div>
              <Link to="/restaurants" className="final-cta-button">Find your next meal <span aria-hidden="true">→</span></Link>
            </div>
          </section>
        </main>
      </div>
  );
}
