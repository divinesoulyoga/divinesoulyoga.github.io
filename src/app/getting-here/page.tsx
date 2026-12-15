import type { Metadata } from "next";
import { KitScripts } from "@/components/kit/KitScripts";
import { ScrollMotion } from "@/components/motion/ScrollMotion";
import { Closing } from "@/components/sections/Closing";
import { Header } from "@/components/sections/Header";
import { WalkFilm } from "@/components/sections/WalkFilm";
import { retreatService } from "@/services/retreat.service";
import { siteService } from "@/services/site.service";

export const metadata: Metadata = {
  title: "Getting here: the walk from Hollandsche Rading station | Divine Soul Yoga",
  description: "Walk the seven minutes from Hollandsche Rading station to Divine Soul Yoga at Vuursche Dreef 48, or come by car: parking is included.",
};

/** The way along the walk, in the order the film passes it. */
const STEPS = [
  "Leave the platform at Hollandsche Rading station towards the motorway.",
  "Walk under the two A27 bridges.",
  "Follow Vuursche Dreef past Spoorlaan, Oosterspoorlaan and Dennenlaan, into the forest.",
  "Turn into the driveway of number 48 and follow it through the trees to the front door.",
];

/** The visit page: the walk from the station to the front door as a scroll film, then the way in words. */
export default async function GettingHere() {
  const [site, navCards, route, visit, fromPrice] = await Promise.all([
    siteService.getSiteInfo(),
    siteService.getNavCards(),
    siteService.getArrivalRoute(),
    siteService.getVisit(),
    retreatService.getLowestPrice(),
  ]);
  const { street, postcode, town, mapsUrl } = visit.location;
  const address = `${street}, ${postcode} ${town}`;
  return (
    <>
      <Header site={site} cards={navCards} />
      <main id="top" className="walk-page">
        <WalkFilm
          label={`The walk from ${route.from} to ${route.to}, about ${route.distanceM} metres, ${route.minutes} minutes on foot`}
          distance={`${route.distanceM} metres`}
          minutes={route.minutes}
          address={address}
          mapsUrl={mapsUrl}
        />

        <section className="sm way" aria-labelledby="way-h">
          <div className="wrap way__grid">
            <div className="way__intro">
              <h2 id="way-h" className="way__title" data-reveal="">
                The way here
              </h2>
              <p className="way__lead" data-reveal="">
                The farmhouse is {route.minutes} minutes on foot from Hollandsche Rading station, at {address}.
              </p>
              <a className="way__map" href={mapsUrl}>
                Open the address on the map
              </a>
            </div>

            <div className="way__how">
              <h3 className="way__head">On foot from the train</h3>
              <ol className="way__steps">
                {STEPS.map((s) => (
                  <li key={s} data-reveal="">
                    {s}
                  </li>
                ))}
              </ol>

              <h3 className="way__head">By car</h3>
              <p className="way__text" data-reveal="">
                Drive to {street} in {town}. Parking is included for guests.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Closing site={site} location={visit.location} hours={visit.hours} fromPrice={fromPrice} />
      <KitScripts />
      <ScrollMotion />
    </>
  );
}
