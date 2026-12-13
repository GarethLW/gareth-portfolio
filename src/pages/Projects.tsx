import React from 'react'
import { motion } from 'framer-motion'
import ProjectCard from '../components/ProjectCard'
import notesAppImg from '../notesApp.jpg'
import langchainAppImg from '../langchainApp.jpg'
import portfolioImg from '../portfolio.jpg'

// Google Form for Mindful Scroll beta access requests (https://forms.gle/...).
// The "Request Beta Access" button is hidden while this is empty.
const MINDFUL_SCROLL_BETA_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdDmZzbsFqjGIp-Z5etcWN9q9rgRvnht2d0swjtuXdbllDADg/viewform'

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.09,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function Projects(){
  const sample = [
    {title: 'Mindful Scroll', description: 'Android app that interrupts doomscrolling: when you scroll social media too long, a cat paw waves across the screen and sends you to a short guided meditation. Currently in closed beta on Google Play. Request access below.', link: 'https://youtu.be/qVm8_RqL_v8', buttonLabel: 'View Demo', storeLink: MINDFUL_SCROLL_BETA_FORM_URL, storeLabel: 'Request Beta Access', image: 'https://img.youtube.com/vi/qVm8_RqL_v8/hqdefault.jpg', technologies: ['Kotlin', 'Android']},
    {title: 'Portfolio', description: 'This site. Responsive portfolio built with React and Tailwind. Hosted on Vercel', github: 'https://github.com/GarethLW/gareth-portfolio', link: 'https://gareth-portfolio.vercel.app/', image: portfolioImg, technologies: ['React', 'JavaScript', 'CSS3']},
    {title: 'Note Taking App', description: 'Deployed on Azure with Kubernetes. React, Node.js, MongoDB database. Docker. Horizontal Pod Autoscalers (HPA)', github: 'https://github.com/GarethLW/azurekubeapp', link: 'https://youtu.be/2N6ibsHrzoA', image: notesAppImg, technologies: ['React', 'Node.js', 'MongoDB', 'Docker', 'Kubernetes', 'Azure'], buttonLabel: 'View Demo'},
    {title: 'Langchain App', description: 'Python Lambda, LangChain with OpenAI backend, HTML/JS frontend on S3, deployed via GitHub Actions to AWS with infrastructure-as-code (SAM).', github: 'https://github.com/GarethLW/lambda-langchain', link: 'https://youtu.be/yXiLCHHsS3A', image: langchainAppImg, technologies: ['Python', 'Lambda', 'AWS'], buttonLabel: 'View Demo'}
  ]

  return (
    <div id="projects">
      <h2 className="text-2xl font-bold">Projects</h2>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-6 grid gap-4 grid-cols-1 md:grid-cols-2"
      >
        {sample.map(p => (
          <motion.div key={p.title} variants={item}>
            <ProjectCard title={p.title} description={p.description} github={p.github} link={p.link} image={p.image} technologies={p.technologies} buttonLabel={p.buttonLabel} storeLink={p.storeLink} storeLabel={p.storeLabel} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
