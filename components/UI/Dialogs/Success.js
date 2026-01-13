import { CheckCircleIcon, XMarkIcon } from "@heroicons/react/20/solid";
import { Button } from "../Button";

export default function SuccessDialog({
	title,
	desc,
	allowDismiss = false,
	allowClose = false,
}) {
	return (
		<div className="rounded-md bg-green-50 p-4 my-4">
			<div className="flex">
				<div className="flex-shrink-0">
					<CheckCircleIcon
						className="h-5 w-5 text-green-400"
						aria-hidden="true"
					/>
				</div>
				<div className="ml-3">
					{title && (
						<h3 className="text-sm font-medium text-green-800">
							{title}
						</h3>
					)}

					{desc && (
						<div className="mt-2 text-sm text-green-700">
							<p>{desc}</p>
						</div>
					)}
					{allowDismiss && (
						<Button className="rounded-md bg-green-50 px-2 py-1.5 text-sm font-medium text-green-800 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:ring-offset-green-50">
							View status
						</Button>
					)}
					{allowDismiss && (
						<div className="mt-4">
							<div className="-mx-2 -my-1.5 flex">
								<Button className="ml-3 rounded-md bg-green-50 px-2 py-1.5 text-sm font-medium text-green-800 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:ring-offset-green-50">
									Dismiss
								</Button>
							</div>
						</div>
					)}
					{allowClose && (
						<div className="ml-auto pl-3">
							<div className="-mx-1.5 -my-1.5">
								<Button className="inline-flex rounded-md bg-green-50 p-1.5 text-green-500 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2 focus:ring-offset-green-50">
									<span className="sr-only">Dismiss</span>
									<XMarkIcon
										className="h-5 w-5"
										aria-hidden="true"
									/>
								</Button>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
