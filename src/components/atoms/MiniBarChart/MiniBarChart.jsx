export function MiniBarChart({ color = "sky" }) {
  const colorMap = {
    sky: "bg-sky-400",
    violet: "bg-violet-400",
  };

  return (
    <div className="flex items-end gap-[3px] h-10">
      {[18, 16, 7, 14, 24, 30, 15, 7, 14, 26, 30, 25, 28].map((h, i) => (
        <span
          key={i}
          className={`
            w-[5px]
            ${colorMap[color]}
            dark:opacity-90
          `}
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  );
}

export default MiniBarChart;
