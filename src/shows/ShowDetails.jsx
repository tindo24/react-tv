import "./shows.css";
import EpisodeList from "../episodes/EpisodeList";
import EpisodeDetails from "../episodes/EpisodeDetails";
import { useState } from "react";

/** Allows users to browse through the episodes of the given show */
export default function ShowDetails({ show }) {
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  if (!show) return <p> Please return a show to learn more</p>;
  return (
    <div className="show-details">
      <EpisodeList
        name={show?.name}
        episodes={show?.episodes}
        selectedEpisode={selectedEpisode}
        setSelectedEpisode={setSelectedEpisode}
      />
    </div>
  );
  <EpisodeDetails episodes={selectedEpisode} />;
}
