import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import GamesDetailsCard from "./GamesDetailsCard";

const GameDetails = () => {
  const gamesData = useLoaderData();
  const { id } = useParams();
  const [game, setGame] = useState(null);

  useEffect(() => {
    const gamesDetails = gamesData.find((indivGame) => indivGame.id == id);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setGame(gamesDetails);
  }, [gamesData, id]);
  console.log(game);

  if (!game) {
    return <h2 className="text-center mt-10">Loading...</h2>;
  }

  return (
    <div>
      <GamesDetailsCard game={game}></GamesDetailsCard>
    </div>
  );
};

export default GameDetails;
