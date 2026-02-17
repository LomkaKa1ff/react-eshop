import React from 'react';
import BazarControlls from './BazarControlls';

const Listing = ({ data, actionText, onAction, variant, isCompact }) => {
    if (isCompact) {
        return (
            <div className="d-flex justify-content-between align-items-center w-100">
                <span className="fw-bold">{data.name}</span>
                <div>
                    <span className="me-3">{data.price} Kč</span>
                    <BazarControlls label={actionText} onBtnClick={() => onAction(data)} variant={variant} />
                </div>
            </div>
        );
    }

    return (
        <div className="card h-100 shadow-sm text-center">
            <div className="card-body">
                <h5 className="card-title">{data.name}</h5>
                <p className="card-text text-muted">{data.price} Kč</p>
                <BazarControlls label={actionText} onBtnClick={() => onAction(data)} variant={variant} />
            </div>
        </div>
    );
};

export default Listing;