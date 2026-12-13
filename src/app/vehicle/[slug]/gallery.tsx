"use client"

import "photoswipe/dist/photoswipe.css";
import Image from "next/image";
import type { Ref } from "react";
import { Gallery as PhotoSwipeGallery, Item } from "react-photoswipe-gallery";
import type { DZTypes } from "@dealerzone/libs";

const THUMBNAIL_COUNT = 8;

type Photo = { large: string; small: string; width: number; height: number };

export function Gallery({ vehicle }: { vehicle: DZTypes.Vehicle }) {
  const photos: Photo[] = vehicle.images.map((image) => ({
    large: image.large,
    small: image.small,
    width: Number(image.large_size?.width) || 1200,
    height: Number(image.large_size?.height) || 900,
  }));

  if (photos.length === 0) {
    photos.push({ large: vehicle.main_image.large, small: vehicle.main_image.small, width: 1200, height: 900 });
  }

  const [main, ...rest] = photos;
  const thumbnails = rest.slice(0, THUMBNAIL_COUNT);
  const hidden = rest.slice(THUMBNAIL_COUNT);

  return (
    <PhotoSwipeGallery options={{ loop: true }}>
      <PhotoItem photo={main} className="relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-zinc-100" label={vehicle.name}>
        <Image src={main.large} alt={vehicle.name} fill priority sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
      </PhotoItem>

      {thumbnails.length > 0 ? (
        <div className="mt-2 grid grid-cols-4 gap-2">
          {thumbnails.map((photo, index) => (
            <PhotoItem key={photo.large} photo={photo} className="relative aspect-[4/3] overflow-hidden rounded-md bg-zinc-100" label={`View photo ${index + 2} of ${photos.length}`}>
              <Image src={photo.small} alt="" fill sizes="150px" className="object-cover" />
              {index === thumbnails.length - 1 && hidden.length > 0 ? (
                <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-sm font-semibold text-white">
                  +{hidden.length}
                </span>
              ) : null}
            </PhotoItem>
          ))}
        </div>
      ) : null}

      {hidden.map((photo) => (
        <PhotoItem key={photo.large} photo={photo} className="hidden" label="" />
      ))}
    </PhotoSwipeGallery>
  );
}

function PhotoItem({ photo, className, label, children }: { photo: Photo; className: string; label: string; children?: React.ReactNode }) {
  return (
    <Item original={photo.large} thumbnail={photo.small} width={photo.width} height={photo.height}>
      {({ ref, open }) => (
        <button ref={ref as Ref<HTMLButtonElement>} type="button" onClick={open} className={className} aria-label={label || undefined}>
          {children}
        </button>
      )}
    </Item>
  );
}
