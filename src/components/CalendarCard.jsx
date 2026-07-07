const days = Array.from({length:31},(_,i)=>i+1);
export default function CalendarCard() {
 return <div className="card p-5">
  <div className="mb-6 flex justify-between text-gray-400"><button>‹</button><b className="text-gray-700">September 2021</b><button>›</button></div>
  <div className="grid grid-cols-7 gap-y-4 text-center text-sm">
   {["SUN","MON","TUE","WED","THU","FRI","SAT"].map(d=><span key={d} className="text-[10px] tracking-widest text-gray-400">{d}</span>)}
   {days.map(d=><span key={d} className={`mx-auto grid size-7 place-items-center rounded-full ${d===19?"bg-[#f04b2f] text-white":""}`}>{d}</span>)}
  </div>
  <button className="mt-5 rounded-lg bg-shell px-3 py-2 text-xs text-gray-500">Manage Calendar</button>
 </div>
}
