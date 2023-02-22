import * as Progress from "@radix-ui/react-progress";

export default function SessionResumeProgress({ progress }) {
  return (
    <div className="fixed bottom-0 right-0 mr-8 mb-8">
      <p className="">Resuming session</p>
      <Progress.Root
        className="relative h-[8px] w-[300px] overflow-hidden rounded-full"
        style={{
          // Fix overflow clipping in Safari
          // https://gist.github.com/domske/b66047671c780a238b51c51ffde8d3a0
          transform: "translateZ(0)",
        }}
        value={66}
      >
        <Progress.Indicator
          className="ease-[cubic-bezier(0.65, 0, 0.35, 1)] h-full w-full bg-blue-600 transition-transform duration-[660ms]"
          style={{ transform: `translateX(-${100 - progress}%)` }}
        />
      </Progress.Root>
    </div>
  );
}
