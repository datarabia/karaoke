import { useSearchParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import {useGlobalState} from "./GlobalState";
import { useState, useEffect } from 'react';
import axios from 'axios';


function Invite() {
  const [globalState, updateGlobalState] = useGlobalState()
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

    useEffect(() => {
    const playlist= searchParams.get('playlist')
    if(playlist) {
      updateGlobalState('listId', playlist);
      loadPlaylist(playlist)
      navigate('/list');
    }
}, [])

  const loadPlaylist = async (playlist) => {

    try {
      const response = await axios.get(globalState.url + `/playlist/` + playlist);
      updateGlobalState('selectedSystem', response.data.list_info.vendor );
     
    } catch (error) {
      console.error('Error fetching playlist:', error);
      setError(error.response?.status === 404
        ? 'Playlist not found'
        : 'Error loading playlist');
    } 
  };
} 
 


  export default Invite;