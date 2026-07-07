import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
const data = [
 {m:"Jan",income:580,expense:390},{m:"Feb",income:850,expense:560},{m:"Mar",income:550,expense:340},
 {m:"Apr",income:610,expense:420},{m:"May",income:720,expense:550},{m:"Jun",income:650,expense:410},
 {m:"Jul",income:820,expense:430},{m:"Aug",income:770,expense:340},{m:"Sep",income:900,expense:500},
 {m:"Oct",income:780,expense:440},{m:"Nov",income:580,expense:470},{m:"Dec",income:940,expense:620},
];
export default function EarningsChart() {
 return <div className="h-[300px] w-full">
  <ResponsiveContainer width="100%" height="100%">
   <LineChart data={data} margin={{top:10,right:10,left:-15,bottom:0}}>
    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eeeeF2"/>
    <XAxis dataKey="m" axisLine={false} tickLine={false}/>
    <YAxis domain={[0,1000]} ticks={[0,250,500,750,1000]} axisLine={false} tickLine={false} tickFormatter={v => v === 0 ? "0" : `${v}K`}/>
    <Tooltip contentStyle={{borderRadius:16,border:"1px solid #eee"}}/>
    <Line type="monotone" dataKey="income" stroke="#bceafb" strokeWidth={6} dot={false}/>
    <Line type="monotone" dataKey="expense" stroke="#c9c3ff" strokeWidth={6} dot={false}/>
   </LineChart>
  </ResponsiveContainer>
 </div>
}
