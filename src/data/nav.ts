type NavData = {
    url: string;
    name: string;
};

// `name` is the i18n key under `nav.*`
export const navData: NavData[] = [
    { url: 'apresentation', name: 'home' },
    { url: 'about', name: 'about' },
    { url: 'experiences', name: 'experience' },
    { url: 'projects', name: 'projects' },
    { url: 'skills', name: 'skills' },
    { url: 'contact', name: 'contact' },
];
