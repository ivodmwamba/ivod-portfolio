
import { MapPin, ExternalLink } from "lucide-react";

export const GoogleMap = () => {
  const mapAddress = "3 Kimpese street, quarter 6, Ndjili, Kinshasa, RDC";

  const mapUrl =
    "https://maps.google.com/maps?width=100%25&height=400&hl=en&q=3%20Kimpese%20street,%20quarter%206,%20Ndjili,%20Kinshasa,%20RDC&t=&z=14&ie=UTF8&iwloc=B&output=embed";

  const directionsUrl =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`;

  return (
    <section id="location" className="relative px-4 py-24">

      <div className="container mx-auto max-w-6xl">

        {/* HEADER */}
        <div className="mb-12 text-center">

          <span className="mb-3 block font-mono text-sm uppercase tracking-[0.2em] text-primary">
            Location
          </span>

          <h2 className="mb-4 text-3xl font-bold md:text-5xl">
            Based in{" "}
            <span className="text-primary">Kinshasa</span>
          </h2>

          <p className="mx-auto mb-8 max-w-2xl leading-relaxed text-muted-foreground">
            Discover where I am based and working from.
            Distance doesn't limit collaboration.
            Let's connect wherever you are.
          </p>

        </div>

        {/* LOCATION CARD */}
        <div className="overflow-hidden rounded-2xl border border-primary/20 bg-primary/5 shadow-lg backdrop-blur-sm">

          {/* ADDRESS */}
          <div className="flex flex-col justify-between gap-5 border-b border-border p-6 sm:flex-row sm:items-center">

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-primary/10 p-3">
                <MapPin className="h-6 w-6 text-primary" />
              </div>

              <div>
                <h3 className="font-semibold">
                  Kinshasa, Democratic Republic of the Congo
                </h3>

                <p className="mt-1 text-sm text-muted-foreground">
                  {mapAddress}
                </p>
              </div>

            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/30 px-5 py-3 text-sm font-medium text-primary transition-all hover:bg-primary/10"
            >
              View directions
              <ExternalLink size={16} />
            </a>

          </div>

          {/* GOOGLE MAP */}
          <div className="relative h-[300px] w-full sm:h-[400px] lg:h-[450px]">

            <iframe
              title="Map showing the provided location in Ndjili, Kinshasa"
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

          </div>

        </div>

        {/* FOOTER TEXT */}
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Open to opportunities and collaborations across the world.
        </p>

      </div>

    </section>
  );
};

export default GoogleMap;
