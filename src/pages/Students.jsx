import { Plus, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import StudentTable from "../components/StudentTable";
import { students } from "../data/students";

export default function Students() {
 const [query,setQuery] = useState("");
 const [classFilter,setClassFilter] = useState("All Classes");
 const [page,setPage] = useState(1);
 const perPage = 12;
 const filtered = useMemo(()=>students.filter(s => (s.name.toLowerCase().includes(query.toLowerCase()) || s.roll.toLowerCase().includes(query.toLowerCase())) && (classFilter==="All Classes" || s.className.startsWith(classFilter))),[query,classFilter]);
 const pages = Math.max(1,Math.ceil(filtered.length/perPage));
 const rows = filtered.slice((page-1)*perPage,page*perPage);
 return (
  <div>
   <div className="mb-5 flex items-center justify-between"><h1 className="text-3xl font-semibold md:text-4xl">Students</h1><button className="flex items-center gap-3 font-medium">Add New <span className="grid size-10 place-items-center rounded-xl bg-white"><Plus/></span></button></div>
   <section className="card p-4 md:p-6">
    <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center">
     <h2 className="text-2xl">All Students List</h2>
     <div className="ml-auto flex w-full flex-wrap items-center gap-3 lg:w-auto">
      <button className="grid size-10 place-items-center"><SlidersHorizontal/></button>
      <label className="flex min-w-[220px] flex-1 items-center gap-2 rounded-full bg-shell px-4 py-2 lg:flex-none"><Search size={16} className="text-gray-400"/><input value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}} className="w-full bg-transparent text-sm outline-none" placeholder="Search by Name or roll."/></label>
      <select value={classFilter} onChange={e=>{setClassFilter(e.target.value);setPage(1)}} className="rounded-xl bg-shell px-4 py-2 text-sm text-gray-500"><option>All Classes</option><option>12</option><option>11</option><option>10</option><option>9</option></select>
     </div>
    </div>
    <StudentTable rows={rows}/>
    <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
      <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="rounded border px-3 py-1 disabled:opacity-40">Previous</button>
      <span>Page {page} of {pages}</span>
      <button disabled={page===pages} onClick={()=>setPage(p=>p+1)} className="rounded border px-3 py-1 disabled:opacity-40">Next</button>
    </div>
   </section>
  </div>
 )
}
