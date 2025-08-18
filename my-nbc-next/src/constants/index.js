import { jwtDecode as jwt_decode } from 'jwt-decode';

export const BloodGroupOptions = [
  { value: "", label: "Blood Group Type" },
  { value: "A+", label: "A+" },
  { value: "A-", label: "A-" },
  { value: "B+", label: "B+" },
  { value: "B-", label: "B-" },
  { value: "AB+", label: "AB+" },
  { value: "AB-", label: "AB-" },
  { value: "O+", label: "O+" },
  { value: "O-", label: "O-" },
];

export const EventTypeOptions = [
  { value: "", label: "Event Type" },
  { value: "Virtual", label: "Virtual" },
  { value: "Physical", label: "Physical" },
];


export const StatesAndUnionTerritories = [
  { value: "", label: "Select State" },
  { label: "Andhra Pradesh", value: "AndhraPradesh" },
  { label: "Arunachal Pradesh", value: "ArunachalPradesh" },
  { label: "Assam", value: "Assam" },
  { label: "Bihar", value: "Bihar" },
  { label: "Chhattisgarh", value: "Chhattisgarh" },
  { label: "Goa", value: "Goa" },
  { label: "Gujarat", value: "Gujarat" },
  { label: "Haryana", value: "Haryana" },
  { label: "Himachal Pradesh", value: "HimachalPradesh" },
  { label: "Jharkhand", value: "Jharkhand" },
  { label: "Karnataka", value: "Karnataka" },
  { label: "Kerala", value: "Kerala" },
  { label: "Madhya Pradesh", value: "MadhyaPradesh" },
  { label: "Maharashtra", value: "Maharashtra" },
  { label: "Manipur", value: "Manipur" },
  { label: "Meghalaya", value: "Meghalaya" },
  { label: "Mizoram", value: "Mizoram" },
  { label: "Nagaland", value: "Nagaland" },
  { label: "Odisha", value: "Odisha" },
  { label: "Punjab", value: "Punjab" },
  { label: "Rajasthan", value: "Rajasthan" },
  { label: "Sikkim", value: "Sikkim" },
  { label: "Tamil Nadu", value: "TamilNadu" },
  { label: "Telangana", value: "Telangana" },
  { label: "Tripura", value: "Tripura" },
  { label: "Uttar Pradesh", value: "UttarPradesh" },
  { label: "Uttarakhand", value: "Uttarakhand" },
  { label: "West Bengal", value: "WestBengal" },
  { label: "Andaman and Nicobar Islands", value: "AndamanAndNicobarIslands" },
  { label: "Chandigarh", value: "Chandigarh" },
  { label: "Dadra and Nagar Haveli and Daman and Diu", value: "DadraAndNagarHaveliAndDamanAndDiu" },
  { label: "Delhi", value: "Delhi" },
  { label: "Jammu and Kashmir", value: "JammuAndKashmir" },
  { label: "Ladakh", value: "Ladakh" },
  { label: "Lakshadweep", value: "Lakshadweep" },
  { label: "Puducherry", value: "Puducherry" },
];

export const RegisterRoles = {
  Donor: "donor",
  Volunteer: "volunteer",
  Both: 'both'
};

export const commonPaginatedState = {
  search: "",
  page: 1,
  pagesize: 10,
}

export const emailrgx =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,6}))$/;

export const pinCodergx = /^[1-9][0-9]{5}$/

export const getUserInfoFromToken = () => {
  if (typeof window !== "undefined") {
    const data = localStorage.getItem("user");
    if (!data) return null;

    try {
      const parsedData = JSON.parse(data);
      const token = parsedData?.token;
      if (token) {
        const decodedToken = jwt_decode(token);
        const userId = decodedToken.userId;
        const roleName = parsedData.roleName;
        const email = decodedToken.email;
        const expirationTimeInSeconds = decodedToken.exp;
        const expirationDate = new Date(expirationTimeInSeconds * 1000);
        const expirationTime = expirationDate.toLocaleString();

        return { userId, roleName, email, expirationTime };
      }
    } catch (error) {
      console.error("Error decoding token:", error);
      return null;
    }
  }

  return null;
};

export const linkedinrgx = /([\w]+\.)?linkedin\.com\/in\/[A-z0-9_-]+\/?/;
export const facebookrgx = /(?:https?:\/\/)?(?:www\.)?facebook\.com\/(?:(?:\w)*#!\/)?(?:pages\/)?(?:[?\w-]*\/)?(?:profile\.php\?id=(\d.*))?([\w-]*)?/;
export const youtubergx = /^https?:\/\/(www\.)?youtube\.com\/(channel\/[a-zA-Z0-9_-]+|c\/[a-zA-Z0-9_-]+|user\/[a-zA-Z0-9_-]+|@[a-zA-Z0-9_-]+)(\/.*)?$/;
export const instagramrgx = /\bhttps?:\/\/(?:www\.)?instagram\.com\/(?:[a-zA-Z0-9_]+\/?)\b/;
export const twitterrgx = /^https?:\/\/(www\.)?x\.com\/([a-zA-Z0-9_]{1,15})\/?$/;

export const rewriteUrl = (url) => {
  // Mapping of special characters to their replacements
  const charMap = {
    ' ': '-20',
    '!': '-21',
    '"': '-22',
    '#': '-23',
    '$': '-24',
    '%': '-25',
    '&': '-26',
    '\'': '-27',
    '(': '-28',
    ')': '-29',
    '*': '-2A',
    '+': '-2B',
    ',': '-2C',
    '/': '-2F',
    ':': '-3A',
    ';': '-3B',
    '<': '-3C',
    '=': '-3D',
    '>': '-3E',
    '?': '-3F',
    '@': '-40',
    '[': '-5B',
    '\\': '-5C',
    ']': '-5D',
    '^': '-5E',
    '_': '-5F',
    '`': '-60',
    '{': '-7B',
    '|': '-7C',
    '}': '-7D',
    '~': '-7E'
  };

  return url.split('').map(char => charMap[char] || char).join('');
};

export const ROLES = {
  Admin: "admin",
  Volunteer: "volunteer",
  SkilledPerson: "skilled person"
};

export const teamMembers = [
  {
    id: 'Rohit-Garg',
    name: 'Rohit Garg',
    role: 'Founder',
    image: "/images/founderImg.jpg",
    description:
      "Rohit Garg, born in the tranquil village of Bhabour Sahib during the tumultuous era of Emergency rule in India in August 1975, is the visionary founder of our community support website. Raised in a historic setting, Rohit's humble beginnings instilled deep gratitude.",
    social_link: [
      'https://www.facebook.com/',
      'https://www.twitter.com/',
      'https://www.instagram.com/rohitbeirut/',
      'https://www.linkedin.com/in/rohit-garg-0b342318/',
    ],
    social_icon: [
      'fab fa-facebook',
      'fab fa-x-twitter',
      'fab fa-instagram',
      'fab fa-linkedin',
    ],
    sections: [
      {
        title: 'Roots in Humility & Kindness',
        content:
          "Growing up in the scenic surroundings of Bhabour Sahib, Rohit's childhood was enriched by the presence of his grandmother (Naani - Smt. Kamla Devi), a revered figure known for her kindness and strength in the village. Her teachings of humility and compassion became the guiding principles of Rohit's life, shaping his character and inspiring his dedication to community service.",
      },
      {
        title: 'Passion for Sports & Eco-Friendly Living',
        content:
          "In his youth, Rohit's love for cricket mirrored that of many children of his era. Today, his passion for sports endures, albeit in the form of avidly following cricket matches and embracing the eco-friendly pursuit of cycling. Through his commitment to sustainable living, Rohit seeks to leave a positive impact on the environment and inspire others to adopt similar practices.",
      },
      {
        title: 'Life Lessons from Global Experiences',
        content:
          "Rohit's professional journey has taken him across continents, from Chandigarh to Dubai and Lebanon, where he weathered the storms of political unrest, including the harrowing experience of the July 2006 War between Israel and Lebanon. These experiences not only enriched his professional acumen but also imparted invaluable life lessons in crisis management and resilience.",
      },
      {
        title: 'Leadership in Finance & Business',
        content:
          "As a seasoned financial professional, Rohit currently serves as the Chief Financial Officer for the Al Habtoor Group, a prestigious multinational conglomerate based in the United Arab Emirates. In this role, he oversees the financial operations of the company across multiple locations, playing a pivotal role in shaping its financial strategy and ensuring its continued success.",
      },
      {
        title: 'A Legacy of Leadership & Integrity',
        content:
          "Throughout his career, Rohit has been lauded for his exemplary leadership and unwavering commitment to financial stability. His integrity, coupled with his astute financial acumen, has earned him the respect and admiration of colleagues, industry peers, and partners alike. Through his steadfast dedication to community service and his tireless efforts to make a positive difference in the world, Rohit Garg embodies the spirit of compassion, resilience, and leadership, inspiring us all to strive for a better tomorrow.",
      },
    ],
  },
  {
    id: 'Lakshya-Garg',
    name: 'Lakshya Garg',
    role: 'Co-Founder & Junior Developer',
    image: "/images/lakshayImg.jpg",
    description:
      "Lakshya Garg, born in the vibrant city of Beirut in 29th January 2013, is young and dynamic force behind our community support website. At just 11 years old, Lakshya embodies zest for life and a determination to make a positive impact in the world around him.",
    sections: [
      {
        title: 'Passionate Learner & Coder',
        content:
          "With a keen interest in technology, Lakshya has delved into the world of coding over the past three years. His curiosity and dedication have led him to become an integral part of our development team, where he lends his skills and enthusiasm to create meaningful tools for our community.",
      },
      {
        title: 'Basketball Enthusiast',
        content:
          "Beyond his love for coding, Lakshya finds joy in playing games with friends, with NBA basketball holding a special place in his heart. He hones his skills at the local Basketball Academy, where he learns the value of teamwork and discipline.",
      },
      {
        title: 'Environmental Advocate',
        content:
          "Driven by a desire to contribute to a cleaner and quieter environment, Lakshya is passionate about reducing pollution, including the unnecessary noise pollution caused by incessant honking on Indian roads. He believes in taking proactive steps to preserve Mother Nature for future generations.",
      },
      {
        title: 'Gourmet Explorer',
        content:
          "In his downtime, Lakshya indulges in his favorite foods, which include pizza and Manakeesh (Lebanese pizza), along with a side of hummus. His culinary adventures reflect his adventurous spirit and appreciation for diverse cultures.",
      },
      {
        title: 'Academic Journey',
        content:
          "Currently a Year IB 6 student, Lakshya eagerly anticipates the start of high school in September 2024, where he plans to continue his academic pursuits alongside his commitment to making a difference in the community. Through his dedication, creativity, and unwavering passion, Lakshya inspires us all to strive for excellence and to create a brighter future for generations to come.",
      },
    ],
  },
  {
    id: 'Lavanya-Garg',
    name: 'Lavanya Garg',
    role: 'Co-founder & Creative Designer',
    image: '/images/lavanyaImg.jpg',
    description:
      'Lavanya Garg, budding teenager who turned thirteen in September 2023, is vital force behind our community support website. Born in the historic city of Byblos, Lebanon, Lavanya brings blend of creativity and passion to our team, enriching our endeavors with her unique perspective.',
    sections: [
      {
        title: 'Passionate Artist & Crafter',
        content:
          'From a young age, Lavanya has been captivated by the world of art and craft. Her self-driven learning and exploration have fostered a deep appreciation for creativity, which she channels into every aspect of her life. As our resident creative designer, Lavanya infuses our website with her artistic flair, shaping its identity and enhancing its visual appeal.',
      },
      {
        title: 'Social Butterfly & Volleyball Enthusiast',
        content:
          'With a natural inclination towards social interaction, Lavanya thrives on meaningful conversations and connections. Alongside her friends, she finds joy in engaging discussions and shared experiences. Volleyball holds a special place in Lavanya\'s heart, and she dedicates her time to honing her skills at the local academy, where she learns valuable lessons in teamwork and perseverance.',
      },
      {
        title: 'Environmental Advocate',
        content:
          'Driven by a deep-seated commitment to environmental conservation, Lavanya advocates for a paperless future and sustainable transportation options. She believes in the importance of preserving nature for future generations and actively promotes initiatives such as reducing paper usage and encouraging the use of public transport or bicycles.',
      },
      {
        title: 'Academic Pursuits & Love for Music',
        content:
          'Currently an enthusiastic Year IB 8 student, Lavanya embraces the opportunity to learn and grow each day. Her insatiable curiosity fuels her passion for education, as she eagerly explores new topics and ideas. In her free time, Lavanya finds solace in music, which serves as a source of inspiration and relaxation amidst her busy schedules. Through her artistic vision, dedication to environmental stewardship, and unwavering commitment to community support, Lavanya embodies the spirit of innovation and compassion, inspiring us all to strive for a brighter, more sustainable future.',
      },
    ],
  },
  {
    id: 'Neeraj-Kaushal',
    name: 'Mr. Neeraj Kaushal',
    role: 'Director - IT',
    image: "/images/NeerajThakur.png",
    description:
      `Mr. Neeraj Kaushal is a dedicated Trustee of Nangal By Cycle (NBC) and the Director at Crown Hill IT Solutions. With over 15+ years of experience in the IT industry, he brings a wealth of technical knowledge, leadership, and strategic thinking to every initiative he undertakes.
Beyond his corporate role, Neeraj is deeply passionate about community service and environmental sustainability. His work with NBC reflects a strong commitment to eco-friendly transportation, youth engagement, and local development. A visionary and change-maker, Neeraj continues to inspire through his blend of technological innovation and grassroots activism.`,
    sections: [
      {
        title: 'IT Leadership & Innovation',
        content:
          "With 15+ years in the IT industry, Mr. Kaushal leads Crown Hill IT Solutions with a focus on digital innovation, team development, and impactful project delivery. His strategic thinking and leadership have empowered businesses with modern digital solutions.",
      },
      {
        title: 'Community Engagement & Sustainability',
        content:
          "As a Trustee of NBC, Mr. Kaushal champions sustainable development through eco-friendly initiatives like cycling awareness and youth mobilization. His active involvement has significantly expanded NBC’s community impact.",
      },
      {
        title: 'Blending Purpose with Progress',
        content:
          "Mr. Kaushal’s professional success is matched by his dedication to grassroots change. He brings together the worlds of technology and social impact, embodying NBC’s mission to promote active living and environmental consciousness.",
      },
      {
        title: 'Driving NBC Forward',
        content:
          "Under his guidance, NBC has fostered new partnerships and expanded its footprint in rural development. Mr. Kaushal’s efforts help bridge digital strategy with real-world action to build a healthier, more connected community.",
      },
    ],
  },
  {
    id: "Karan-Chaudhary",
    name: "Karan Chaudhary",
    role: "Brand Ambassador - NBC",
    image: "/images/karanImg.jpg",
    description: "Meet Karan Chaudhary, dedicated pharmacist born on February 22, 1991, who has been running his family-owned pharmacy since 1984 alongside his father. However, Karan's impact extends far beyond his professional life. Karan's commitment to community service has earned him recognition as the District Organising Secretary of RDCA. He has also been awarded by the Government of Punjab as a Covid Warrior for his selfless service during the pandemic.",
    sections: [
      {
        title: "Pharmacist with a Community Focus",
        content:
          "Karan Chaudhary, born on February 22, 1991, is a passionate pharmacist managing his family-run pharmacy, established in 1984. Working alongside his father, Karan has been a constant source of healthcare support in the community — but his contributions go far beyond his profession.",
      },
      {
        title: "A Sports Enthusiast and Event Organizer",
        content:
          "Karan is an avid golfer and cyclist, deeply passionate about fitness and outdoor activities. He has spearheaded numerous community sporting events, including:\n\n• Bhakra Nangal Wheels and Stride – Punjab's largest cyclothon and marathon\n• Pedal of Honour – the biggest online cycling event in Punjab\n• Various marathons and fitness initiatives promoting community participation",
      },
      {
        title: "Recognized Community Leader",
        content:
          "Karan’s dedication to community service earned him the role of District Organising Secretary of RDCA. During the COVID-19 pandemic, his selfless service was recognized by the Government of Punjab with the prestigious Covid Warrior award.",
      },
      {
        title: "Active Advocate for Awareness and Sustainability",
        content:
          "Karan is a consistent promoter of causes that foster community well-being. His work supports:\n\n• Sports and fitness initiatives\n• Awareness and educational drives\n• Environmental conservation and plantation campaigns",
      },
      {
        title: "Promoting Nangal By Cycle",
        content:
          "As Brand Ambassador of Nangal by Cycle, Karan proudly promotes values that mirror his own — health, sustainability, and active living. Through this platform, he aims to inspire others to embrace a healthy lifestyle and connect deeply with their community and environment.",
      },
    ],
  },
  {
    id: 'Tarun-Kumar',
    name: 'Tarun Kumar',
    role: 'Director – Legal & Compliance',
    image: "/images/tarunImg.jpg",
    description: 'Tarun, distinguished law graduate from the prestigious Panjab University, Chandigarh, is specialist in Real Estate transactions. Renowned for his go-getter approach and disciplined work ethic, Tarun brings exceptional energy and dedication to his legal practice. With extensive experience in court proceedings and legal drafting, he effectively represents corporates and builders, making him a powerhouse in the legal field.',
    sections: [
      {
        title: 'Legal Expert in Real Estate',
        content:
          "Tarun Kumar is a distinguished law graduate from Panjab University, Chandigarh, with deep expertise in Real Estate transactions. He has built a strong reputation for representing corporates and builders in complex legal matters with precision and professionalism.",
      },
      {
        title: 'Driven and Disciplined Professional',
        content:
          "Known for his go-getter attitude and strong work ethic, Tarun brings unmatched energy to his legal practice. His extensive experience spans court proceedings, legal drafting, and compliance advisory, making him a formidable presence in the legal domain.",
      },
      {
        title: 'Cyclist, Nature Lover & Photographer',
        content:
          "Outside of law, Tarun is an avid cyclist and nature enthusiast. His love for the outdoors fuels his dynamic personality and helps maintain a healthy work-life balance. He also expresses his creative side through photography, capturing the natural world with a unique perspective.",
      },
      {
        title: 'Valuable Contributor to NBC',
        content:
          "As Director of Legal & Compliance at Nangal by Cycle, Tarun’s multifaceted skills contribute to the team’s strategic and legal strength. His combination of legal acumen, passion for nature, and artistic vision makes him an indispensable part of the NBC community.",
      },
    ],
  },
  {
    id: 'Ajay-bansal',
    name: 'Ajay Bansal',
    role: "Director - Content and Creativity",
    image: "/images/ajayImg.jpg",
    description: "With over 25 years of experience in the graphic design industry, Ajay has mastered the art of transforming concepts into impactful visual experiences. Specializing in branding, print design, and digital media, he has built diverse portfolio across sectors like corporate, retail, healthcare, education, and non-profits.",
    sections: [
      {
        title: 'A Design Veteran with 25+ Years of Experience',
        content:
          "Ajay brings over two decades of expertise in the graphic design industry. His career spans branding, print design, and digital media, creating powerful visual identities for both global brands and small businesses.",
      },
      {
        title: 'Mastering Multi-Sector Creativity',
        content:
          "Ajay’s portfolio includes work across a range of sectors such as corporate, retail, healthcare, education, and non-profits. His ability to adapt his creative vision to meet diverse needs makes him a versatile and reliable design professional.",
      },
      {
        title: 'Innovative and Detail-Oriented',
        content:
          "Known for his attention to detail and trend-savvy approach, Ajay delivers visually compelling and effective solutions. His skill set includes logo design, typography, web design, and UI development — always ensuring audience-focused and impactful results.",
      },
      {
        title: 'Mentor and Creative Leader',
        content:
          "Beyond design execution, Ajay leads creative teams with a balance of technical acumen and artistic flair. He is also a passionate mentor, sharing his knowledge on design theory, software tools, and evolving industry trends with aspiring designers.",
      },
      {
        title: 'Driving NBC’s Visual Identity',
        content:
          "As Director of Content and Creativity at NBC, Ajay plays a pivotal role in shaping the platform’s visual communication. His dedication to clarity, storytelling, and consistent design contributes significantly to our outreach and engagement efforts.",
      },
    ],
  },
  // {
  //   id: 'Naresh',
  //   name: 'Naresh',
  //   role: "Dr. Naresh | Director - Health and Wellness",
  //   image: "/images/nareshImg.jpg",
  //   description: `
  //   Dr. Naresh, highly respected medical professional, has dedicated his career to public healthcare. He served as the Head of the Government Hospital in Nangal, Punjab, where he played pivotal role in improving the medical infrastructure and providing exceptional healthcare services to the local community. His leadership and commitment to patient care have earned him widespread recognition.

  //   Dr. Naresh has been instrumental in modernizing the hospital's facilities, introducing advanced medical practices, and ensuring that the hospital meets the growing needs of the region. His expertise spans various aspects of healthcare management, and his hands-on approach to treating patients has made him a beloved figure in Nangal Area.
  // `,
  //   sections: [
  //     {
  //       title: 'Veteran Healthcare Leader',
  //       content:
  //         "Dr. Naresh is a highly respected medical professional known for his lifelong dedication to public healthcare. As the former Head of the Government Hospital in Nangal, he was instrumental in transforming the institution into a center of modern medical excellence.",
  //     },
  //     {
  //       title: 'Transforming Healthcare in Nangal',
  //       content:
  //         "Under his leadership, the hospital saw major advancements in infrastructure and service delivery. Dr. Naresh introduced advanced medical practices and played a key role in expanding the hospital’s capacity to meet the needs of the growing local population.",
  //     },
  //     {
  //       title: 'A Trusted and Beloved Physician',
  //       content:
  //         "Known for his hands-on approach and compassionate care, Dr. Naresh built strong bonds with the community. His leadership and consistent commitment to patient well-being earned him immense trust and admiration from both patients and staff.",
  //     },
  //     {
  //       title: 'Continuing Impact Post-Retirement',
  //       content:
  //         "Though retired, Dr. Naresh remains actively involved in community health initiatives. He mentors young doctors and contributes to health awareness campaigns, continuing to share his vast experience for the betterment of society.",
  //     },
  //   ],
  // },
  {
    id: 'Abhishek',
    name: 'Abhishek',
    role: "Explorer-in-Chief",
    image: "/images/abhishekImg.jpg",
    description: "Abhishek, the founder of the popular Instagram handle @primetime_with_abhishek, is a passionate content creator dedicated to showcasing the rich cultural heritage and scenic beauty of the Nangal region. As Explorer-in-Chief, he brings his expertise in digital storytelling and community outreach to highlight and preserve the essence of Punjab’s traditions, events, and landscapes.",
    sections: [
      {
        title: 'Passionate Storyteller of Punjab',
        content:
          "Abhishek, the creative mind behind @primetime_with_abhishek, is renowned for promoting the cultural richness and natural beauty of the Nangal region through compelling digital content. His visual storytelling has sparked appreciation for Punjab's traditions and vibrant landscapes.",
      },
      {
        title: 'Rooted in the Community',
        content:
          "A native of Bhabour Sahib, Abhishek's work reflects a deep connection to the land and its people. He has covered iconic local events such as the Bhado Ashtmi Mela at Sri Bhabour Sahib, helping to elevate community stories to a broader audience.",
      },
      {
        title: 'Explorer-in-Chief at NBC',
        content:
          "In his role at Nangal by Cycle, Abhishek leads initiatives to explore, document, and showcase hidden gems of the region. His efforts inspire residents and visitors alike to rediscover and protect the area’s cultural and natural heritage.",
      },
      {
        title: 'Driving Cultural Awareness',
        content:
          "With a strong commitment to social work and community engagement, Abhishek brings value through digital outreach and grassroots storytelling. His involvement amplifies NBC’s mission to preserve heritage, promote sustainability, and foster local pride.",
      },
    ],
  },
  {
    id: 'Ramesh-Chandra-Singh',
    name: 'Ramesh Chandra Singh',
    role: "Mentor",
    image: "/images/rameshImg.PNG",
    description: "Ramesh Chandra Singh is a seasoned security expert and former IPS officer with over 30 years of global experience in high-risk environments. Currently serving as the United Nations Security Adviser for Sri Lanka and Maldives, he brings a wealth of expertise in crisis management, counter-terrorism, and leadership.",
    sections: [
      {
        title: 'Global Security Leadership',
        content:
          "Ramesh Chandra Singh currently serves as the United Nations Security Adviser for Sri Lanka and Maldives. With over 30 years of international experience, he has worked in some of the most challenging and volatile regions, including Sierra Leone, Darfur, South Sudan, Lebanon, Nigeria, Yemen, Azerbaijan, and Bangladesh.",
      },
      {
        title: 'Distinguished IPS Career',
        content:
          "Before joining the United Nations, Ramesh served for 20 years in the Punjab cadre of the Indian Police Service (IPS). He specialized in crime prevention, anti-corruption, counter-terrorism, and close protection. A highlight of his career was leading the Close Protection Team for former Indian Prime Minister Atal Bihari Vajpayee.",
      },
      {
        title: 'Passion for Fitness and Adventure',
        content:
          "Between 2013 and 2023, Ramesh completed 101 half-marathons across all six continents — a testament to his passion for fitness and discipline. Outside of work, he enjoys playing tennis, badminton, and squash, and also finds joy in reading, hiking, camping, and wildlife photography.",
      },
      {
        title: 'Inspiring Mentor at NBC',
        content:
          "We are honored to have Ramesh as a Mentor at Nangal by Cycle. His multifaceted expertise, leadership experience, and global perspective provide invaluable guidance to our team and community. His dedication to excellence and active living aligns perfectly with our mission.",
      },
    ],
  },
  {
    id: 'Anurag-Yadav',
    name: 'Mr. Anurag Yadav | CEO – IHH Healthcare India',
    role: 'Mentor',
    image: "/images/author1.png",
    description:
      `We are proud to have Mr. Anurag Yadav, highly respected healthcare leader and visionary, as a Mentor for Nangal by Cycle (NBC).
With over 25 years of multi-sectoral leadership experience, Mr. Yadav currently serves as the Chief Executive Officer of IHH Healthcare India, where he leads strategic direction, operational efficiency, and growth across the Gleneagles chain of hospitals. His career spans senior leadership roles in Fortis Healthcare, Manipal Health Enterprises, Sakra World Hospital, and corporate stints with Hutchison Telecom and Coca-Cola India.
Mr. Yadav holds distinguished academic credentials as a Fellow Chartered Accountant, with a Master’s in Commerce and a Law Degree. He is also a seasoned Board Member and Audit Committee Chair, having led IPOs, mergers, and greenfield hospital projects across India.
I have privileged to have known Mr. Yadav as a mentor since 1996 during our days at Hutchison Max Telecom in Patiala. His guidance has remained a constant source of wisdom for us, and his warm leadership style continues to inspire our community work.
At NBC, Mr. Anurag mentorship brings strategic insight and deep values that help us stay true to our mission — to promote active living, environmental responsibility, and community well-being across 100+ villages in and around Nangal.`,
    sections: [
      {
        title: 'Visionary Leadership in Healthcare',
        content:
          "As CEO of Gleneagles Healthcare India, Mr. Yadav leads the strategic direction and growth of the hospital chain. His previous roles span Fortis Healthcare, Manipal Health Enterprises, and Sakra World Hospital, alongside stints at Hutchison Telecom and Coca-Cola India.",
      },
      {
        title: 'Impressive Academic & Professional Background',
        content:
          "Mr. Yadav is a Fellow Chartered Accountant and holds a Master’s in Commerce and a Law Degree. He’s a seasoned board member, audit committee chair, and has led IPOs, mergers, acquisitions, and greenfield hospital projects across India.",
      },
      {
        title: 'A Trusted Mentor',
        content:
          "A mentor since 1996 to our founder Mr. Rohit Garg, Mr. Yadav’s guidance has been instrumental since their Hutchison Telecom days. His warm leadership style and strategic vision continue to inspire NBC’s journey.",
      },
      {
        title: 'Driving Community Transformation',
        content:
          "At NBC, Mr. Yadav’s mentorship helps align our work with principles of health, sustainability, and active living. His commitment supports our outreach across 100+ villages, promoting well-being and environmental consciousness.",
      },
    ],
  },
];


export const NAV_ROUTES = {
  home: { path: '/', label: 'Home' },
  contact: { path: '/contact', label: 'Contact Us' },

  community: {
    label: 'Community Members',
    children: [
      { path: '/communitymembers/volunteers', label: 'Volunteers' },
      { path: '/communitymembers/donors', label: 'Blood Donors' },
      { path: '/communitymembers/nbc-members', label: 'NBC Members' },
      { path: '/communitymembers/nangal-heros', label: 'Nangal Heroes' },
      { path: '/communitymembers/become-volunteer', label: 'Become a Volunteer' },
      { path: '/communitymembers/become-donor', label: 'Become a Blood Donor' },
      { path: '/communitymembers/become-nbc-member', label: 'Become an NBC Member' },
    ],
  },

  media: {
    label: 'Media & Events',
    children: [
      { path: '/mediaevents/events', label: 'Events' },
      { path: '/mediaevents/blogs', label: 'Blogs' },
      { path: '/mediaevents/news', label: 'News' },
      { path: '/mediaevents/gallery', label: 'Gallery' },
    ],
  },

  discover: {
    label: 'Discover Us',
    children: [
      { path: '/discoverus/whoweare', label: 'Who We Are' },
      { path: '/discoverus/team', label: 'Our Team' },
    ],
  },
};

