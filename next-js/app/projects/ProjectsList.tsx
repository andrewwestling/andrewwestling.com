import { ExternalLink } from "@components/ExternalLink";

/** List of projects on both Projects Page and the Homepage */
export function ProjectsList() {
  return (
    <>
      <ul className="list-revert ps-6 sm:ps-10 space-y-2">
        <li>
          🏭 Factory, the software-production workflow I use to turn ideas into
          finished software changes
          <ul className="list-revert ps-6 mt-1">
            <li className="whitespace-nowrap">
              <ExternalLink href="https://mcwestling.com/products/factory">
                Read about it
              </ExternalLink>{" "}
              ·{" "}
              <ExternalLink href="https://github.com/mcwestling/factory">
                GitHub
              </ExternalLink>
            </li>
          </ul>
        </li>
        <li>
          🎼 <ExternalLink href="https://piumosso.app">Piumosso</ExternalLink>,
          membership software for orchestras
        </li>
        <li>
          🎻 Music Library, my archive of all the concerts and works I&apos;ve
          ever performed
          <ul className="list-revert ps-6 mt-1">
            <li className="whitespace-nowrap">
              <a href="/projects/music-library">Read about it</a> ·{" "}
              <a href="/music">Browse</a>
            </li>
          </ul>
        </li>
        <li>
          📻 <a href="/projects/tidbyt">Tidbyt apps</a> for WQXR, WNYC, All
          Classical Radio, and BBC Sounds
        </li>
        <li>
          📦 <a href="/projects/media-cube">Media Cube</a>, a cabinet for
          displaying meaningful media objects
        </li>
      </ul>
    </>
  );
}
