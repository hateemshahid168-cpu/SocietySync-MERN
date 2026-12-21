const base=import.meta.env.VITE_API_URL || '/api';
export const getToken=()=>sessionStorage.getItem('ss_token');
export const setToken=t=>t?sessionStorage.setItem('ss_token',t):sessionStorage.removeItem('ss_token');
export async function api(path,method='GET',body){const token=getToken();const res=await fetch(base+path,{method,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});const data=await res.json();if(!res.ok)throw Error(data.error||'Request failed');return data;}
