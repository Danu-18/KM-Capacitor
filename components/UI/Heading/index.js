const HeadingSection = ({
	title,
	subtitle,
	desc,
	loading,
	titleColor,
	descColor,
	subtitleColor,
}) => {
	const loadingClass = loading ? "loading" : "";

	titleColor = titleColor ? titleColor : "text-km-fontColorLight";
	descColor = descColor ? descColor : "text-km-fontColorDark";
	subtitleColor = subtitleColor ? subtitleColor : "text-km-fontColorDark";

	return (
		<div className=" pb-5">
			{title && (
				<h3
					className={`text-xl font-semibold leading-6  inline-block ${
						loadingClass + " " + titleColor
					}`}
				>
					{!loading && title}
				</h3>
			)}
			{subtitle && (
				<h4
					className={`text-lg font-semibold leading-6 ${subtitleColor}`}
				>
					{subtitle}
				</h4>
			)}
			{desc && <p className={`mt-2  text-base ${descColor}`}>{desc}</p>}
		</div>
	);
};

export default HeadingSection;
