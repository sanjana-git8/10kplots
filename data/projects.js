export const projects = [
    {
        slug: 'snycon-green-woods',
        name: 'Snycon Green Woods',
        type: 'Premium Residential Villa Plots',
        location: 'Kolar Highway, Thoranahalli',
        searchLocation: 'Kolar',
        status: 'UPCOMING',
        registration: 'Contact for details',
        rera: 'PRMKARERA1250304PR270526008688',
        approvals: 'KUDA Approved | A-Khata | Major Bank Approvals',
        image: '/Snycon_Green_Woods/Snycon_Green_Woods.jpeg',
        description: 'A premium residential villa plot development surrounded by greenery on Kolar Highway.',
        fullDescription: 'Discover Snycon Green Woods — premium residential villa plots in Thoranahalli, located on Kolar Highway.',
        highlights: [
            '10-Acre Approved Layout',
            'KUDA Approved'
        ],
        detailHighlights: [
            '10-Acre Approved Layout',
            'KUDA Approved',
            'A-Khata',
            'Major Bank Approvals',
            'Premium Residential Villa Plots'
        ],
        plotSizes: ['30 × 40', '40 × 40', '50 × 30', 'Odd Sites'],
        amenities: [
            'Table Tennis', 'Party Hall Space', 'RCC Roads', 'Parks', 'Sports Facilities',
            'Sewage Treatment Plant', 'Entry Gate with Security Cabin', 'Underground Electrical Cabling',
            "Children's Play Area", 'Senior Citizens Park', 'Sewage Connection', 'Kerbs & Walkway',
            'Avenue Plantation', 'Half Basketball Court', 'Piped Water Supply', 'Pedestrian Path'
        ],
        gallery: [
            { id: 1, url: '/Snycon_Green_Woods/Snycon_Green_Woods.jpeg', title: 'Snycon Green Woods' }
        ],
        masterPlanImage: '/Snycon_Green_Woods/Snycon_green_woods_layoutplan.jpg',
        mapLink: 'https://www.google.com/maps/place/SNYCON+GREEN+WOODS/@13.102256,77.9127874,17z/data=!3m1!4b1!4m6!3m5!1s0x3bade309d337f4d5:0xf59bcbdd19085383!8m2!3d13.102256!4d77.9153623!16s%2Fg%2F11vwnkr0qv?entry=ttu',
        mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.1!2d77.9127874!3d13.102256!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bade309d337f4d5%3A0xf59bcbdd19085383!2sSNYCON%20GREEN%20WOODS!5e0!3m2!1sen!2sin!4v1720000000000!5m2!1sen!2sin',
        locationDescription: 'Located on Kolar Highway in Thoranahalli, with easy access to nearby schools, industrial hubs, and highways.',
        landmarks: [
            { name: 'Sharanya Narayani International School', distance: '5 mins' },
            { name: 'PVR Orion Uptown Mall', distance: '20 mins' },
            { name: 'Bangalore Chennai Expressway (NE-7)', distance: '10 mins' },
            { name: 'National Highway 75', distance: '10 mins' },
            { name: 'Bangalore Airport (KIAL)', distance: '40 mins' },
            { name: 'Volvo Factory', distance: '10 mins' },
            { name: 'STRR Connectivity', distance: '15 mins' },
            { name: 'Vellore Institute of Technology (140 Acres)', distance: '10 mins' },
            { name: 'KR Puram Railway Station', distance: '25 mins' },
            { name: 'Narasapura Industrial Corridor', distance: '10 mins' },
            { name: 'MVJ Medical College & Hospitals', distance: '15 mins' },
            { name: 'Garden City Medical College (110 Acres)', distance: '10 mins' },
            { name: 'Malur Industrial Estate', distance: '15 mins' },
            { name: 'Hoskote Toll Plaza', distance: '20 mins' },
            { name: 'Ascendas Logistics Park (300+ Acres)', distance: '5 mins' }
        ],
        whatsappMessage: `Hi, I'm interested in Snycon Green Woods from 10KPlots. Please share more details about the project.`,
    }
];

export const getProjectBySlug = (slug) => projects.find((project) => project.slug === slug);
