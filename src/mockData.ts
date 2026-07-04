import { Member, Project, Event, GalleryItem, Achievement } from './types';

export const INITIAL_MEMBERS: Member[] = [
  {
    id: 'm1',
    name: 'Rtr. Abijithsampathkumar L',
    role: 'President',
    email: 'Abijithsampathkumar@gmail.com',
    phone: '+91 98402 22333',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006318/Abijith_mueb84.jpg',
    department: 'Executive Committee',
    joiningYear: 2022,
    status: 'Active',
    bio: 'Directing the club with dynamic vision, strategic planning, and commitment to the motto "Service & Development" across Nanganallur elite initiatives.',
    rank: 1
  },
  {
    id: 'm2',
    name: 'Rtr. Thanuja C S',
    role: 'Secretary',
    email: 'thanujaacs@gmail.com',
    phone: '+91 98403 33444',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006293/Thanuja_xselye.jpg',
    department: 'Secretariat',
    joiningYear: 2023,
    status: 'Active',
    bio: 'Managing club communications, administrative documentation, meeting agendas, and general correspondence with pristine precision.',
    rank: 2
  },
  {
    id: 'm3',
    name: 'Rtr. Vijay Babu',
    role: 'Vice President',
    email: 'vijaybabud1995@gmail.com',
    phone: '+91 98404 44555',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006305/Vijay_babu_D_md1v8w.jpg',
    department: 'Executive Committee',
    joiningYear: 2022,
    status: 'Active',
    bio: 'Supporting the President in executing policy decisions, aligning all operational committees, and ensuring seamless functional workflow.',
    rank: 3
  },
  {
    id: 'm4',
    name: 'Rtr. Achudhan S',
    role: 'Joint Secretary',
    email: 'srinivasanachudhan@gmail.com',
    phone: '+91 98405 55666',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006318/Achudhan_S_tthbjv.jpg',
    department: 'Secretariat',
    joiningYear: 2023,
    status: 'Active',
    bio: 'A kind-hearted volunteer who values leadership, helping others, and continuous personal growth through learning and communication.',
    rank: 4
  },
  {
    id: 'm5',
    name: 'Rtr. Rohith Priyan D P',
    role: 'IPP/ Chief Sergeant at Arms',
    email: 'rtr.rohithpriyan@gmail.com',
    phone: '+91 98401 11222',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006296/Rohitpriyan_zrad6n.jpg',
    department: 'Executive Committee',
    joiningYear: 2022,
    status: 'Active',
    bio: 'Dedicated immediate past president and Chief Sergeant at Arms, steering the transition, maintaining absolute decorum, and mentoring the current executive board.',
    rank: 5
  },
  {
    id: 'm6',
    name: 'Rtr. Suryaraj S',
    role: 'Treasurer',
    email: 'suryarp1580@gmail.com',
    phone: '+91 98413 44556',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006293/Suryaraj_wbjjqm.png',
    department: 'Finance & Treasury',
    joiningYear: 2023,
    status: 'Active',
    bio: 'Overseeing financial transactions, managing club accounts, budgeting, and ensuring complete monetary transparency.',
    rank: 6
  },
  {
    id: 'm7',
    name: 'Rtr. Suresh P',
    role: 'Avenue Mentor',
    email: 'rtrsureshec@gmail.com',
    phone: '+91 98406 66777',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006294/Suresh_afvbqq.jpg',
    department: 'Executive Committee',
    joiningYear: 2021,
    status: 'Active',
    bio: 'Guiding the various avenues of service and development, sharing rich Rotaract expertise to maximize project impact.',
    rank: 7
  },
  {
    id: 'm8',
    name: 'Rtr. Raghul Rao A',
    role: 'Chief Public Relation Officer',
    email: 'raorahul4884@gmail.com',
    phone: '+91 98410 11223',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006311/Raghul_qvzknu.jpg',
    department: 'Public Relations',
    joiningYear: 2023,
    status: 'Active',
    bio: 'An energetic team player who enjoys fitness, friendship, and leading with confidence while adapting to every challenge.',
    rank: 8
  },
  {
    id: 'm9',
    name: 'Rtr. Lakshmanan K',
    role: 'Community Service Director',
    email: 'klakshmanan736@gmail.com',
    phone: '+91 98420 11223',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006299/Lakshmanan_wpbzoh.jpg',
    department: 'Avenues of Service',
    joiningYear: 2023,
    status: 'Active',
    bio: 'A passionate full-stack developer and community leader who believes in collaboration, innovation, and lifelong learning.',
    rank: 9
  },
  {
    id: 'm10',
    name: 'Rtr. Ashvin P',
    role: 'Club Service Director',
    email: 'pa459428@gmail.com',
    phone: '+91 98414 55667',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006308/Ashvin_mwcuxk.jpg',
    department: 'Avenues of Service',
    joiningYear: 2023,
    status: 'Active',
    bio: 'A friendly and supportive individual who enjoys connecting with people while embracing teamwork and lifelong learning.',
    rank: 10
  },
  {
    id: 'm11',
    name: 'Rtr. Rajesh S',
    role: 'Professional Service Director',
    email: 'rmksraj@gmail.com',
    phone: '+91 98418 99001',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006296/Rajesh_jxzeqb.jpg',
    department: 'Professional Development',
    joiningYear: 2023,
    status: 'Active',
    bio: 'Arranging expert vocational talks, soft skill development training, and career counseling expos for local college graduates.',
    rank: 11
  },
  {
    id: 'm12',
    name: 'Rtr. Dhanush',
    role: 'International Service Director',
    email: 'dhanush613161@gmail.com',
    phone: '+91 98416 77889',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006749/copy_of_dhanush_drake_iuncon.jpg',
    department: 'Avenues of Service',
    joiningYear: 2023,
    status: 'Active',
    bio: 'A confident leader who loves creating memories, embracing challenges, and motivating others through action and determination.',
    rank: 12
  },
  {
    id: 'm13',
    name: 'Rtr. Dhanush M',
    role: 'Chief Editorial Board',
    email: 'dhanushmdhanush43@gmail.com',
    phone: '+91 98422 33445',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006315/M_dqbxci.png',
    department: 'Editorial Board',
    joiningYear: 2023,
    status: 'Active',
    bio: 'A creative communicator who combines teamwork, curiosity, and positivity to inspire those around him.',
    rank: 13
  },
  {
    id: 'm14',
    name: 'Rtr. Mukesh',
    role: 'Employment Cell Head',
    email: 'mukesh.jobs@gmail.com',
    phone: '+91 98424 55667',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006300/Mukesh_Kumar_lxx56w.jpg',
    department: 'Vocational Service',
    joiningYear: 2023,
    status: 'Active',
    bio: 'Leading vocational training and the professional job placement initiative matching local candidates with employer demands.',
    rank: 14
  },
  {
    id: 'm15',
    name: 'Rtr. Kishanth M',
    role: 'Deputy Sergeant at Arms',
    email: 'Mkishanth63@gmail.com',
    phone: '+91 98408 88999',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006306/Kishanth_gx9thl.jpg',
    department: 'Sergeant at Arms',
    joiningYear: 2024,
    status: 'Active',
    bio: 'A service-oriented leader with strong listening skills, technical knowledge, and a passion for making a positive difference.',
    rank: 15
  },
  {
    id: 'm16',
    name: 'Rtr. Nethra',
    role: 'Deputy Public Relation Officer',
    email: 'nsnethu03@gmail.com',
    phone: '+91 98411 22334',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006297/Nethra_sjzrbv.jpg',
    department: 'Public Relations',
    joiningYear: 2024,
    status: 'Active',
    bio: 'A creative content creator who spreads positivity through communication, creativity, and meaningful connections.',
    rank: 16
  },
  {
    id: 'm17',
    name: 'Rtr. Monic Sharon',
    role: 'Deputy Community Director',
    email: 'monicsharon@gmail.com',
    phone: '+91 98421 22334',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006305/Monic_Sharon_hnf9w0.png',
    department: 'Avenues of Service',
    joiningYear: 2023,
    status: 'Active',
    bio: 'Assisting in the execution of on-ground service projects and mobilizing community resources efficiently.',
    rank: 17
  },
  {
    id: 'm18',
    name: 'Rtr. Madhan Raj R',
    role: 'Deputy Club Service Director',
    email: 'rtrmadhanraj@gmail.com',
    phone: '+91 98415 66778',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006302/Madhan_raj_oxlfw1.jpg',
    department: 'Avenues of Service',
    joiningYear: 2024,
    status: 'Active',
    bio: 'A dependable leader known for his adaptability, team spirit, and commitment to serving the community. Well tatent Guy.',
    rank: 18
  },
  {
    id: 'm19',
    name: 'Rtr. Sudharshan',
    role: 'Deputy Professional Director',
    email: 'sudharshandpks343@gmail.com',
    phone: '+91 98419 00112',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783007164/Screenshot_2026-07-02_211626_jma0aq.png',
    department: 'Professional Development',
    joiningYear: 2024,
    status: 'Active',
    bio: 'A creative technologist passionate about game development, innovation, and making a positive impact through his skills.',
    rank: 19
  },
  {
    id: 'm20',
    name: 'Rtr. Adithya Kumar S',
    role: 'Deputy International Service Director',
    email: 'adithyakumar1948@gmail.com',
    phone: '+91 98417 88990',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006314/Adithya_lhtwkf.jpg',
    department: 'Avenues of Service',
    joiningYear: 2024,
    status: 'Active',
    bio: 'Coordinating international communication, representing the club at youth exchange forums, and driving global awareness.',
    rank: 20
  },
  {
    id: 'm21',
    name: 'Rtr. Sarath',
    role: 'Deputy Editorial Board',
    email: 'sarathkumar3136@gmail.com',
    phone: '+91 98423 44556',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006295/Sarath_Kumar_iiokpy.heic',
    department: 'Editorial Board',
    joiningYear: 2024,
    status: 'Active',
    bio: 'A creative editor and gaming enthusiast who believes in staying authentic while constantly improving his craft.',
    rank: 21
  },
  {
    id: 'm22',
    name: 'Rtr. Kishorekumar L',
    role: 'Employment Cell Team',
    email: 'l.kishorekumar337@gmail.com',
    phone: '+91 98425 66778',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006303/Kishore_kumar_vft9h8.jpg',
    department: 'Vocational Service',
    joiningYear: 2024,
    status: 'Active',
    bio: 'Managing candidate listings, verifying vacancy applications, and arranging mock interviews for students.',
    rank: 22
  },
  {
    id: 'm23',
    name: 'Rtr. Gokulnath M',
    role: 'Associate Sergeant at Arms',
    email: 'rtrgokulnathm@gmail.com',
    phone: '+91 98409 99000',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006303/Gokulnath_cselae.jpg',
    department: 'Sergeant at Arms',
    joiningYear: 2024,
    status: 'Active',
    bio: 'Supporting SAA team operations and managing attendee logs during physical and digital club assemblies.',
    rank: 23
  },
  {
    id: 'm24',
    name: 'Rtr. Yuvan Prakash V',
    role: 'Associate Public Relation Officer',
    email: 'yuvanprakash560@gmail.com',
    phone: '+91 98412 33445',
    avatarUrl: 'https://res.cloudinary.com/oomxhs6j/image/upload/v1783006295/Yuvan_Prakash_tw5suy.png',
    department: 'Public Relations',
    joiningYear: 2024,
    status: 'Active',
    bio: 'A logical thinker driven by curiosity, problem-solving, and the pursuit of continuous self-improvement.',
    rank: 24
  },
  {
    id: 'm25',
    name: 'Rtr. Sivanesh',
    role: 'Associate Editorial Board',
    email: 'ssivanesh544@gmail.com',
    phone: '+91 98400 11223',
    avatarUrl: 'https://res.cloudinary.com/dcusnmdqi/image/upload/v1783003765/WhatsApp_Image_2026-05-23_at_8.21.55_PM_ogayxs.jpg',
    department: 'Editorial Board',
    joiningYear: 2024,
    status: 'Active',
    bio: 'A passionate learner and aspiring entrepreneur dedicated to community service, leadership, and creating meaningful impact through innovation and teamwork.',
    rank: 25
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Project Vidya: School Renovation',
    description: 'A comprehensive infrastructure uplift of the Nanganallur Municipal School, providing clean drinking water, modern desks, blackboards, and vibrant educational wall murals.',
    category: 'Community Service',
    status: 'Completed',
    date: '2026-04-12',
    coverImage: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=800',
    content: 'Our flagship service project of the year! Over 30 members volunteered during weekends to repaint classrooms, restore toilets, install water purification systems, and decorate walls with educational diagrams. This project directly benefits over 450 underprivileged students in the Nanganallur neighborhood.',
    budget: 45000,
    volunteerCount: 35,
    impact: '450+ Underprivileged Students Benefited'
  },
  {
    id: 'p2',
    title: 'Elite Blood Donation Camp',
    description: 'An emergency blood donation drive organized in association with the Government General Hospital to address critical shortages of rare blood groups.',
    category: 'Community Service',
    status: 'Completed',
    date: '2026-05-20',
    coverImage: 'https://images.unsplash.com/photo-1615461066841-6116ecdccd04?auto=format&fit=crop&q=80&w=800',
    content: 'Organized at the Nanganallur Community Hall, this camp witnessed tremendous local participation. We collected more than 150 units of blood and conducted free blood group testing for all visitors, spreading awareness on continuous wellness.',
    budget: 12000,
    volunteerCount: 20,
    impact: '150+ Units Collected, Saving Lives'
  },
  {
    id: 'p3',
    title: 'Green Canopy Tree Plantation',
    description: 'An eco-initiative to plant and nurture native saplings across Nanganallur parks and roadsides, promoting sustainable bio-diversity and urban shade.',
    category: 'Community Service',
    status: 'Ongoing',
    date: '2026-06-05',
    coverImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=800',
    content: 'To celebrate World Environment Day, RC Nanganallur Elite launched the Green Canopy Initiative. We have committed to planting and geo-tagging 500 indigenous tree saplings (such as Neem, Pongamia, and Gulmohar) and maintaining them with local resident participation.',
    budget: 8000,
    volunteerCount: 25,
    impact: '500 Native Saplings Planted & Geotagged'
  },
  {
    id: 'p4',
    title: 'Youth Leadership & Career Expo',
    description: 'A career coaching and placement preparedness workshop for government college graduates to boost vocational opportunities.',
    category: 'Professional Development',
    status: 'Upcoming',
    date: '2026-07-15',
    coverImage: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800',
    content: 'This upcoming elite initiative will bring corporate HR experts, resume-building trainers, and mock-interview paneleers together to prepare local graduates for modern corporate hiring, aligning with our Development moto.',
    budget: 15000,
    volunteerCount: 18,
    impact: 'Targeting 200+ Graduating Students'
  }
];

export const INITIAL_EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'RCNE Annual General Installation',
    description: 'The formal induction ceremony of the President, Office Bearers, and Board of Directors for the Rotaract Club of Nanganallur Elite.',
    date: '2026-07-01',
    startTime: '10:00',
    endTime: '13:00',
    location: 'Elite Banquet Hall, Nanganallur, Chennai',
    category: 'Club Service',
    coverImage: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800',
    registeredCount: 120
  },
  {
    id: 'e2',
    title: 'Digital Literacy for Seniors',
    description: 'A practical, hands-on workshop teaching elderly residents how to safely use mobile banking, pay utility bills online, and avoid digital frauds.',
    date: '2026-07-10',
    startTime: '16:00',
    endTime: '18:30',
    location: 'Nanganallur Welfare Association Hall',
    category: 'Vocational Service',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800',
    registeredCount: 45
  },
  {
    id: 'e3',
    title: 'Rotaract District Seminar: Ignite',
    description: 'A multi-club gathering bringing young leaders together to brainstorm on large-scale community initiatives and environmental sustainability.',
    date: '2026-07-25',
    startTime: '09:00',
    endTime: '17:00',
    location: 'Rotary Club Central Auditorium, Chennai',
    category: 'Professional Development',
    coverImage: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800',
    registeredCount: 350
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: ' Vidya School Restoration Day 1',
    albumName: 'Project Vidya',
    imageUrl: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=800',
    caption: 'Volunteers and students posing during class repainting work.',
    createdAt: '2026-04-11T12:00:00Z'
  },
  {
    id: 'g2',
    title: 'Inauguration Ribbon Cutting',
    albumName: 'Project Vidya',
    imageUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800',
    caption: 'Headmistress cutting the ribbon for the renovated school building.',
    createdAt: '2026-04-12T10:30:00Z'
  },
  {
    id: 'g3',
    title: 'Young Donors at the Blood Drive',
    albumName: 'Blood Donation Camp',
    imageUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&q=80&w=800',
    caption: 'Elite youth actively stepping forward to donate blood.',
    createdAt: '2026-05-20T11:15:00Z'
  },
  {
    id: 'g4',
    title: 'Sapling Plantation Group Shot',
    albumName: 'Green Canopy',
    imageUrl: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800',
    caption: 'Volunteers smiling with fresh saplings ready for planting.',
    createdAt: '2026-06-05T09:00:00Z'
  },
  {
    id: 'g5',
    title: 'Club Installation Group Photo',
    albumName: 'Installation 2026',
    imageUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=800',
    caption: 'The newly elected Board of Directors for Nanganallur Elite.',
    createdAt: '2026-07-01T13:30:00Z'
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'a1',
    title: 'Best Elite Club of Chennai (District 3234)',
    description: 'Awarded for overall excellence in community service, membership development, and digital public relations across Chennai Rotaract clubs.',
    date: '2026-05-15',
    category: 'District Award',
    badgeIcon: 'Trophy',
    rank: 1
  },
  {
    id: 'a2',
    title: 'Outstanding Community Service Project: Vidya',
    description: 'Recognized by Rotary Club of Nanganallur Elite for high-impact school renovation and sustainable safe-water infrastructure implementation.',
    date: '2026-04-20',
    category: 'Project Award',
    badgeIcon: 'Award',
    rank: 2
  },
  {
    id: 'a3',
    title: 'Elite Club Growth Milestone',
    description: 'Celebrated for onboarding 25+ young, highly motivated community workers in a single calendar year, boosting local developmental capabilities.',
    date: '2026-06-10',
    category: 'Membership Milestone',
    badgeIcon: 'Star',
    rank: 3
  }
];
