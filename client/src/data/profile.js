// Data pribadi: cukup ubah file ini untuk mengganti isi Hero, Tentang, Kontak, Footer, dan meta SEO
export const profile = {
  name: 'M. Fardian Bilqisthi',
  shortName: 'F',
  siteTitle: 'sofarsogood', // judul di tab browser
  greeting: "Hello, I'm Fardian", // judul besar di Hero
  initials: 'MF',
  role: 'Full Stack JavaScript Developer',
  pitch:
    'I build end-to-end web applications with JavaScript, from REST APIs and PostgreSQL databases to React clients, including AI integrations, real-time features, and online payments.',
  location: 'Jakarta, Indonesia',
  email: 'fardianbill@gmail.com',
  cvUrl: '/cv.pdf',
  cvFileName: 'CV_M_Fardian_Bilqisthi.pdf', // nama file saat diunduh
  photo: '/images/profile.webp',
  photoAlt: 'A man in a white tank top listening to music on a bus at sunset', // deskripsi foto untuk pembaca layar
  openToWork: true,
  availability: 'Open to work', // teks badge di Hero dan gambar OG; tampil jika openToWork true
  about: [
    'Information Systems graduate from Universitas Mikroskil, currently completing the Full Stack JavaScript bootcamp at Hacktiv8. I am used to building applications from start to finish: designing the ERD and database, building the REST API, then creating the React client all the way to deployment.',
    'My Information Systems background taught me to translate user and business needs into clear technical solutions that actually work, such as Gemini API integration, Midtrans payments, and real-time gameplay with Socket.IO. I am currently open to Full Stack JavaScript Developer roles and freelance projects.',
  ],
  education: [
    { title: 'Bootcamp Full Stack JavaScript', place: 'Hacktiv8', period: 'Aug – Dec 2026' },
    { title: 'Bachelor of Information Systems', place: 'Universitas Mikroskil', period: '2021 – 2026' },
  ],
  socials: {
    github: 'https://github.com/MuhammadFardianBilqisthi',
    linkedin: 'https://www.linkedin.com/in/mfardian',
  },
};

export const navSections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];
