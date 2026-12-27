const site = {
    company: "10KPlots",
    phone: "9966278884",
    whatsapp: "919966278884",
    tagline: "Invest in Land. Invest in Life.",
    email: "info@10kplots.com",
    logo: "/logo.png",
    website: "www.10kplots.com",
    logoAlt: "10KPlots - Premium Residential Layouts",

    menuItems: [
        { label: "Home", id: "home" },
        { label: "Project", id: "project" },
        { label: "Master Plan", id: "master-plan" },
        { label: "Gallery", id: "gallery" },
        { label: "Location", id: "location" },
        { label: "Contact", id: "contact" },
    ],

    get whatsappUrl() {
        return `https://wa.me/${this.whatsapp}`;
    },
};

export default site;
