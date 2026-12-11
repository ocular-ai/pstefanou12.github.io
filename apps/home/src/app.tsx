/**
 * @fileoverview The homepage: a typed greeting, about, links and race
 * results, inside the site's shared navbar and footer.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {SiteFooter, SiteHeader} from 'ocular-components';

import {LINKS} from './content/links';
import type {LinkTarget} from './content/links';
import {RACES} from './content/racing';
import {useTypewriter} from './hooks/use_typewriter';

const BRAND = {name: 'Pat Stefanou'};
const GREETING = ["Hi, I'm Pat.", 'Welcome to my website!'];

/** The page's sections, which the navbar jumps to. */
const SECTIONS = [
  {id: 'about-me', title: 'About Me'},
  {id: 'links', title: 'Links'},
  {id: 'racing', title: 'Racing'},
] as const;

// The router owns the URL's hash, so section links scroll instead.
function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({behavior: 'smooth'});
}

interface GreetingProps {
  text: string;
  done: boolean;
}

// The whole first screen: the greeting alone, typed out.
function Greeting({text, done}: GreetingProps) {
  return (
    <section className="home-intro" aria-label={GREETING[GREETING.length - 1]}>
      <p className="home-greeting" aria-hidden="true">
        {text}
        <span className={`caret${done ? ' blink' : ''}`}>▋</span>
      </p>
    </section>
  );
}

function Anchor({link}: {link: LinkTarget}) {
  return link.external ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer">
      {link.label}
    </a>
  ) : (
    <a href={link.href}>{link.label}</a>
  );
}

/** The homepage. */
export function App() {
  const {text, done} = useTypewriter(GREETING);
  return (
    <div className="home-app">
      {/* The navbar drops in once the greeting is typed, as it always has. */}
      <div
        className={`home-header${done ? ' revealed' : ''}`}
        aria-hidden={!done}
      >
        <SiteHeader
          brand={BRAND}
          siteApp="home"
          nav={
            <nav className="part-tabs" aria-label="Sections">
              {SECTIONS.map(section => (
                <button
                  key={section.id}
                  className="part-tab"
                  onClick={() => {
                    scrollTo(section.id);
                  }}
                >
                  {section.title}
                </button>
              ))}
              <a
                className="part-tab"
                href="resources/patroklos_cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
              </a>
            </nav>
          }
        />
      </div>
      <Greeting text={text} done={done} />
      <main className="home-main prose">
        <section id="about-me" className="home-section">
          <h2>About Me</h2>
          <p>
            I am a software engineer, endurance athlete, and MMA obsessive from
            Greenwich, Connecticut. I studied at MIT, where I played water polo
            and graduated with a BS in Computer Science and an MEng in Machine
            Learning. I've worked at Stripe and have a deep interest in
            distributed systems, machine learning, and building things that are
            fast and reliable.
          </p>
        </section>

        <section id="links" className="home-section">
          <h2>Links</h2>
          <ul className="home-links">
            {LINKS.map(entry =>
              entry.kind === 'link' ? (
                <li key={entry.link.href}>
                  <Anchor link={entry.link} />
                </li>
              ) : (
                <li key={entry.name}>
                  {entry.name}:{' '}
                  {entry.links.map((link, i) => (
                    <span key={link.href}>
                      {i > 0 && ' · '}
                      <Anchor link={link} />
                    </span>
                  ))}
                </li>
              ),
            )}
          </ul>
        </section>

        <section id="racing" className="home-section">
          <h2>Racing</h2>
          <p>
            In 2024, I started pursuing amateur athletics again in endurance
            racing. I am a committed athlete and strive to continue progressing
            in both triathlons and marathons. Here are some of my results.
          </p>
          <table className="home-races">
            <thead>
              <tr>
                <th>Race</th>
                <th>Date</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              {RACES.map(race => (
                <tr key={race.race}>
                  <td>{race.race}</td>
                  <td>
                    <time dateTime={race.date}>{race.date}</time>
                  </td>
                  <td>{race.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
      <SiteFooter current="home" />
    </div>
  );
}
