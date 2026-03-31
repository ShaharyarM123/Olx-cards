import React from 'react';
import './Card.css';

const Card = ({
    imageUrl,
    price,
    title,
    subtitle,
    location,
    timeago,
    banner,
    financing,
}) => {
    return (
        <div className="card">
            {/* Changed to card-image-container to match your CSS */}
            <div className="card-image-container">
                <img src={imageUrl} alt={title} className="card-image" />

                {banner && <div className='card-banner'>{banner}</div>}

                <button className="card-heart">♡</button>

                {financing && (
                    <>
                        <div className='card-finance card-finance-left'>
                            Advance <span style={{ color: '#ef4444' }}>{financing.advance}</span>
                        </div>

                        <div className="card-finance card-finance-right">
                            Monthly <span style={{ color: '#10b981' }}>{financing.monthly}</span>
                        </div>

                        <button className='card-order-btn'>ORDER NOW!</button>
                    </>
                )}
            </div>

            <div className="card-body">
                {/* Fixed class names: no extra spaces or double dashes */}
                <div className='card-price'>{price}</div>
                <h3 className='card-title'>{title}</h3>
                <p className='card-subtitle'>{subtitle}</p>
                <p className='card-location'>{location}</p>
                <p className='card-time'>{timeago}</p>
            </div>
        </div>
    );
};

export default Card;