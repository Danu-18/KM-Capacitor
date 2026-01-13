import { Transition } from "@headlessui/react";
import { XCircleIcon } from "@heroicons/react/20/solid";

// export const ErrorDialog = ({ message }) => {
// 	// let content = "";

// 	// if (!error && message) {
// 	return (
// 		<div className=" rounded-lg   text-base text-red-700 mb-3" role="alert">
// 			{message}
// 		</div>
// 	);
// 	// } else if (error) {
// 	// 	content = error
// 	// 		? `<div className="rounded-lg  text-base text-red-700 mb-3" role="alert" >${message}</div`
// 	// 		: "";

// 	// 	return <>{content}</>;
// 	// } else {
// 	// 	return <></>;
// 	// }
// };

export default function ErrorDialog({ message, messageList = [] }) {
	return (
		<div className="rounded-md bg-red-50 p-4 my-4">
			<div className="flex">
				<div className="flex-shrink-0">
					<XCircleIcon
						className="h-5 w-5 text-red-400"
						aria-hidden="true"
					/>
				</div>
				<div className="ml-3">
					{message && (
						<h3 className="text-sm font-medium text-red-800">
							{message}
						</h3>
					)}
					{messageList.length > 0 && (
						<div className="mt-2 text-sm text-red-700">
							<ul
								role="list"
								className="list-disc space-y-1 pl-5"
							>
								{messageList}
								<li>
									Your password must be at least 8 characters
								</li>
								<li>
									Your password must include at least one pro
									wrestling finishing move
								</li>
							</ul>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
