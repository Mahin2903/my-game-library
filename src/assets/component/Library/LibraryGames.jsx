import React from "react";
import { Link } from "react-router";
import AnimatedContent from "../AnimatedContent/AnimatedContent";
import { AuthContext } from "../../../provider/AuthProvider";

const LibraryGames = ({ game }) => {
  // const {user} = use(AuthContext);
  const {
    ratings,
    title,
    coverPhoto,
    category,
    downloadLink,
    description,
    developer,
    id,
  } = game;

  return (
    <AnimatedContent
      distance={100}
      direction="vertical"
      reverse={false}
      duration={0.8}
      ease="power3.out"
      initialOpacity={0}
      animateOpacity
      scale={1.3}
      threshold={0.1}
      delay={0}
    >
      <div className="card bg-base-200 w-96 shadow-md">
        <figure>
          <img src={coverPhoto} alt={title} />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p>{description}</p>
          <div className="flex justify-between">
            <div>
              <div className="badge badge-outline">{ratings}</div>
            </div>
            <div className="card-actions justify-end">
              <div className="badge badge-outline">{category}</div>
              <div className="badge badge-outline">{developer}</div>
            </div>
          </div>

          <div className="mt-4 mx-auto">
            <Link
              className="px-6 py-3 mr-18 rounded-xl border border-purple-500 hover:bg-purple-600 transition-all duration-300"
              to={downloadLink}
            >
              {" "}
              Download Link
            </Link>
            <Link
              className="px-6 py-3 rounded-xl border border-purple-500 hover:bg-purple-600 transition-all duration-300"
              to={`/gameDetails/${id}`}
            >
              See details
            </Link>
          </div>
        </div>
      </div>
    </AnimatedContent>
  );
};

export default LibraryGames;
