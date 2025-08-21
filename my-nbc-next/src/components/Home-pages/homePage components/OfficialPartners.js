'use client';
import React from 'react';
import Image from 'next/image';

const OfficialPartners = () => {
    return (
        <section className="official-partners">
            <div className="container">
                <div className="partner-logos">
                    <div className="partner-item">
                        <Image src="/images/3.png" alt="Official Partner BBMB" width={200} height={200} />
                        <p className="partner-caption">(Official Partner BBMB)</p>
                    </div>
                    <div className="partner-item">
                        <Image src="/images/2.png" alt="Fit India" width={200} height={200} />
                        <p className="partner-caption">(Fit India)</p>
                    </div>
                    <div className="partner-item">
                        <Image src="/images/4.png" alt="Sports Authority Of India" width={200} height={200} />
                        <p className="partner-caption">(Sports Authority Of India)</p>
                    </div>
                    <div className="partner-item">
                        <Image src="/images/1.png" alt="Punjab Police" width={200} height={200} />
                        <p className="partner-caption">(Punjab Police)</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default OfficialPartners;

