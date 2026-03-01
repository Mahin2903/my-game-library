import React, { Suspense } from "react";
import { useLoaderData, useParams } from "react-router";
import AllGamesCard from "./AllGamesCard";
import Loading from "../Loading/Loading";

const AllGames = () => {
  const data = useLoaderData();
  // eslint-disable-next-line no-unused-vars
  const { id } = useParams();

  return (
    <div className="pt-8 pb-4">
      <section className=" ">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Suspense fallback={<Loading></Loading>}>
              {data.map((game) => (
              <AllGamesCard game={game}></AllGamesCard>
            ))}
            </Suspense>
          </div>
        </div>
      </section>
    </div>




  );
};

export default AllGames;
