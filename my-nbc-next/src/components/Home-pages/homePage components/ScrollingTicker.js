'use client';
import React from 'react';
import Image from 'next/image';

const topics = [
  "Blood Donation",
  "Cycling Awareness",
  "Art & Creativity",
  "Cultural Events",
  "Community Volunteering",
  "Helping the Elderly",
  "Youth Empowerment",
  "Health Camps",
  "Environmental Care",
  "Skill Development",
];

const ScrollingTicker = () => {
  return (
    <div className="scrolling-ticker">
      <div className="scrolling-ticker-box">
        {[...Array(2)].map((_, i) => (
          <div className="scrolling-content" key={i}>
            {topics.map((topic, idx) => (
              <span key={idx}>
                <Image
                  src="/images/icon-asterisk.svg"
                  alt="Asterisk"
                  width={16}
                  height={16}
                />
                {topic}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollingTicker;
