import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { SiKubernetes, SiMongodb, SiKotlin } from 'react-icons/si'
import {
  faReact,
  faNodeJs,
  faPython,
  faDocker,
  faAws,
  faJs,
  faGithub,
  faHtml5,
  faCss3Alt,
  faGitAlt,
  faLinux,
  faMicrosoft,
  faNpm,
  faSass,
  faVuejs,
  faAngular,
  faBootstrap,
  faPhp,
  faJava,
  faSwift,
  faAndroid,
  faApple,
  faFigma,
  faGitlab,
  faSlack,
  faTrello,
  faWindows,
  faYarn,
  faGoogle,
  faChrome,
  faFirefox,
  faEdge,
  faStackOverflow,
  faGooglePlay
} from '@fortawesome/free-brands-svg-icons'

const techIcons: Record<string, any> = {
  React: faReact,
  'Node.js': faNodeJs,
  Python: faPython,
  Docker: faDocker,
  AWS: faAws,
  JavaScript: faJs,
  GitHub: faGithub,
  HTML5: faHtml5,
  CSS3: faCss3Alt,
  Git: faGitAlt,
  Linux: faLinux,
  Microsoft: faMicrosoft,
  NPM: faNpm,
  Sass: faSass,
  Vue: faVuejs,
  Angular: faAngular,
  Bootstrap: faBootstrap,
  PHP: faPhp,
  Java: faJava,
  Swift: faSwift,
  Android: faAndroid,
  Apple: faApple,
  Figma: faFigma,
  GitLab: faGitlab,
  Slack: faSlack,
  Trello: faTrello,
  Windows: faWindows,
  Yarn: faYarn,
  Google: faGoogle,
  Chrome: faChrome,
  Firefox: faFirefox,
  Edge: faEdge,
  StackOverflow: faStackOverflow,
  Azure: faMicrosoft,
  Kubernetes: SiKubernetes,
  Lambda: faAws,
  MongoDB: SiMongodb,
  Kotlin: SiKotlin
}

const reactIconTechs = ['Kubernetes', 'MongoDB', 'Kotlin']

export default function ProjectCard({title, description, github, link, image, technologies, buttonLabel, joinLink, joinLabel, storeLink, storeLabel}:{title:string, description:string, github?:string, link?:string, image?:string, technologies?:string[], buttonLabel?:string, joinLink?:string, joinLabel?:string, storeLink?:string, storeLabel?:string}){
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    // The card is scaled on hover, so convert screen pixels back to the card's own coordinates.
    const scaleX = rect.width / e.currentTarget.offsetWidth || 1
    const scaleY = rect.height / e.currentTarget.offsetHeight || 1
    e.currentTarget.style.setProperty('--mouse-x', `${(e.clientX - rect.left) / scaleX}px`)
    e.currentTarget.style.setProperty('--mouse-y', `${(e.clientY - rect.top) / scaleY}px`)
  }

  return (
    <article onMouseMove={handleMouseMove} className="card-spotlight h-full border rounded p-4 shadow-sm bg-white flex flex-col transition-all duration-300 hover:shadow-lg hover:scale-105 hover:-translate-y-1 cursor-default">
      {image && <img src={image} alt={title} className="w-full h-48 object-cover rounded mb-3" />}
      <h3 className="font-semibold">{title}</h3>
      {technologies && technologies.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {technologies.map(tech => {
            const IconComponent = techIcons[tech]
            return (
            <span key={tech} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded flex items-center gap-1">
              {IconComponent && (
                reactIconTechs.includes(tech) ?
                  <IconComponent className="text-lg" title={tech} /> :
                  <FontAwesomeIcon icon={IconComponent} className="text-lg" title={tech} />
              )}
              {tech}
            </span>
            )
          })}
        </div>
      )}
      <p className="mt-2 text-sm text-gray-600 flex-1">{description}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {github && (
          <a href={github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-2 text-sm bg-gray-800 text-white rounded hover:bg-gray-700 transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        )}
        {link && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-2 text-sm bg-gray-700 text-white rounded hover:bg-gray-600 transition">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              <polyline points="15 3 21 3 21 9"></polyline>
              <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
            {buttonLabel || 'View Now'}
          </a>
        )}
        {joinLink && (
          <a href={joinLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-2 text-sm bg-blue-700 text-white rounded hover:bg-blue-600 transition">
            <FontAwesomeIcon icon={faGoogle} />
            {joinLabel || 'Join Group'}
          </a>
        )}
        {storeLink && (
          <a href={storeLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-2 text-sm bg-green-700 text-white rounded hover:bg-green-600 transition">
            <FontAwesomeIcon icon={faGooglePlay} />
            {storeLabel || 'Google Play'}
          </a>
        )}
      </div>
    </article>
  )
}
