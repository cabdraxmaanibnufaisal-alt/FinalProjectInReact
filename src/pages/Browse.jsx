import React, {useEffect, useState} from 'react'
import { supabase } from '../lib/supabase'
import SkillCard from '../components/SkillCard'

const CATEGORIES = ['All', 'Coding', 'Design', 'Language', 'Soft skills', 'Other']

export const Browse = () => {
  const [skills, setSkills] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState ('All');
  const [loading, setLoading] = useState (true);

  useEffect(() => {
    async function loadSkills() {
      const {data,error} = await supabase
      .from('skills')
      .select('*')
      .order('created_at', { ascending: false});

      if(error) console.error(error);
      setSkills(data ?? []);
      setLoading(false);
     }
     loadSkills();
  },[]);

  const filtered = skills.filter(
    (s) => 
    (category === 'All' || s.category === category) && s.title.toLowerCase().includes (search.toLocaleLowerCase())
  );


  return (
    <>
    <h1 className='text-3xl font-bold'>Browse skills</h1>
    <input type="search" placeholder='Search skill...' value={search} onChange={(e) => setSearch(e.target.value)} 
    className='mt-6 w-full rounded-lg border border-slate-300 bg-white px-3 py-2'
    />
    <div className='mt-4 flex flex-wrap gap-2'>
      {CATEGORIES.map((c) => (
        <button key={c} onClick={() => setCategory(c)}
        className={category === c 
          ? 'rounded-full bg-teal-700 px-4 py-1 text-sm text-white'
          : 'rounded-full border border-teal-700 px-4 py-1 text-sm text-teal-700'
        }
        >
          {c}
          </button>
      ))}
        </div>

        <div className='mt-6'>
          {loading ? (
            <p>Loading...</p>
          ): filtered.length === 0 ? (
            <p className='textn-slate-500'>No skills found.</p>
          ): (
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'> 
            {filtered.map((s) => (
              <SkillCard key={s.id} skill={s} />
            ))}
             </div>
          )}

        </div>

    </>
  )
}


