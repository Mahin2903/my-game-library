import React, { Suspense } from "react";
import SwipeSections from "../SwipeSlider/SwipeSections";
import { Link, useLoaderData } from "react-router";



import LibraryGames from "./LibraryGames";
import AnimatedButton from "../AnimatedButton/AnimatedButton";
import WhyChooseMland from "../WhyChooseMland/WhyChooseMland";
import NewsletterSection from "../Newsletter/NewsletterSection";
import Loading from "../Loading/Loading";

const Library = () => {
  const data = useLoaderData();
  const sortedData = Array.isArray(data)
    ? [...data].sort((a, b) => parseFloat(b.ratings) - parseFloat(a.ratings))
    : [];
  console.log(sortedData);
  return (
    <div>
      <SwipeSections></SwipeSections>

      <section className=" ">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Suspense fallback={<Loading></Loading>}>
              {sortedData.splice(0, 6).map((game) => (
              <LibraryGames game={game}></LibraryGames>
            ))}
            </Suspense>
          </div>
        </div>
        <div className="flex justify-center mt-8">
          <AnimatedButton></AnimatedButton>
        </div>
      </section>
      <section>
      <WhyChooseMland></WhyChooseMland>
      </section>
      <section>
        <NewsletterSection></NewsletterSection>

      </section>
    </div>
  );
};

export default Library;
