import {useEffect,useState} from 'react';
export function useMeals(endpoint, attempt=0){
 const [state,setState]=useState({loading:true,error:'',meals:[]});
 useEffect(()=>{const controller=new AbortController();setState({loading:true,error:'',meals:[]});
 async function load(){try{const response=await fetch('https://www.themealdb.com/api/json/v1/1/'+endpoint,{signal:controller.signal});if(!response.ok)throw new Error('Request failed');const data=await response.json();if(!controller.signal.aborted)setState({loading:false,error:'',meals:data.meals||[]});}catch(e){if(!controller.signal.aborted)setState({loading:false,error:'Could not load recipes. Check your connection and try again.',meals:[]});}}load();return()=>controller.abort();},[endpoint,attempt]);return state;
}
