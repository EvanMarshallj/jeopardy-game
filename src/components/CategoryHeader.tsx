import React from 'react';
import './CategoryHeader.css';

interface Props {
    name: string;
}

const CategoryHeader: React.FC<Props> = ({ name }) => {
    return (
        <div className="category-header glass-panel">
            <h2>{name}</h2>
        </div>
    );
};

export default CategoryHeader;
