import React, { useEffect } from 'react'
import Navbar from '../../components/Navbar'
import { useState } from 'react'
import RateLimitedUI from '../../components/RateLimitedUI';
import axios from "axios";
import toast from 'react-hot-toast';
import NoteCard from '../../components/NoteCard';
import api from '../lib/axios';
import NotesNotFound from '../../components/NotesNotFound';
function HomePage() {
  const [isRateLimited,setisRateLimited]=useState(true);
  const [notes,setNotes]=useState([]);
  const [loading,setLoading]=useState(true);
  useEffect(()=>{
    const fetchNotes=async ()=>{
      try {
        const res=await api.get("/notes");
        
        console.log(res.data);
        setNotes(res.data);
        setisRateLimited(false);
      } catch (error) {
        console.log("Error fetching notes");
        if(error.response.status===429){
          setisRateLimited(true);
        }else{
          toast.error("Failed to load Notes");
        }
        
      }finally{
        setLoading(false);
      }
    }
    fetchNotes();
  },[]);
  return (
    <div className="min-h-screen">
      <Navbar/>
      {isRateLimited && <RateLimitedUI/>}
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {notes.length===0&&!isRateLimited&&<NotesNotFound/>}
        {loading && <div className="text-center text-primary py-10">Loading notes...</div> } 
        {notes.length>0&&!isRateLimited&&(
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
            {notes.map(note=>(
             <NoteCard key={note.id} note={note} setNotes={setNotes}/>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default HomePage
