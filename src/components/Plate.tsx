import { PlateViewer } from "./PlateViewer";
import Image from "next/image";
import type { Plate as PlateT } from "@/content/site";

type Props = {
  plate: PlateT;
  sizes: string;
  caption?: string;
  ratio?: string;
  reveal?: boolean;
  preload?: boolean;
  className?: string;
};

// An editorial "plate": a cropped, art-directed screenshot that develops from grayscale.
export function Plate({ plate, sizes, caption, ratio = "16 / 10", reveal = true, preload, className = "" }: Props) {
  return (
    <figure className={`plate ${className}`}>
      <div className="plate__frame" style={{ aspectRatio: ratio }} data-plate={reveal ? "" : undefined} data-develop="">
        <div className="plate__drift" data-parallax="">
          <Image
            src={plate.src}
            alt={plate.alt}
            width={plate.w}
            height={plate.h}
            sizes={sizes}
            preload={preload}
            loading={preload ? undefined : "lazy"}
          />
        </div>
      </div>
      <PlateViewer plate={plate} />
      {caption ? <figcaption className="plate__cap">{caption}</figcaption> : null}
    </figure>
  );
}
