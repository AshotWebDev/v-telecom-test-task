import React from "react";
import statisticCardBacgroundImg from "/assets/images/statisticCards/statisticCardBacground.png";

function StatisticCard({ card }) {
  const { title, value, change, changeType, icon: Icon } = card;

  const changeStyles = {
    positive: "bg-cyan-400 text-white",
    negative: "bg-red-500 text-white",
    neutral: "bg-yellow-400 text-white",
  };

  return (
    <div style={{backgroundImage: `url(${statisticCardBacgroundImg})`}} className="relative overflow-hidden rounded-md bg-[#7e74c8] py-6 px-6 text-white bg-cover">
      <div className="relative z-10 flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-start flex-col gap-4">
            <h3 className="text-sm font-semibold tracking-wide opacity-90">{title}</h3>
          <div className="text-3xl font-bold">{value}</div>
          </div>
          <div className="flex h-14 w-14 items-center  justify-center rounded-full bg-white/20">
            {Icon && <Icon className="h-6 w-6" />}
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span
            className={`rounded-md px-2 py-0.5 text-xs font-semibold ${changeStyles[changeType]}`}
          >
            {change}
          </span>
          <span className="opacity-90">From previous period</span>
        </div>
      </div>
    </div>
  );
}

export default StatisticCard;
