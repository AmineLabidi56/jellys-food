import React from 'react';
import { useNavigate } from 'react-router-dom';

function AboutUsPage() {
  const navigate = useNavigate();

  return (
    <div className="about-us-page" style={{ backgroundColor: '#1a2c3a', color: '#F7F4E2', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section className="about-hero" style={{
        backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("/about-hero.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '60vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 20px'
      }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '20px', color: '#DFA63F' }}>Our Story</h1>
        <p style={{ fontSize: '1.5rem', maxWidth: '800px' }}>
          From humble beginnings to becoming your favorite food destination
        </p>
        <button 
          onClick={() => navigate('/')} 
          style={{
            marginTop: '30px',
            padding: '12px 30px',
            backgroundColor: '#DFA63F',
            color: '#1a2c3a',
            border: 'none',
            borderRadius: '5px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#F7B733'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#DFA63F'}
        >
          Back to Home
        </button>
      </section>

      {/* Our Story Section */}
      <section style={{ maxWidth: '1200px', margin: '80px auto', padding: '0 20px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center' }}>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <h2 style={{ fontSize: '2.5rem', color: '#DFA63F', marginBottom: '20px' }}>Who We Are</h2>
            <p style={{ lineHeight: '1.8', marginBottom: '20px' }}>
              Founded in 2025, Jelly's Food started as a small family-owned restaurant with a passion for creating delicious, high-quality meals. 
              What began as a modest kitchen serving local favorites has blossomed into a beloved food destination known for our innovative 
              recipes and commitment to quality ingredients.
            </p>
            <p style={{ lineHeight: '1.8' }}>
              Our name "Jelly's" comes from our founder's grandmother, Jelena, whose secret recipes and cooking wisdom form the foundation 
              of everything we create today.
            </p>
          </div>
          <div style={{ flex: '1', minWidth: '300px' }}>
            <img 
              src="/about-story.png" 
              alt="Our restaurant" 
              style={{ 
                width: '100%', 
                borderRadius: '10px', 
                boxShadow: '0 10px 20px rgba(0,0,0,0.2)',
                maxHeight: '400px',
                objectFit: 'cover'
              }} 
            />
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section style={{ backgroundColor: '#233949', padding: '80px 20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ 
            fontSize: '2.5rem', 
            color: '#DFA63F', 
            marginBottom: '50px', 
            textAlign: 'center' 
          }}>
            Our Core Values
          </h2>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '30px' 
          }}>
            {[
              {
                title: "Quality Ingredients",
                icon: "🥬",
                description: "We source only the freshest, highest-quality ingredients from trusted local suppliers."
              },
              {
                title: "Authentic Flavors",
                icon: "👨‍🍳",
                description: "Our recipes stay true to their origins while adding our unique Jelly's twist."
              },
              {
                title: "Community Focus",
                icon: "🤝",
                description: "We're proud to be part of the local community and give back whenever we can."
              }
            ].map((value, index) => (
              <div key={index} style={{ 
                backgroundColor: '#1a2c3a', 
                padding: '30px', 
                borderRadius: '10px',
                textAlign: 'center',
                transition: 'transform 0.3s',
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={{ 
                  fontSize: '3rem', 
                  marginBottom: '20px' 
                }}>
                  {value.icon}
                </div>
                <h3 style={{ 
                  fontSize: '1.5rem', 
                  marginBottom: '15px', 
                  color: '#DFA63F' 
                }}>
                  {value.title}
                </h3>
                <p style={{ lineHeight: '1.6' }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section style={{ maxWidth: '1200px', margin: '80px auto', padding: '0 20px' }}>
        <h2 style={{ 
          fontSize: '2.5rem', 
          color: '#DFA63F', 
          marginBottom: '50px', 
          textAlign: 'center' 
        }}>
          Meet Our Team
        </h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '30px' 
        }}>
          {[
            {
              name: "Amine Labidi",
              role: "Founder & Head Chef",
              image: "/chef1.png",
              bio: "With over 20 years of culinary experience, Marco brings traditional recipes to life with modern techniques."
            },
            {
              name: "Viola",
              role: "Pastry Chef",
              image: "/chef2.png",
              bio: "Abdsami3's desserts are works of art that perfectly balance sweetness and sophistication."
            },
            {
              name: "Abdsami3",
              role: "Operations Manager",
              image: "/chef3.png",
              bio: "Abdsami3 ensures every aspect of your dining experience meets our high standards."
            },
            {
              name: "Mariem",
              role: "Mixologist",
              image: "/chef4.png",
              bio: "Mariem crafts innovative cocktails that perfectly complement our menu."
            }
          ].map((member, index) => (
            <div key={index} style={{ 
              backgroundColor: '#233949', 
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
            }}>
              <img 
                src={member.image} 
                alt={member.name} 
                style={{ 
                  width: '100%', 
                  height: '300px',
                  objectFit: 'cover'
                }} 
              />
              <div style={{ padding: '20px' }}>
                <h3 style={{ 
                  fontSize: '1.5rem', 
                  marginBottom: '5px', 
                  color: '#DFA63F' 
                }}>
                  {member.name}
                </h3>
                <p style={{ 
                  color: '#F7F4E2', 
                  opacity: '0.8', 
                  marginBottom: '15px' 
                }}>
                  {member.role}
                </p>
                <p style={{ lineHeight: '1.6' }}>
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section style={{ 
        backgroundColor: '#DFA63F', 
        color: '#1a2c3a', 
        padding: '60px 20px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>Ready to Taste the Difference?</h2>
        <p style={{ 
          fontSize: '1.2rem', 
          maxWidth: '700px', 
          margin: '0 auto 30px',
          lineHeight: '1.6'
        }}>
          Join us for an unforgettable dining experience where every bite tells a story of passion and craftsmanship.
        </p>
        <button 
          onClick={() => navigate('/')}
          style={{
            padding: '15px 40px',
            backgroundColor: '#1a2c3a',
            color: '#F7F4E2',
            border: 'none',
            borderRadius: '5px',
            fontSize: '1rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#233949'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#1a2c3a'}
        >
          View Our Menu
        </button>
      </section>
    </div>
  );
}

export default AboutUsPage;