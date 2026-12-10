import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
    storage: process.env.NODE_ENV === 'production' && process.env.KEYSTATIC_GITHUB_CLIENT_ID
        ? {
            kind: 'github',
            repo: {
                owner: 'alizul01',
                name: 'ariverse-studio',
            },
        }
        : {
            kind: 'local',
        },
    collections: {
        games: collection({
            label: 'Games',
            slugField: 'title',
            path: 'src/content/games/*',
            format: { data: 'json' },
            schema: {
                title: fields.slug({ name: { label: 'Title' } }),
                description: fields.text({ label: 'Description', multiline: true }),
                coverImage: fields.image({
                    label: 'Cover Image',
                    directory: 'public/images/games',
                    publicPath: '/images/games/',
                }),
                platforms: fields.multiselect({
                    label: 'Platforms',
                    options: [
                        { label: 'PC', value: 'PC' },
                        { label: 'PS5', value: 'PS5' },
                        { label: 'Switch', value: 'Switch' },
                        { label: 'Xbox', value: 'Xbox' },
                        { label: 'Android', value: 'Android' },
                        { label: 'Web', value: 'Web' },
                        { label: 'iOS', value: 'iOS' },
                    ],
                }),
                engine: fields.select({
                    label: 'Engine / Tech Stack',
                    options: [
                        { label: 'Unreal Engine 5', value: 'Unreal Engine 5' },
                        { label: 'Unity', value: 'Unity' },
                        { label: 'Godot', value: 'Godot' },
                        { label: 'Next.js', value: 'Next.js' },
                        { label: 'React', value: 'React' },
                        { label: 'Laravel', value: 'Laravel' },
                        { label: 'Custom', value: 'Custom' },
                    ],
                    defaultValue: 'Unreal Engine 5',
                }),
                genre: fields.text({ label: 'Genre', defaultValue: 'Interactive Experience' }),
                language: fields.select({
                    label: 'Primary Content Language',
                    options: [
                        { label: 'English', value: 'en' },
                        { label: 'Bahasa Indonesia', value: 'id' },
                        { label: 'Bilingual', value: 'bilingual' },
                    ],
                    defaultValue: 'en',
                }),
                status: fields.select({
                    label: 'Development Status',
                    options: [
                        { label: 'In Development', value: 'in-development' },
                        { label: 'Coming Soon', value: 'coming-soon' },
                        { label: 'Released', value: 'released' },
                        { label: 'Early Access', value: 'early-access' },
                    ],
                    defaultValue: 'in-development',
                }),
                projectType: fields.select({
                    label: 'Project Type',
                    options: [
                        { label: 'Game', value: 'game' },
                        { label: 'Client & Community Work', value: 'client-work' },
                        { label: 'Studio Tool', value: 'studio-tool' },
                    ],
                    defaultValue: 'game',
                }),
                isFeatured: fields.checkbox({ label: 'Featured on Homepage', defaultValue: false }),
                releaseDate: fields.date({ label: 'Release Date' }),
                websiteUrl: fields.text({ label: 'Live / Website URL', defaultValue: '' }),
                wishlistUrl: fields.text({ label: 'Wishlist URL', defaultValue: '' }),
                demoUrl: fields.text({ label: 'Demo URL', defaultValue: '' }),
                downloadUrl: fields.text({ label: 'Download / Store URL', defaultValue: '' }),
                content: fields.document({
                    label: 'Content',
                    formatting: true,
                    dividers: true,
                    links: true,
                    images: {
                        directory: 'public/images/games',
                        publicPath: '/images/games/',
                    },
                }),
            },
        }),
        posts: collection({
            label: 'Posts',
            slugField: 'title',
            path: 'src/content/posts/*',
            format: { contentField: 'content' },
            schema: {
                title: fields.slug({ name: { label: 'Title' } }),
                publishedDate: fields.date({ label: 'Published Date' }),
                coverImage: fields.image({
                    label: 'Cover Image',
                    directory: 'public/images/posts',
                    publicPath: '/images/posts/',
                }),
                excerpt: fields.text({ label: 'Excerpt', multiline: true }),
                category: fields.text({ label: 'Category', defaultValue: 'Devlog' }),
                readTime: fields.text({ label: 'Read Time', defaultValue: '5 min read' }),
                authorName: fields.text({ label: 'Author Name', defaultValue: 'Ariverse Team' }),
                authorRole: fields.text({ label: 'Author Role', defaultValue: 'Editor' }),
                featured: fields.checkbox({ label: 'Featured', defaultValue: false }),
                content: fields.document({
                    label: 'Content',
                    formatting: true,
                    dividers: true,
                    links: true,
                    images: {
                        directory: 'public/images/posts',
                        publicPath: '/images/posts/',
                    },
                }),
            },
        }),
        careers: collection({
            label: 'Careers',
            slugField: 'title',
            path: 'src/content/careers/*',
            format: { data: 'json' },
            schema: {
                title: fields.slug({ name: { label: 'Title' } }),
                department: fields.select({
                    label: 'Department',
                    options: [
                        { label: 'Engineering', value: 'Engineering' },
                        { label: 'Design', value: 'Design' },
                        { label: 'Art', value: 'Art' },
                        { label: 'Production', value: 'Production' },
                        { label: 'Marketing', value: 'Marketing' },
                        { label: 'Operations', value: 'Operations' },
                        { label: 'Other', value: 'Other' },
                    ],
                    defaultValue: 'Engineering',
                }),
                location: fields.text({ label: 'Location', defaultValue: 'Remote, Earth' }),
                type: fields.select({
                    label: 'Type',
                    options: [
                        { label: 'Full-time', value: 'Full-time' },
                        { label: 'Contract', value: 'Contract' },
                        { label: 'Part-time', value: 'Part-time' },
                        { label: 'Freelance', value: 'Freelance' },
                    ],
                    defaultValue: 'Full-time',
                }),
                experience: fields.select({
                    label: 'Experience Level',
                    options: [
                        { label: 'Junior', value: 'Junior' },
                        { label: 'Mid-Level', value: 'Mid-Level' },
                        { label: 'Senior', value: 'Senior' },
                        { label: 'Lead', value: 'Lead' },
                        { label: 'Director', value: 'Director' },
                    ],
                    defaultValue: 'Senior',
                }),
                status: fields.select({
                    label: 'Status',
                    options: [
                        { label: 'Active', value: 'Active' },
                        { label: 'Inactive', value: 'Inactive' },
                    ],
                    defaultValue: 'Active',
                }),
                content: fields.document({
                    label: 'Job Description',
                    formatting: true,
                    dividers: true,
                    links: true,
                    images: {
                        directory: 'public/images/careers',
                        publicPath: '/images/careers/',
                    },
                }),
            },
        }),
        press: collection({
            label: 'Press Coverage',
            slugField: 'outlet',
            path: 'src/content/press/*',
            format: { data: 'json' },
            schema: {
                outlet: fields.slug({ name: { label: 'Outlet' } }),
                title: fields.text({ label: 'Title' }),
                quote: fields.text({ label: 'Quote', multiline: true }),
                screenshot: fields.image({
                    label: 'Screenshot',
                    directory: 'public/images/press',
                    publicPath: '/images/press/',
                }),
                link: fields.text({ label: 'Link' }),
                date: fields.date({ label: 'Date' }),
                isFeatured: fields.checkbox({ label: 'Featured', defaultValue: false }),
            },
        }),
        services: collection({
            label: 'Services',
            slugField: 'title',
            path: 'src/content/services/*',
            format: { data: 'json' },
            schema: {
                title: fields.slug({ name: { label: 'Title' } }),
                order: fields.integer({ label: 'Order', defaultValue: 99, validation: { isRequired: true } }),
                description: fields.text({ label: 'Short Description', multiline: true }),
                image: fields.image({
                    label: 'Cover Image',
                    directory: 'public/images/services',
                    publicPath: '/images/services/',
                }),
                icon: fields.select({
                    label: 'Icon',
                    options: [
                        { label: 'Rocket (Game Dev)', value: 'rocket' },
                        { label: 'Globe (XR)', value: 'globe' },
                        { label: 'Academic Cap (Learning)', value: 'academic' },
                        { label: 'Variable (Gamification)', value: 'variable' },
                        { label: 'Paint Brush (Art)', value: 'paint' },
                        { label: 'CPU Chip', value: 'cpu' },
                    ],
                    defaultValue: 'cpu',
                }),
                capabilities: fields.array(
                    fields.text({ label: 'Capability' }),
                    { label: 'Capabilities', itemLabel: props => props.value }
                ),
                content: fields.document({
                    label: 'Content',
                    formatting: true,
                    dividers: true,
                    links: true,
                    images: {
                        directory: 'public/images/services',
                        publicPath: '/images/services/',
                    },
                }),
            },
        }),
        crew: collection({
            label: 'Crew',
            slugField: 'name',
            path: 'src/content/crew/*',
            format: { data: 'json' },
            schema: {
                name: fields.slug({ name: { label: 'Name' } }),
                order: fields.integer({ label: 'Order', defaultValue: 99, validation: { isRequired: true } }),
                role: fields.text({ label: 'Jabatan' }),
                photo: fields.image({
                    label: 'Foto',
                    directory: 'public/images/crew',
                    publicPath: '/images/crew/',
                }),
            },
        }),
    },
    singletons: {
        homepage: singleton({
            label: 'Homepage',
            path: 'src/content/homepage',
            format: { data: 'json' },
            schema: {
                companyProfileVideoUrl: fields.text({
                    label: 'Company Profile Video (YouTube URL)',
                    description: 'Leave empty to show the "Video Coming Soon" frame.',
                    defaultValue: '',
                }),
            },
        }),
        presskit: singleton({
            label: 'Presskit',
            path: 'src/content/presskit',
            format: { data: 'json' },
            schema: {
                driveUrl: fields.text({ label: 'Presskit Folder URL (Google Drive)' }),
                foundingDate: fields.text({ label: 'Founded' }),
                location: fields.text({ label: 'Location' }),
                teamSize: fields.text({ label: 'Team Size' }),
                founder: fields.text({ label: 'Founder' }),
                mission: fields.text({ label: 'Mission', multiline: true }),
                activeProjects: fields.array(
                    fields.text({ label: 'Project' }),
                    { label: 'Active Projects', itemLabel: props => props.value }
                ),
                techStack: fields.array(
                    fields.text({ label: 'Technology' }),
                    { label: 'Tech Stack', itemLabel: props => props.value }
                ),
                assets: fields.array(
                    fields.object({
                        title: fields.text({ label: 'Title' }),
                        description: fields.text({ label: 'Description', multiline: true }),
                        thumbnail: fields.text({ label: 'Thumbnail Path', description: 'Path under /public, e.g. /images/logo.png' }),
                        downloadUrl: fields.text({ label: 'Download URL', description: 'Direct asset link or public source page. Leave empty to hide the asset button.' }),
                        type: fields.select({
                            label: 'Type',
                            options: [
                                { label: 'Logo', value: 'Logo' },
                                { label: 'Screenshot', value: 'Screenshot' },
                                { label: 'Video', value: 'Video' },
                                { label: 'Document', value: 'Document' },
                            ],
                            defaultValue: 'Screenshot',
                        }),
                        fileSize: fields.text({ label: 'File Size' }),
                    }),
                    { label: 'Press Assets', itemLabel: props => props.fields.title.value }
                ),
            },
        }),
        technologies: singleton({
            label: 'Tech & Platforms',
            path: 'src/content/technologies',
            format: { data: 'json' },
            schema: {
                items: fields.array(
                    fields.object({
                        name: fields.text({ label: 'Name' }),
                        category: fields.select({
                            label: 'Category',
                            options: [
                                { label: 'Engine', value: 'Engine' },
                                { label: 'Platform', value: 'Platform' },
                                { label: 'Tool', value: 'Tool' },
                            ],
                            defaultValue: 'Tool',
                        }),
                        comingSoon: fields.checkbox({ label: 'Coming Soon', defaultValue: false }),
                    }),
                    { label: 'Items', itemLabel: props => props.fields.name.value }
                ),
            },
        }),
    },
});
