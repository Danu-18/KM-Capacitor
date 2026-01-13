import { Swiper, SwiperSlide } from "swiper/react";
import Image from "next/image";
import { Pagination, A11y, EffectCards } from "swiper";
import "swiper/css/bundle";
import { useGetGreetingSliderQuery } from "../../../redux/apis/sliderApi";

const LoginSwiper = () => {
	const { data, error, isloading } = useGetGreetingSliderQuery();
	let renderedSlide = [];

	if (data) {
		const slides = data?.data?.slides?.data;
		renderedSlide = slides.map((slide) => {
			return (
				<SwiperSlide key={slide.id}>
					<div className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow p-5">
						<div className="px-4 py-5 sm:p-6">
							<Image
								src={slide.image_url}
								alt={slide.id}
								width={900}
								height={600}
								className="object-cover rounded-lg"
							/>
						</div>
						<div className="px-4 py-4 sm:px-6 text-center border-0">
							<p className="mt-1 text-2xl font-bold tracking-tight text-km-green sm:text-3xl lg:text-4xl">
								{slide.name}
							</p>
							<p className="mx-auto mt-5 max-w-xl text-xl text-black">
								{slide.description}
							</p>
						</div>
					</div>
				</SwiperSlide>
			);
		});
	}
	return (
		<Swiper
			id=""
			modules={[EffectCards]}
			// spaceBetween={50}
			// slidesPerView={1}
			// pagination={{ clickable: true }}
			// onSwiper={(swiper) => console.log(swiper)}
			// onSlideChange={() => console.log("slide change")}
			effect={"cards"}
			grabCursor={true}
		>
			{renderedSlide}
		</Swiper>
	);
};

export default LoginSwiper;
