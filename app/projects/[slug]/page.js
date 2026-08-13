import { notFound } from 'next/navigation';
import ProjectDetail from '@/components/ProjectDetail';
import { getProjectBySlug, projects } from '@/data/projects';

export function generateStaticParams() {
    return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) return {};

    const title = `${project.name} | Plots in ${project.location} | 10KPlots`;
    const description = `${project.name} in ${project.location}. View project status, price, approvals, location, gallery, and contact 10KPlots on WhatsApp.`;
    return {
        title,
        description,
        alternates: { canonical: `/projects/${project.slug}` },
        openGraph: { title, description, url: `/projects/${project.slug}`, images: [{ url: project.image, alt: project.name }], type: 'website' },
        twitter: { card: 'summary_large_image', title, description, images: [project.image] },
    };
}

export default async function ProjectPage({ params }) {
    const { slug } = await params;
    const project = getProjectBySlug(slug);
    if (!project) notFound();
    return <ProjectDetail project={project} />;
}
