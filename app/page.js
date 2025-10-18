'use client';
import Link from 'next/link';

import React from 'react'

export default function Home() {
  return (
    <div className="hero-container">
      <div className="hero-content">
        <h1>Welcome to Caffeinated </h1>
        <p>A cup, a moment, a heaven</p>
        <img
          src="https://i0.wp.com/www.myboysen.com/wp-content/uploads/2023/08/Cafe-Interior-feature.jpg?fit=1300%2C600&quality=89&ssl=1"
          alt="Cafeteria"
          style={{ height: "500px", maxWidth: "100%", borderRadius: "10px" }}
        />
       

      </div>
      <br />
      <button style={{
        padding: '15px 30px',
        fontSize: '18px',
        backgroundColor: '#684336ff',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'background 0.3s ease'
      }}
      onMouseOver={e => e.currentTarget.style.backgroundColor = '#9c6661ff'}
      onMouseOut={e => e.currentTarget.style.backgroundColor = '#9c6661ff'}
      >
        Order now
      </button>

      <style jsx>{`
        .hero-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          text-align: center;
          flex-direction: column;
          background-color: #f5f5f5;
          padding: 20px;
        }

        .hero-content h1 {
          font-size: 48px;
          margin-bottom: 20px;
        }

        .hero-content p {
          font-size: 20px;
          margin-bottom: 20px;
        }

        
      `}</style>
    </div>
  )
}