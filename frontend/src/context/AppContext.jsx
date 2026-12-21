import {createContext,useContext,useEffect,useState,useRef,useCallback} from 'react';
import {api,getToken,setToken} from '../services/api.js';
const AppContext=createContext(null);
export function useApp(){return useContext(AppContext);}
export function AppProvider({children}){
 const [events,setEvents]=useState([]),[user,setUser]=useState(null),[registrations,setRegistrations]=useState([]),[joined,setJoined]=useState([]),[toasts,setToasts]=useState([]),[loading,setLoading]=useState(true);
 const toastId=useRef(0);
 const dismissToast=useCallback(id=>setToasts(p=>p.filter(t=>t.id!==id)),[]);
 const toast=useCallback((message,type='success')=>{const id=++toastId.current;setToasts(p=>[...p,{id,message,type}]);setTimeout(()=>dismissToast(id),4000);},[dismissToast]);
 const refresh=async()=>{setEvents(await api('/events'));if(getToken()){const s=await api('/state');setUser(s.user);setRegistrations(s.registrations);setJoined(s.joined);}};
 useEffect(()=>{refresh().catch(e=>{setToken(null);toast(e.message,'error');}).finally(()=>setLoading(false));},[]);
 const authenticate=async(path,data)=>{try{const r=await api(path,'POST',data);setToken(r.token);await refresh();return {ok:true,user:r.user};}catch(e){return {ok:false,error:e.message};}};
 const logout=()=>{setToken(null);setUser(null);setRegistrations([]);setJoined([]);};
 const mutate=async(path,method,body)=>{try{const r=await api(path,method,body);await refresh();return {ok:true,...r};}catch(e){toast(e.message,'error');return {ok:false,error:e.message};}};
 const value={events,user,registrations,joined,loading,role:user?.role||'student',profile:{name:user?.name||'Student'},toasts,toast,dismissToast,logout,login:d=>authenticate('/auth/login',d),signup:d=>authenticate('/auth/signup',d),addEvent:d=>mutate('/events','POST',d),updateEvent:(id,d)=>mutate('/events/'+id,'PUT',d),deleteEvent:id=>mutate('/events/'+id,'DELETE'),registerForEvent:(id,d)=>mutate('/events/'+id+'/register','POST',d),cancelRegistration:id=>mutate('/tickets/'+id,'DELETE'),toggleSociety:name=>mutate('/memberships','POST',{name}),resetDemo:()=>mutate('/reset','POST')};
 return <AppContext.Provider value={value}>{loading?<div role="status">Loading SocietySync…</div>:children}</AppContext.Provider>;
}
