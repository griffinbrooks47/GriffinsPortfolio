
interface IProject {
    id:number
    title: string
    website: string
    url: string
    desc: string
    skills: string[]
    repo: string
    image?: string
}

const project1: IProject = {
  id: 1,
  title: "Song Sorting Hat",
  website: "songsortinghat.com",
  url: "http://songsortinghat.com",
  desc: `SongSortingHat is a passion project I’ve been developing off and on for the past couple years, 
  with the aim of merging music taste and social media in an easy, light-weight form, and I just recently released it for beta testing!

  <hr />

  The core function started originally as a website to make it easy for music fans to create top ten songs lists 
  for specific artists. I was inspired by a website that was popular many years ago where a user was given a 
  series of questions to help them narrow down their favorite Pokémon.
  I wanted to bring this algorithm to music, as over the years, I’ve loved making top ten lists for discographies 
  but found it annoying and cumbersome to actually go about doing it.

  <hr />

  Although this was the spark for SongSortingHat, I wanted to take it to the next step and turn it into a full-on 
  social media platform that centralizes music taste for users while allowing music fans to explore the tastes of 
  not only global communities, but those around them — such as colleges, friend groups, and more.

  <hr />

  My goal for this website is to be the ultimate one-stop-shop for music taste and discovery!
  
  `
  ,
  skills: ["TypeScript", "React", "Next.js", "Prisma", "PostgreSQL", "HTML", "CSS"],
  repo: "https://github.com/griffinbrooks47/songsortinghat"
};



const project2 : IProject = {
    id:2,
    title: 'Portfolio Website',
    website:'griffinbrooks.com',
    url: 'http://griffinbrooks.com',
    desc: 'The website you\'re looking at! I finally got around to redesigning and rebuilding this website with ReactJS and TypeScript, following a brief period of static HTML and CSS. In fact, this project was my way of learning TypeScript, while getting a chance to practice UI/UX design, another topic I enjoy!',
    skills: ['TypeScript','ReactJS', 'HTML', 'CSS'],
    repo: 'https://github.com/griffinbrooks47/portfolio'
}

export const projectData = [project1, project2]