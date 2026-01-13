export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
    <div className="flex flex-1 flex-col gap-3">
      <div className="bg-gray-500 w-full animate-pulse h-14 d-block"></div>
    </div>
  );
}
