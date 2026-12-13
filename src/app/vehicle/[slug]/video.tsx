"use client"

import { Stream } from "@cloudflare/stream-react";
import type { DZTypes } from "@dealerzone/libs";

export function VehicleVideo({ vehicle }: { vehicle: DZTypes.Vehicle }) {
  const video = vehicle.video;

  if (video?.uid) {
    return (
      <div className="mt-6 overflow-hidden rounded-lg">
        <Stream controls src={video.uid} />
      </div>
    );
  }

  if (video?.youtube_embed) {
    return (
      <iframe
        title={`${vehicle.name} video`}
        src={`${video.youtube_embed}?rel=0`}
        className="mt-6 aspect-video w-full rounded-lg"
        allow="fullscreen; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    );
  }

  return null;
}
