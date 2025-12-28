
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

const SEO: React.FC = () => {
    const location = useLocation();
    const path = location.pathname;

    let title = "Eagle Technofab LLP | Heavy Engineering & Material Handling";
    let description = "Professionally managed engineering company specializing in E.O.T Cranes, Electric Wire Rope Hoists, and custom material handling solutions.";

    if (path === '/products') {
        title = "Our Products | E.O.T Cranes, Hoists & Industrial Solutions | Eagle Technofab";
        description = "Explore our range of heavy-duty material handling equipment including E.O.T Cranes up to 400T, Wire Rope Hoists, and custom engineering structures.";
    } else if (path === '/about') {
        title = "About Us | Eagle Technofab LLP | Trusted Since 1974";
        description = "Part of the EAGLE Group, we deliver robust engineering solutions with a focus on safety, performance, and long service life.";
    } else if (path === '/contact') {
        title = "Contact Us | Eagle Technofab LLP | Ahmedabad, India";
        description = "Get in touch for heavy engineering and material handling requirements. Located in Ahmedabad, Gujarat, India.";
    }

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={`https://www.eagletechnofab.com${path}`} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={`https://www.eagletechnofab.com${path}`} />
            <meta property="og:type" content="website" />
        </Helmet>
    );
};

export default SEO;
