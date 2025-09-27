export function VideoCard(props :any) {
  return (
    <div>
      <img className="w-full rounded-xl" src="/img.png" alt="no image" />
      <div className="grid grid-cols-12 mt-3">
        <div className="col-span-1">
          <img className="rounded-full w-20 h-20" src="/img.png" alt="No image" />
        </div>
        <div className="col-span-11 pl-5">
          <div className="text-gray-600 text-base font-semibold">
            {props.title} 
          </div>
          <div className="text-gray-600 text-base">
            {props.author}<br />
            {props.views} | {props.timestamp}
          </div>
        </div>
      </div>
    </div>
  );
}
