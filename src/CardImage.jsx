import React from "react";
import images from "./images.json";
import { heroImageSizes } from "./heroCards.js";

export function CardImage({ src, hero = false, ...props }) {
  const versions = images[src];
  return <img {...props} src={versions?.[hero ? versions.length - 1 : 0].src || src}
    srcSet={versions?.map(image => `${image.src} ${image.width}w`).join(", ")}
    sizes={hero ? heroImageSizes : "76px"}
    width="500" height="500" decoding="async" loading={hero ? "eager" : "lazy"} />;
}
