import  { useRef, useState, useEffect } from 'react';
import axios from 'axios';
import { Form, Button } from 'react-bootstrap';
import './App.css';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Don't forget to import the CSS!
import {useGlobalState} from "./GlobalState"


function Search() {

  const [searchQuery, setSearchQuery] = useState('');
  const [clearQuery, setClearQuery] = useState(false);
  const [searchType, setSearchType] = useState('title');
  const [placeHolder, setPlaceHolder] = useState('Search by title');
  const [isSystemSelected, setIsSystemSelected] = useState(false);
  const [systems, setSystems] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [globalState, updateGlobalState] = useGlobalState();
  const inputRef = useRef(null);

 useEffect(() => {
  
  if (isSystemSelected && inputRef.current) {
      inputRef.current.focus();
  }
  }, [isSystemSelected]);

  useEffect(() => {
    fetchSystems();
  }, []);

  const fetchSystems = async () => {
    try {
      const response = await axios.get(globalState.url + '/search/vendors');
      const data = Array.isArray(response.data) ? response.data : response.data.vendors || [];
      setSystems(data);
    } catch (error) {
      console.error('Error fetching systems:', error);
      setSystems([]);
    }
  };

  const addToSongList = async (title, artist, song_number) => {
    let message ='';
    try {

      const response = await axios.post(globalState.url + '/playlist/' + globalState.listId + '/songs',
        {
          'title': title,
          'artist': artist,
          'song_number': song_number,
          'vendor': globalState.selectedSystem
        }
      )

      message = 'Added ' + title;
      updateGlobalState('listId', response.data.listId);

    } catch (error) {
      console.error('Error fetching systems:', error);
      if (error.response.status == 409) {
        message = 'Record already in list';
    }} finally {
       toast(message);
    }

  }
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setResults([]);
      setHasSearched(false);
      inputRef.current.focus();
      return;
    }

    const timeoutId = setTimeout(() => {
      performSearch();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, searchType, globalState.selectedSystem]);


  useEffect(() => {
    setPlaceHolder('Search by ' + searchType);
    return;
  }, [searchType]);

  useEffect(() => {
    if (clearQuery === true) {
      setSearchQuery('');
      setClearQuery(false);
    }
    return;
  }, [clearQuery]);


  useEffect(() => {
    if (globalState.selectedSystem === '') {
      setIsSystemSelected(false);
    } else {
      setIsSystemSelected(true);
    }
    return;
  }, [globalState.selectedSystem]);

  const performSearch = async () => {
    setLoading(true);
    setHasSearched(true);

    try {
      const response = await axios.get(globalState.url + '/search/', {
        params: {
          query: searchQuery,
          searchType: searchType,
          system: globalState.selectedSystem
        }
      });
      setResults(response.data);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (

    <div>
    
                  <div className="card shadow-sm mb-4">
                    <div className="card-body">
           
            <div className="row g-3">
              <div className="col-md-4">
                {/* System Filter Select */}
                <select
                  className="form-select"
                  value={globalState.selectedSystem}
                  onChange={(e) => updateGlobalState('selectedSystem', e.target.value)}
                >
                  <option value="">Select a karaoke system...</option>
                  {systems.map((system) => (
                    <option key={system} value={system}>
                      {system}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-8">
                {/* Search Type Radio Buttons */}
                <div className="btn-group w-100" role="group">
                  <input
                    type="radio"
                    className="btn-check"
                    name="searchType"
                    id="searchSong"
                    value="title"
                    disabled={!isSystemSelected}
                    checked={searchType === 'title'}
                    onChange={(e) => setSearchType(e.target.value)}
                  />
                  <label className="btn btn-outline-primary" htmlFor="searchSong">
                    Title
                  </label>

                  <input
                    type="radio"
                    className="btn-check"
                    name="searchType"
                    id="searchArtist"
                    disabled={!isSystemSelected}
                    value="artist"
                    checked={searchType === 'artist'}
                    onChange={(e) => setSearchType(e.target.value)}
                  />
                  <label className="btn btn-outline-primary" htmlFor="searchArtist">
                    Artist
                  </label>
                </div>
              </div>
              <div className="input-group mb-3 mr-3">
                <input
                  ref={inputRef}
                  type="text"
                  className="form-control form-control-lg pe-5"
                  placeholder={placeHolder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  disabled={!isSystemSelected}
                  
                />
                <button
                  className="btn btn-primary"
                  onClick={(e) => setSearchQuery('')}
                   style={{ textDecoration: 'none', fontSize: '1.2rem', padding: '0.5rem 1rem' }}
                  title="Clear search"
                >
                  ×
                </button>
              </div>
            </div>
          </div>
          </div>


      {/* Loading Indicator */}
      {loading && (
        <div className="text-center my-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {/* Results */}
      {!loading && hasSearched && (
        <div className="card shadow-sm">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">
              {results.length} {results.length === 1 ? 'Song' : 'Songs'} Found in {globalState.selectedSystem}
            </h5>
          </div>
          <div className="card-body p-0">
            {results.length === 0 ? (
              <div className="text-center py-5 text-muted">
                <i className="bi bi-search" style={{ fontSize: '3rem' }}></i>
                <p className="mt-3">No songs found. Try a different search.</p>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: '80px' }}>Number</th>
                      <th>Title</th>
                      <th>Artist</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((song, index) => (
                      <tr key={song.id || index}>
                        <td className="text-center">
                          <Button className="btn btn-primary fixed-width-btn"
                            onClick={() => addToSongList(song.title, song.artist, song.number)}>{song.number || 'N/A'}</Button>
                        </td>
                        <td><strong>{song.title}</strong></td>
                        <td>{song.artist || 'Unknown'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Welcome Message */}
      {!hasSearched && searchQuery.trim() === '' && globalState.listId <1 && (
        <div className="card shadow-sm text-center">
          <div className="card-body py-5">
            <i className="bi bi-music-note-beamed" style={{ fontSize: '4rem', color: '#6c757d' }}></i>
            <h3 className="mt-3">Start Searching!</h3>
            <p className="text-muted">
              Select a karoke system and search type (title or artist) then type in the search field.
              Click the track number to add it to your playlist.  Toggle to 'Dark Mode' in low light enviroments.
            </p>
          </div>
        </div>
      )}
       <ToastContainer theme={globalState.theme? "dark" : "light"} autoClose="1000"/>
    </div>
    

  )
}

export default Search;