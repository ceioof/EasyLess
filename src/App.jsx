import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

// Custom Hook for GSAP animations
function useParallaxAnimation() {
  useEffect(() => {
    // Hero Parallax
    gsap.to('.hero-bg', {
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
      y: 100,
      scale: 1.1,
    })

    // Floating elements
    gsap.utils.toArray('.float-element').forEach((el, i) => {
      gsap.to(el, {
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: -50 * (i + 1),
        opacity: 0.3,
      })
    })

    // Section headers fade in
    gsap.utils.toArray('.section-header').forEach((header) => {
      gsap.fromTo(
        header,
        { opacity: 0, y: 50 },
        {
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          opacity: 1,
          y: 0,
          duration: 0.8,
        }
      )
    })

    // Service cards stagger
    gsap.fromTo(
      '.service-card',
      { opacity: 0, y: 100 },
      {
        scrollTrigger: {
          trigger: '.services-section',
          start: 'top 70%',
        },
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.2,
      }
    )

    // Steps animation
    gsap.utils.toArray('.step-card').forEach((step, i) => {
      gsap.fromTo(
        step,
        { opacity: 0, x: i % 2 === 0 ? -100 : 100 },
        {
          scrollTrigger: {
            trigger: step,
            start: 'top 80%',
          },
          opacity: 1,
          x: 0,
          duration: 0.8,
          delay: i * 0.1,
        }
      )
    })

    // Stats counter animation
    const stats = document.querySelectorAll('.stat-number')
    stats.forEach((stat) => {
      const target = parseInt(stat.getAttribute('data-target'))
      gsap.to(stat, {
        scrollTrigger: {
          trigger: '.stats-section',
          start: 'top 75%',
        },
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        ease: 'power2.out',
      })
    })

    // Testimonial cards
    gsap.fromTo(
      '.testimonial-card',
      { opacity: 0, scale: 0.9 },
      {
        scrollTrigger: {
          trigger: '.testimonials-section',
          start: 'top 70%',
        },
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.2,
      }
    )

    // CTA Section parallax
    gsap.to('.cta-bg-shape', {
      scrollTrigger: {
        trigger: '.cta-section',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
      y: -150,
      rotation: 45,
    })

    // Partner logos animation
    gsap.fromTo(
      '.partner-logo',
      { opacity: 0, y: 30 },
      {
        scrollTrigger: {
          trigger: '.partners-section',
          start: 'top 80%',
        },
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
      }
    )
  }, [])
}

// Header Component
function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <a href="#" className="logo">
          <span className="logo-icon">✈️</span>
          <span className="logo-text">Carry<span className="highlight">Less</span></span>
        </a>

        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <a href="#services">Services</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#reviews">Reviews</a>
          <a href="#faq">FAQ</a>
          <a href="#contact" className="nav-cta">Book Now</a>
        </nav>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

// Hero Section
function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-bg">
        <div className="hero-gradient"></div>
        <div className="hero-pattern"></div>
      </div>
      <div className="float-element circle-1"></div>
      <div className="float-element circle-2"></div>
      <div className="float-element circle-3"></div>

      <div className="container hero-content">
        <div className="hero-badge animate-fade-in">
          <span>🌍</span> Available in 50+ airports worldwide
        </div>

        <h1 className="hero-title animate-slide-up">
          Travel Light.
          <span className="text-gradient"> We'll Handle Your Bags.</span>
        </h1>

        <p className="hero-subtitle animate-slide-up delay-1">
          Stress-free airport baggage service. We pick up your luggage from your door
          and deliver it to the airport (and vice versa).
        </p>

        <div className="hero-cta animate-slide-up delay-2">
          <a href="#booking" className="btn btn-primary btn-large">
            Book Your Ride
            <span className="btn-arrow">→</span>
          </a>
          <a href="#how-it-works" className="btn btn-secondary btn-large">
            <span className="play-icon">▶</span>
            How It Works
          </a>
        </div>

        <div className="hero-stats animate-fade-in delay-3">
          <div className="hero-stat">
            <span className="stat-number" data-target="500000">0</span>+
            <span className="stat-label">Happy Travelers</span>
          </div>
          <div className="hero-stat">
            <span className="stat-number" data-target="50">0</span>+
            <span className="stat-label">Airports Covered</span>
          </div>
          <div className="hero-stat">
            <span className="stat-number" data-target="99">0</span>%
            <span className="stat-label">On-Time Delivery</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  )
}

// Booking Section
function Booking() {
  const [tripType, setTripType] = useState('return')
  const [formData, setFormData] = useState({
    flying_from: '',
    flying_to: '',
    departure_date: '',
    return_date: '',
    passengers: '1',
    bags: '1',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="booking" className="booking-section">
      <div className="container">
        <div className="booking-card">
          <div className="booking-tabs">
            <button
              className={`tab ${tripType === 'return' ? 'active' : ''}`}
              onClick={() => setTripType('return')}
            >
              Return Trip
            </button>
            <button
              className={`tab ${tripType === 'oneway' ? 'active' : ''}`}
              onClick={() => setTripType('oneway')}
            >
              One Way
            </button>
          </div>

          <form className="booking-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="flying_from">
                  <span className="icon">🛫</span>
                  Flying From
                </label>
                <input
                  type="text"
                  id="flying_from"
                  name="flying_from"
                  placeholder="City or Airport"
                  value={formData.flying_from}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="flying_to">
                  <span className="icon">🛬</span>
                  Flying To
                </label>
                <input
                  type="text"
                  id="flying_to"
                  name="flying_to"
                  placeholder="City or Airport"
                  value={formData.flying_to}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="departure_date">Departure Date</label>
                <input
                  type="date"
                  id="departure_date"
                  name="departure_date"
                  value={formData.departure_date}
                  onChange={handleChange}
                />
              </div>

              {tripType === 'return' && (
                <div className="form-group">
                  <label htmlFor="return_date">Return Date</label>
                  <input
                    type="date"
                    id="return_date"
                    name="return_date"
                    value={formData.return_date}
                    onChange={handleChange}
                  />
                </div>
              )}

              <div className="form-group">
                <label htmlFor="passengers">Passengers</label>
                <select
                  id="passengers"
                  name="passengers"
                  value={formData.passengers}
                  onChange={handleChange}
                >
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Passenger' : 'Passengers'}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="bags">Bags</label>
                <select
                  id="bags"
                  name="bags"
                  value={formData.bags}
                  onChange={handleChange}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Bag' : 'Bags'}</option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block">
              Get Quote - From $29
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

// Services Section
function Services() {
  const services = [
    {
      icon: '🏠',
      title: 'Home Pick-up',
      description: 'We collect your luggage from your doorstep and deliver it directly to the airport.',
      features: ['Free collection kit', 'Real-time tracking', 'Insured up to $2000'],
    },
    {
      icon: '✈️',
      title: 'Airport Drop-off',
      description: 'Skip the check-in lines. Drop your bags with us and go straight to security.',
      features: ['Priority lane access', 'Digital boarding pass', 'Lounge access available'],
    },
    {
      icon: '🚗',
      title: 'Curbside Delivery',
      description: 'Your luggage waits for you at arrivals. Collect and continue your journey.',
      features: ['Meet & greet service', 'Fast collection', 'Flight monitoring'],
    },
    {
      icon: '👑',
      title: 'Premium Service',
      description: 'White-glove treatment with dedicated concierge and expedited handling.',
      features: ['Personal concierge', 'Expedited handling', 'Premium insurance'],
    },
  ]

  return (
    <section id="services" className="services-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Our Services</span>
          <h2 className="section-title">
            Choose Your <span className="text-gradient">Travel Style</span>
          </h2>
          <p className="section-subtitle">
            From basic pickup to premium white-glove service, we have options for every traveler.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, i) => (
                  <li key={i}>
                    <span className="check">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <a href="#booking" className="service-link">
                Book Now <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// How It Works Section
function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Book Online',
      description: 'Enter your flight details and choose your service level. Takes less than 2 minutes.',
      illustration: '📱',
    },
    {
      number: '02',
      title: 'We Collect',
      description: 'Our courier picks up your bags from your location at your scheduled time.',
      illustration: '🚐',
    },
    {
      number: '03',
      title: 'Track & Relax',
      description: 'Follow your luggage in real-time with our tracking system.',
      illustration: '📍',
    },
    {
      number: '04',
      title: 'Fly Stress-Free',
      description: 'Arrive at the airport bag-free or collect your bags at destination.',
      illustration: '✈️',
    },
  ]

  return (
    <section id="how-it-works" className="how-it-works-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">How It Works</span>
          <h2 className="section-title">
            Simple <span className="text-gradient">4-Step Process</span>
          </h2>
          <p className="section-subtitle">
            Getting your luggage from A to B has never been easier.
          </p>
        </div>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <div className="step-illustration">{step.illustration}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="steps-connector">
          <div className="connector-line"></div>
          <div className="connector-dots"></div>
        </div>
      </div>
    </section>
  )
}

// Stats Section
function Stats() {
  return (
    <section className="stats-section section">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-icon">🎯</div>
            <div className="stat-value">
              <span className="stat-number" data-target="500000">0</span>+
            </div>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat-item">
            <div className="stat-icon">🌍</div>
            <div className="stat-value">
              <span className="stat-number" data-target="50">0</span>+
            </div>
            <span className="stat-label">Airports Covered</span>
          </div>
          <div className="stat-item">
            <div className="stat-icon">⭐</div>
            <div className="stat-value">
              <span className="stat-number" data-target="4">0</span>.<span className="stat-number" data-target="9">0</span>
            </div>
            <span className="stat-label">Average Rating</span>
          </div>
          <div className="stat-item">
            <div className="stat-icon">📦</div>
            <div className="stat-value">
              <span className="stat-number" data-target="1200000">0</span>+
            </div>
            <span className="stat-label">Bags Delivered</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Business Traveler',
      avatar: '👩‍💼',
      content: 'CarryLess has transformed how I travel for work. No more lugging heavy suitcases through airports. Absolute game-changer!',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Family Vacationer',
      avatar: '👨‍👩‍👧‍👦',
      content: 'Traveling with kids is chaotic enough. Having someone else handle our bags made our vacation so much more enjoyable.',
      rating: 5,
    },
    {
      name: 'Emma Thompson',
      role: 'Solo Adventurer',
      avatar: '👩‍🦰',
      content: 'As a female solo traveler, safety is my priority. The real-time tracking and insured delivery gave me complete peace of mind.',
      rating: 5,
    },
  ]

  return (
    <section id="reviews" className="testimonials-section section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-title">
            Loved by <span className="text-gradient">Travelers Worldwide</span>
          </h2>
          <p className="section-subtitle">
            See what our customers have to say about their CarryLess experience.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-rating">
                {'⭐'.repeat(testimonial.rating)}
              </div>
              <p className="testimonial-content">"{testimonial.content}"</p>
              <div className="testimonial-author">
                <span className="testimonial-avatar">{testimonial.avatar}</span>
                <div>
                  <span className="testimonial-name">{testimonial.name}</span>
                  <span className="testimonial-role">{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Partners Section
function Partners() {
  const partners = [
    { name: 'Delta', logo: '✈️' },
    { name: 'Emirates', logo: '🛫' },
    { name: 'Lufthansa', logo: '🌍' },
    { name: 'British Airways', logo: '🇬🇧' },
    { name: 'Air France', logo: '🇫🇷' },
    { name: 'Singapore Airlines', logo: '🦁' },
  ]

  return (
    <section className="partners-section section">
      <div className="container">
        <p className="partners-label">Trusted by travelers flying with:</p>
        <div className="partners-grid">
          {partners.map((partner, index) => (
            <div key={index} className="partner-logo">
              <span className="partner-icon">{partner.logo}</span>
              <span className="partner-name">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
function CTA() {
  return (
    <section className="cta-section section">
      <div className="cta-bg">
        <div className="cta-bg-shape shape-1"></div>
        <div className="cta-bg-shape shape-2"></div>
        <div className="cta-bg-shape shape-3"></div>
      </div>
      <div className="container cta-content">
        <h2 className="cta-title">
          Ready to Travel <span className="text-gradient">Light?</span>
        </h2>
        <p className="cta-subtitle">
          Book your baggage service now and experience stress-free airport travel.
        </p>
        <div className="cta-buttons">
          <a href="#booking" className="btn btn-primary btn-large">
            Book Now
          </a>
          <a href="tel:+1234567890" className="btn btn-outline btn-large">
            📞 Call Us
          </a>
        </div>
        <p className="cta-guarantee">
          🔒 100% Satisfaction Guarantee • Free Cancellation up to 24h
        </p>
      </div>
    </section>
  )
}

// Footer Section
function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo">
              <span className="logo-icon">✈️</span>
              <span className="logo-text">Carry<span className="highlight">Less</span></span>
            </a>
            <p>
              Stress-free airport baggage services for modern travelers.
              We handle your bags so you can focus on what matters.
            </p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="LinkedIn">💼</a>
            </div>
          </div>

          <div className="footer-links">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Home Pick-up</a></li>
              <li><a href="#services">Airport Drop-off</a></li>
              <li><a href="#services">Curbside Delivery</a></li>
              <li><a href="#services">Premium</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Support</h4>
            <ul>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Insurance</a></li>
            </ul>
          </div>

          <div className="footer-newsletter">
            <h4>Newsletter</h4>
            <p>Subscribe for travel tips and exclusive offers.</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 CarryLess. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Main App Component
function App() {
  useParallaxAnimation()

  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Booking />
        <Services />
        <HowItWorks />
        <Stats />
        <Testimonials />
        <Partners />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
