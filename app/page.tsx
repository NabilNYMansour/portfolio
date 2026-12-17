import { MediumIcon, ShaderToyIcon } from "@/components/elements/custom-icons"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { AiFillGithub } from "react-icons/ai"
import { FaLinkedin, FaYoutube } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import Image from "next/image"

export default function Page() {
  return (
    <div className="flex flex-col gap-8 p-6">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <div className="h-fit min-h-64 w-fit min-w-64 overflow-hidden rounded-xl border">
          <Image
            src="/profile.jpeg"
            alt="Profile"
            width={256}
            height={256}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col items-center gap-4 sm:items-start">
          <p className="text-2xl font-bold">
            Hi <span className="wave">👋</span>, I&apos;m Nabil Mansour
          </p>
          <div className="flex flex-col gap-2">
            <p>
              I&apos;m a software engineer and <b>MScAC</b> student at{" "}
              <b>University of Toronto</b>.
            </p>
            <p>
              I like to work with anything related to computers, but have mostly
              focused on <b>web technologies</b> and <b>graphics</b>. Recently,
              I&apos;ve been getting into <b>deep learning</b>.
            </p>
            <p>You can contact me and find more about me on the links below:</p>
            <div className="flex flex-col gap-1 text-sm sm:text-base">
              <p>
                <span className="font-semibold">Business email:</span>{" "}
                <a
                  href="mailto:nabilnymansour@gmail.com"
                  className="text-primary underline hover:text-muted-foreground"
                >
                  nabilnymansour@gmail.com
                </a>
              </p>
              <p>
                <span className="font-semibold">Academic email:</span>{" "}
                <a
                  href="mailto:nmansour@cs.toronto.edu"
                  className="text-primary underline hover:text-muted-foreground"
                >
                  nmansour@cs.toronto.edu
                </a>
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-start">
              {CONTACTS.map((contact) => (
                <Tooltip key={contact.title}>
                  <TooltipTrigger>
                    <Button
                      key={contact.title}
                      variant="outline"
                      size="icon-sm"
                      aria-label={contact.title}
                      asChild
                    >
                      <a
                        href={contact.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {contact.icon}
                      </a>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{contact.title}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Separator />
      <div className="flex flex-col gap-4">
        <p className="flex items-center gap-2 text-2xl font-bold">
          YouTube Channel <FaYoutube size={28} />
        </p>
        <div className="flex flex-col gap-2">
          <p>
            I have a{" "}
            <Link
              href="https://www.youtube.com/@nabilnymansour"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline hover:text-muted-foreground"
            >
              YouTube
            </Link>{" "}
            channel where I post devlogs and videos about graphics programming,
            computer science, game development, and other topics related to
            technology.
          </p>
          <p>
            Here&apos;s one of my devlog videos for my game,{" "}
            <Link
              href="https://store.steampowered.com/app/2565200/Fractal_Glide/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary underline hover:text-muted-foreground"
            >
              FRACTAL GLIDE
            </Link>
            :
          </p>
          <iframe
            src="https://www.youtube.com/embed/qUBA8Xotc4o?si=ml3y3Xf9RcSlEFWR"
            title="YouTube video player"
            className="aspect-video w-full rounded-xl"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
      <Separator />
      <div id="projects" className="flex scroll-mt-14 flex-col gap-4">
        <p className="text-2xl font-bold">Projects</p>
        <div className="flex flex-col gap-2">
          {PROJECTS.map((project) => (
            <p key={project.title}>
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-bold underline hover:text-muted-foreground"
              >
                {project.title}
              </Link>{" "}
              -{" "}
              <span className="text-sm text-muted-foreground">
                {project.description}
                {project.descriptionLink && (
                  <>
                    {" "}
                    <Link
                      href={project.descriptionLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-primary"
                    >
                      {project.descriptionLink.label}
                    </Link>
                  </>
                )}
              </span>
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}

const CONTACTS = [
  {
    link: "https://www.youtube.com/@nabilnymansour",
    title: "YouTube",
    icon: <FaYoutube size={18} />,
  },
  {
    link: "https://medium.com/@nabilnymansour",
    title: "Medium",
    icon: <MediumIcon size={14} />,
  },
  {
    link: "https://x.com/nabilnymansour",
    title: "Twitter/X",
    icon: <FaXTwitter size={16} />,
  },
  {
    link: "https://www.linkedin.com/in/nnym/",
    title: "LinkedIn",
    icon: <FaLinkedin size={16} />,
  },
  {
    link: "https://github.com/NabilNYMansour",
    title: "GitHub",
    icon: <AiFillGithub size={18} />,
  },
  {
    link: "https://www.shadertoy.com/user/chickenlegs",
    title: "ShaderToy",
    icon: <ShaderToyIcon size={14} />,
  },
  // {
  //   link: "/NNYM_Resume.pdf",
  //   title: "Resume",
  //   icon: <BsFillFileEarmarkPersonFill size={24} />,
  // },
]

const PROJECTS = [
  {
    title: "Neuro Gambit 2",
    description: "A chessbot trained on Lichess data using a custom recurrent transformer model.",
    link: "https://github.com/NabilNYMansour/neuro-gambit-2",
  },
  {
    title: "FiberToy",
    description:
      "A React Three Fiber coding platform where users can create and share 3D scenes. Inspired by ShaderToy",
    link: "https://fibertoy.dev/",
  },
  {
    title: "Phibelle Engine",
    description: "A web game engine",
    link: "https://phibelle.nabilmansour.com/",
  },
  {
    title: "QRCodeer",
    description:
      "A simple and easy-to-use free QR code generator. No account needed",
    link: "https://qrcodeer.nabilmansour.com/",
  },
  {
    title: "SECRETeer",
    description:
      "End-to-end encrypted secret sharing platform. No account needed also. Completely free",
    link: "https://secreteer.dev/",
  },
  {
    title: "Excalihub",
    description: "A free platform for creating and sharing Excalidraw drawings",
    link: "https://excalihub.dev/",
  },
  {
    title: "Fractal Glide",
    description:
      "A fractal game where the player glides through fractal landscapes (available on Steam!)",
    link: "https://store.steampowered.com/app/2565200/Fractal_Glide/",
  },
  {
    title: "Medium to Markdown",
    description: "A web app that converts Medium articles to markdown files",
    link: "https://medium2md.nabilmansour.com/",
  },
  {
    title: "Unity FractiX",
    description:
      "Open-source ray/cone marching rendering engine written as a post-effect to the Unity rendering pipeline",
    link: "https://github.com/NabilNYMansour/Unity-FractiX",
  },
  {
    title: "Neuro Gambit",
    description:
      "An artificial neural network made and trained using PyTorch to play chess",
    link: "https://github.com/NabilNYMansour/Neuro-Gambit",
  },
  {
    title: "Fractal Explorer",
    description:
      "A VR experience where the player explores an endless fractal world made with the ray marching algorithm",
    link: "https://github.com/NabilNYMansour/Fractal-Explorer",
  },
  {
    title: "Slime Simulation",
    description:
      "An implementation of slime mold cellular automata written in Python",
    link: "https://github.com/NabilNYMansour/Slime-Simulation",
  },
  {
    title: "PyLisp",
    description:
      "A Lisp interpreter written in Python loosely following John McCarthy's",
    descriptionLink: {
      href: "https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/PL/LISP.pdf",
      label: "original Lisp paper",
    },
    link: "https://github.com/NabilNYMansour/PyLisp",
  },
  {
    title: "Self Parallel Parking Arduino Car",
    description: "An Arduino car that parallel parks on its own",
    link: "https://github.com/NabilNYMansour/CPS607-Self-Parallel-Parking",
  },
  {
    title: "Wireless Arduino RC Car",
    description:
      "A wireless Arduino RC car made out of cardboard and controlled using radio antennas",
    link: "https://github.com/NabilNYMansour/Wireless-RC-Car",
  },
  {
    title: "Voxel Terrain",
    description:
      "A Unity demo that showcases a randomly generated voxel terrain based on Minecraft",
    link: "https://github.com/NabilNYMansour/Voxel-Terrain",
  },
  {
    title: "SimpleTon",
    description:
      "A CPU designed from scratch in Logisim, with a central register connecting the register set, ALU, and memory",
    link: "https://github.com/NabilNYMansour/SimpleTon",
  },
]
