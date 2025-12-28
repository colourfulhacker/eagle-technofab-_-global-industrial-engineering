
// Fix: Added missing React import to resolve 'Cannot find namespace React' error
import React from 'react';

export interface Product {
  id: string;
  title: string;
  description: string;
  specs: string[];
  imageUrl: string;
  category: 'cranes' | 'hoists' | 'conveyors' | 'engineering';
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}
