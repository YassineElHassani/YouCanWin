import React from 'react';
import Stats from './Stats';
import Pricing from './Pricing';
import Catalog from './Catalog';

const StatsPricingCatalog: React.FC = () => {
  return (
    <div className="bg-linear-to-b from-white to-gray-100">
      <Stats />
      <Pricing />
      <Catalog />
    </div>
  );
};

export default StatsPricingCatalog;
