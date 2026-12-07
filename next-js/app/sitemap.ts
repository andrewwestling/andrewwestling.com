import type { MetadataRoute } from "next";

import {
  getComposers,
  getConcerts,
  getConductors,
  getGroups,
  getSeasons,
  getVenues,
  getWorks,
} from "@music/data/queries";
import { routes } from "@music/lib/routes";

const BASE_URL = "https://andrewwestling.com";

/** Pages that aren't generated from the music database; add new project pages here */
const staticPaths = [
  "/",
  "/resume",
  "/projects",
  "/projects/music-library",
  "/projects/tidbyt",
  "/projects/media-cube",
  routes.home(),
  routes.upcoming(),
  routes.bucketList(),
  routes.concerts.index(),
  routes.composers.index(),
  routes.conductors.index(),
  routes.groups.index(),
  routes.venues.index(),
  routes.works.index(),
  routes.seasons.index(),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const musicPaths = [
    ...getConcerts().map((item) => routes.concerts.show(item.slug)),
    ...getComposers().map((item) => routes.composers.show(item.slug)),
    ...getConductors().map((item) => routes.conductors.show(item.slug)),
    ...getGroups().map((item) => routes.groups.show(item.slug)),
    ...getVenues().map((item) => routes.venues.show(item.slug)),
    ...getWorks().map((item) => routes.works.show(item.slug)),
    ...getSeasons().map((item) => routes.seasons.show(item.slug)),
  ];

  return [...staticPaths, ...musicPaths].map((path) => ({
    url: encodeURI(`${BASE_URL}${path}`),
  }));
}
