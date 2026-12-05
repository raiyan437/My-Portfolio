// src/config/site.ts

import { currentExperience } from "../data/profile";

const email = "raiyan.uddin.37.pro@gmail.com";
const name = "Raiyan Uddin";
const role = `${currentExperience.role} at ${currentExperience.organization}`;
const location = "Dhaka, Bangladesh";

export const SITE_CONFIG = {
  name,
  role,
  title: `${name} | Software QA & Test Automation`,
  description: `${name} is a ${role} in ${location}. Explore his portfolio of Playwright automation, API testing, and software QA case studies.`,
  url: "https://raiyan-uddin.netlify.app/",
  email,
  phone: "+88 018 61277634",
  location,
  ogImage: "assets/me4.jpg",
  logo: "assets/logo.png",
  favicon: "assets/favicon.svg",
  heroPortrait: "images/hero-portrait.png",
  resume: "assets/SQA_Raiyan_Uddin_CV.pdf",
  socials: {
    email: "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email),
    linkedin: "https://www.linkedin.com/in/raiyan-uddin-pyrogod/",
    github: "https://github.com/raiyan437",
    facebook: "https://www.facebook.com/raiyan.uddin/",
    instagram: "https://www.instagram.com/raiyan.4/",
    whatsapp: "https://wa.link/6uo9zk",
  },
};
