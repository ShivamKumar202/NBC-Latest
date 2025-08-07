'use client';

import Image from 'next/image';
import Link from 'next/link';

const causesData = [
    {
        title: 'Healthcare Access',
        image: '/images/causes-img-1.jpg',
        description:
            'Nangal By Cycle is dedicated to improving healthcare access in underserved regions. We organize free medical camps, health awareness drives, and offer basic services to those in need. Our goal is to empower individuals to lead healthier lives, regardless of their socio-economic status or geographic location.',
    },
    {
        title: 'Art for Awareness',
        image: '/images/program-2.png',
        description:
            'Nangal By Cycle uses creative expression to raise awareness about key social issues. Through competitions, mural projects, and art workshops, we engage youth in meaningful dialogue around education, environment, and equality—turning imagination into a powerful force for community transformation and lasting social impact.',
    },
    {
        title: 'Pedaling Towards Progress',
        image: '/images/b04f5214-22ca-4853-94e2-22b80315e90c.jpg',
        description:
            'By hosting cycling events, Nangal By Cycle promotes eco-friendly mobility, fitness, and community spirit. These rides not only encourage healthier lifestyles but also foster environmental consciousness. Our vision is to create cleaner streets, active citizens, stronger bonds-pushing forward social change, pedal stroke at a time.',
    }
];


const OurCausesSection = () => {
    return (
        <section className="our-causes">
            <div className="container">
                <div className="row section-row align-items-center">
                    <div className="col-lg-12">
                        <div className="section-title">
                            <h3 className="wow fadeInUp">our mission</h3>
                            <h2 className="text-anime-style-2" data-cursor="-opaque">
                                By the Community, For the Community.
                            </h2>
                            <p className="wow fadeInUp" data-wow-delay="0.2s">
                                Empowering lives through active lifestyle, sports events, and promoting sports culture — building a healthier, stronger society together.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="row">
                    {causesData.map((cause, index) => (
                        <div className="col-lg-4 col-md-6" key={index}>
                            <div className="causes-item wow fadeInUp" data-wow-delay={`${index * 0.2}s`}>
                                <div className="causes-image">
                                    <figure className="image-anime">
                                        <Image src={cause.image} alt={cause.title} width={361.33} height={297} layout="responsive" />
                                    </figure>
                                </div>
                                <div className="causes-body">
                                    <div className="causes-content">
                                        <h3>{cause.title}</h3>
                                        <p>{cause.description}</p>
                                    </div>
                                    <div className="causes-button">
                                        <Link href="/auth/register" className="btn-default">
                                            Become A Volunteer
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section >
    );
};

export default OurCausesSection;
