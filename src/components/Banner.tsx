import TopText from "./TopText/TopText";

function Banner() {
  return (
    <>
      <div className="bg-jared-shirt justify-center min-h-[436px] flex overflow-hidden">
        <div className="flex flex-col items-center relative lg:top-[120px] lg:left-[350px] sm:top-[110px] sm:left-[120px]">
          <TopText text="Jared" />
          <TopText text="VandeWater" delay={1} />
        </div>
        <div className="pl-32 lg:block hidden justify-center">
          <img width={600} height={600} src="src\assets\thumbs.png" />
        </div>
        <div className="lg:hidden hidden sm:block relative top-[160px] right-[140px] rotate--10">
          <img width={300} height={300} src="src\assets\hand.png" />
        </div>
      </div>
      <div className="h-0.5 bg-gray-600"></div>
    </>
  );
}

export default Banner;
