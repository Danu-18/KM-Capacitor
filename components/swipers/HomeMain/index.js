import "swiper/css/bundle";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper";
import { Mousewheel, Keyboard } from "swiper";
import Skeleton from "../../Skeleton";

import CardListItem from "../../CardListItem";

const paginationCustom = {
  clickable: true,
  renderBullet: function (index, className) {
    return (
      '<span className="' +
      // styles.homeSliderPagination +
      " " +
      className +
      ' "></span>'
    );
  },
};
const swipersMainConfig = {
  direction: "horizontal",
  pagination: paginationCustom,
  modules: [Pagination, Navigation, Scrollbar, A11y],
  mousewheel: true,
  keyboard: true,
  autoplay: {
    delay: 250,
    disableOnInteraction: false,
    pauseOnMouseEnter: true,
  },
  grabCursor: true,
  mousewheelControl: true,
  mousewheelForceToAxis: true,
};

const HomeMainSwiper = ({ dataList = [], linkSlug = "", loading = false }) => {
  let renderedSlide = [];
  if (dataList && loading == false) {
    renderedSlide = renderSlide(dataList, "w-full h-72", "main", "", linkSlug);
  } else if (loading == true) {
    renderedSlide = renderSlide([], "w-full h-72");
  }

  return (
    <Swiper
      id="homepage-main"
      modules={swipersMainConfig.modules}
      spaceBetween={50}
      slidesPerView={1}
      mousewheel={swipersMainConfig.mousewheel}
      keyboard={swipersMainConfig.keyboard}
      pagination={swipersMainConfig.pagination}
      autoplay={swipersMainConfig.autoplay}
      // onSwiper={(swiper) => console.log(swiper)}
      // onSlideChange={() => console.log("slide change")}
      // effect={"cards"}
      grabCursor={swipersMainConfig.grabCursor}
      className="homeMainSlider"
    >
      {renderedSlide}
    </Swiper>
  );
};

export default HomeMainSwiper;
export const HomeTournamentSwiper = ({
  dataList = [],
  linkSlug = "",
  type = "",
  loading = false,
}) => {
  let renderedSlide = [];
  if (dataList && loading == false) {
    renderedSlide = renderSlide(dataList, "w-96 h-96", "", type, linkSlug);
  } else if (loading == true) {
    renderedSlide = renderSlide([], "w-96 h-96");
  }

  return (
    <Swiper
      id="homepage-tournament"
      modules={swipersMainConfig.modules}
      spaceBetween={30}
      slidesPerView={4}
      pagination={swipersMainConfig.pagination}
      mousewheel={swipersMainConfig.mousewheel}
      keyboard={swipersMainConfig.keyboard}
      autoplay={swipersMainConfig.autoplay}
      grabCursor={swipersMainConfig.grabCursor}
      className="homeTournamentSlider"
    >
      {renderedSlide}
    </Swiper>
  );
};

export const HomeQuizzesSwiper = ({
  dataList = [],
  linkSlug = "",
  type = "",
  loading = false,
}) => {
  let renderedSlide = [];

  // Logic to render slides or skeleton
  if (dataList && loading === false) {
    // Note: "horizontal" type is passed here which CardListItem likely uses
    renderedSlide = renderSlide(dataList, "w-full h-32", "", type, linkSlug);
  } else if (loading === true) {
    renderedSlide = renderSlide([], "w-full h-32");
  }

  return (
    <Swiper
      id="homepage-quizzes" // Changed ID to be unique (was conflicting with tournament)
      modules={swipersMainConfig.modules}
      // --- RESPONSIVE CONFIGURATION START ---
      // Mobile First: Start with 1 slide per view
      slidesPerView={1.2} // 1.2 lets the user see a "peek" of the next card
      spaceBetween={16} // Smaller gap on mobile
      breakpoints={{
        // When window width is >= 640px (Tablet)
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        // When window width is >= 768px (Small Laptop/Tablet Landscape)
        768: {
          slidesPerView: 3,
          spaceBetween: 24,
        },
        // When window width is >= 1024px (Desktop)
        1024: {
          slidesPerView: 4,
          spaceBetween: 30,
        },
      }}
      // --- RESPONSIVE CONFIGURATION END ---

      pagination={swipersMainConfig.pagination}
      mousewheel={swipersMainConfig.mousewheel}
      keyboard={swipersMainConfig.keyboard}
      autoplay={swipersMainConfig.autoplay}
      grabCursor={swipersMainConfig.grabCursor}
      className="homeQuizzesSlider py-4" // Added padding-y to prevent shadow cutoff
    >
      {renderedSlide}
    </Swiper>
  );
};

const renderSlide = (data, skeletonSize, sliderType, type, linkSlug) => {
  let renderedSlide = [];

  if (data.length > 0) {
    if (sliderType === "main") {
      renderedSlide = data.map((slide) => {
        return (
          <SwiperSlide
            key={slide.id}
            // Layout container with responsive height
            className="overflow-hidden rounded-lg shadow relative min-h-[250px] sm:min-h-[350px] md:min-h-[450px] lg:min-h-[150px]"
            style={{
              backgroundImage: "url(" + slide.image_url + ")",
              backgroundPosition: "right center",
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Gradient Overlay to make text readable */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

            {/* Content Wrapper */}
            <div className="relative z-10 flex flex-col justify-center h-full p-6 md:p-20">
              <div className="w-full max-w-[calc(100vw-6rem)] sm:max-w-md md:max-w-xl lg:max-w-3xl">
                {/* Subtitle: Changed to font-medium (lighter than bold) */}
                <h6 className="text-sm sm:text-lg md:text-xl lg:text-3xl text-white mb-2 md:mb-5 uppercase tracking-wider font-medium">
                  {slide.name}
                </h6>

                {/* Main Title: Changed to font-semibold (lighter than font-bold) */}
                <h3 className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-semibold text-white leading-tight break-words">
                  {slide.description}
                </h3>
              </div>
            </div>
          </SwiperSlide>
        );
      });
    } else {
      renderedSlide = data.map((slide) => {
        return (
          <SwiperSlide
            key={slide.id}
            className="overflow-hidden rounded-lg shadow"
          >
            <CardListItem
              item={slide}
              key={slide.id}
              linkSlug={linkSlug}
              cardType={type}
            />
          </SwiperSlide>
        );
      });
    }
  } else {
    for (let i = 1; i <= 4; i++) {
      renderedSlide.push(
        <SwiperSlide key={i} className="overflow-hidden rounded-lg shadow">
          <Skeleton skeletonSize={skeletonSize} />
        </SwiperSlide>
      );
    }
  }
  return renderedSlide;
};
