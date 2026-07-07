export default function GenderDonut({ percent, label, value, tone }) {
  const color = tone === "purple" ? "#c9c3ff" : "#ffe58c";
  return (
    <div className="flex min-w-[150px] flex-1 flex-col items-center">
      <div className="grid size-40 place-items-center rounded-full" style={{ background: `conic-gradient(${color} ${percent}%, #ececef 0)` }}>
        <div className="grid size-[112px] place-items-center rounded-full bg-white text-3xl font-semibold">{percent}%</div>
      </div>
      <p className="mt-4 text-base font-semibold"><span style={{color}}>●</span> {value} <span className="font-normal text-gray-400">({label})</span></p>
    </div>
  );
}
