import Link from "next/link";
import Img from "@/components/ui/Img";
import { serviceTiles } from "@/data/home";

/** Three full-width Interior / Architectural / Landscape tiles on the home page. */
export default function ServiceTiles() {
  return (
    <section className="news bg-alt">
      <div className="container-fluid">
        <div className="row mt-0">
          {serviceTiles.map((tile) => (
            <div key={tile.title} className="col-12 col-md-4">
              <div className="news__single">
                <Link href={tile.href}>
                  <div className="news__thumb">
                    <Img src={tile.image} alt={`${tile.title} design`} sizes="(max-width: 768px) 100vw, 34vw" />
                    <div className="news__name">
                      <h3 className="title-lg-sm">{tile.title}</h3>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
