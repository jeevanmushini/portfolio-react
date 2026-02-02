import project1 from "../assets/projects/imdbclone.png";
import project2 from "../assets/projects/jeevanportfolio.png";

export const HERO_CONTENT = `I am a passionate Java full stack developer with a knack for crafting robust and scalable web applications.I have honed my skills in front-end technologies like React , as well as back-end technologies like SpringBoot, MySQL, and MongoDB. My goal is to leverage my expertise to create innovative solutions that drive business growth and deliver exceptional user experiences.`;

export const ABOUT_TEXT = `I am a dedicated and versatile full stack developer with a passion for creating efficient and user-friendly web applications. With 5 years of professional experience, I have worked with a variety of technologies, including React, Next.js, Node.js, MySQL, PostgreSQL, and MongoDB. My journey in web development began with a deep curiosity for how things work, and it has evolved into a career where I continuously strive to learn and adapt to new challenges. I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions. Outside of coding, I enjoy staying active, exploring new technologies, and contributing to open-source projects.`;


export const PROJECTS = [
  {
    title: "Imbd clone",
    image: project1,
    link:"https://jeevan-imdbclone.vercel.app/",
    description:
      "A fully functional movie database interface with features like moive searching, favourites, and adding to watchlist.",
    technologies: ["HTML", "CSS", "React", "tvMazeApi",],
  },
  {
    title: "Portfolio Website",
    image: project2,
    link:"/",
    description:
      "A personal portfolio website showcasing projects, skills, and contact information.",
    technologies: ["TailwindCSS", "React", "Framer Motion"],
  },
];

export const CONTACT = {
  address: "SRKR Engineering College, Bhimavaram, Andhra Pradesh, India",
  phoneNo: "+91 6303949581 ",
  email: "jeevanmushini4@gmail.com",
};
