import { projectData } from './projectData';

const serenity = projectData.featuredProject;

export const projects = [
    {
        slug: 'snycon-united-serenity',
        name: serenity.title,
        location: 'Hoskote – Malur Highway',
        status: 'Ongoing',
        price: '₹2,890 / sq.ft.',
        registration: 'Ready for Registration',
        rera: projectData.reraNumber,
        approvals: serenity.approvals,
        image: serenity.coverImage,
        description: 'A planned plotted development with wide roads, useful amenities, and clear project information.',
        fullDescription: serenity.description,
        plotSizes: 'Please contact us for available plot sizes',
        amenities: ['Wide internal roads', 'Water infrastructure', 'Green spaces', 'Community amenities'],
        gallery: projectData.gallery,
        masterPlanImage: serenity.masterPlanImage,
        mapLink: projectData.location.mapLink,
        mapEmbedUrl: projectData.location.mapEmbedUrl,
        landmarks: projectData.location.hubs,
        whatsappMessage: `Hi, I'm interested in ${serenity.title} from 10KPlots. Please share more details, pricing, availability and the brochure.`,
    },
];

export const getProjectBySlug = (slug) => projects.find((project) => project.slug === slug);
