'use client'; 
export default function About() {
  return (
    <section style={{ maxWidth: '900px', margin: '50px auto', textAlign: 'center', padding: '0 20px' }}>
      
      {/* Hero Image */}
      <img 
        src="https://wallpapers.com/images/hd/cafe-background-a9tquohehoaxa4y8.jpg" 
        alt="Cafeteria" 
        style={{ width: '100%', height: '400px', objectFit: 'cover', borderRadius: '12px', marginBottom: '30px' }}
      />

      {/* Heading */}
      <h2 style={{ fontSize: '36px', color: '#595143ff', marginBottom: '25px' }}>About Us</h2>
      
      {/* Content */}
     <p style={{ marginBottom: '18px', lineHeight: '1.8', fontSize: '18px' }}></p>
     Welcome to Caffeinated – Where Every Sip Tells a Story

      <p style={{ marginBottom: '18px', lineHeight: '1.8', fontSize: '18px' }}>
        At <strong>Cafeteria</strong>,we believe that coffee is more than just a drink 
         it's a daily ritual, a moment of pause, a conversation starter, and sometimes, even a lifesaver.
      </p>

      <p style={{ marginBottom: '18px', lineHeight: '1.8', fontSize: '18px' }}>
       Founded with a passion for bold brews and homemade bites, Caffeinated is your neighborhood escape from the everyday hustle.
        Whether you're stopping by for your morning espresso, catching up with friends over dessert, or diving into your latest novel
         with a chai latte in hand, our cozy space is designed to feel like home.
      </p>

      <p style={{ marginBottom: '18px', lineHeight: '1.8', fontSize: '18px' }}>
        Our menu features carefully crafted coffee, indulgent desserts, and hearty bites made with love. We source quality beans,
         bake in-house, and cook with ingredients that nourish and satisfy.
      </p>

      <p style={{ marginBottom: '30px', lineHeight: '1.8', fontSize: '18px' }}>
        Caffeinated is more than just a cafeteria — it’s a community hub where creativity brews and conversations flow.
         Come for the coffee, stay for the vibe
      </p>
      <p style={{ marginBottom: '30px', lineHeight: '1.8', fontSize: '18px' }}>
        We can't wait to welcome you in. — The Caffeinated Team
      </p>
      {/* Optional Call-to-Action Button */}
      <button style={{
        padding: '15px 30px',
        fontSize: '18px',
        backgroundColor: '#4c3f29ff',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background 0.3s ease'
      }}
      onMouseOver={e => e.currentTarget.style.backgroundColor = '#9c6661ff'}
      onMouseOut={e => e.currentTarget.style.backgroundColor = '#9c6661ff'}
      >
        view menu
      </button>
    </section>
  )
}