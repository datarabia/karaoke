import { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import { useGlobalState } from "./GlobalState";
import { Button, Row, Col, Container } from 'react-bootstrap';
import { TrashFill, PencilSquare } from 'react-bootstrap-icons';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Don't forget to import the CSS!
import QRModal from './modals/QRModal';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import { useNavigate } from 'react-router-dom';
import './App.css';
import { ArrowRepeat } from 'react-bootstrap-icons';


function Playlist() {

  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [globalState, updateGlobalState] = useGlobalState();
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();
  const [save, setSave] = useState(false);
  const [listName, setListName] = useState('');
  const inputRef = useRef(null);


  useEffect(() => {
    if (save && inputRef.current) {
      inputRef.current.focus();
  }
  }, [save]);

  const handleCloseModal = () => {
    setShowModal(false);
  };

  function processSave() {
    if (!save) {
      setSave(!save);
      inputRef.current.focus();
    } else {
      updateName(listName);
    }
  }

   async function deleteAllTracks() {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.delete(globalState.url + `/playlist/` + globalState.listId + '/songs');
      await fetchPlaylist();

    } catch (error) {
      toast('Record not updated')

    } finally {
      setSave(false);
      setLoading(false);
      toast('List name updated');
    }
  }
  
  function generateURL() {
    return window.location.protocol + '//' + window.location.hostname;
  }

  const updateName = async (name) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.put(globalState.url + `/playlist/` + globalState.listId,
          {
          'name': name,
        }
      );
      fetchPlaylist();

    } catch (error) {
      toast('Record not updated')

    } finally {
      setSave(false);
      setLoading(false);
      toast('List name updated');
    }
  }

  const deleteTrack = async (name, songId) => {

    setLoading(true);
    setError(null);
    try {
      const response = await axios.delete(globalState.url + `/playlist/songs/` + songId);
      setPlaylist(response.data);
    } catch (error) {
      console.error('Error fetching playlist:', error);
      setError(error.response?.status === 404
        ? 'Playlist not found'
        : 'Error loading playlist');
    } finally {
      toast(name + ' deleted');
      fetchPlaylist();

    }
  };

    const resetAllTracks = async () => {

    setLoading(true);
    setError(null);
    try {
      const response = await axios.put(globalState.url + '/playlist/reset/' + globalState.listId);
    } catch (error) {
      console.error('Error fetching playlist:', error);
      setError(error.response?.status === 404
        ? 'Playlist not found'
        : 'Error loading playlist');
    } finally {
      toast('All tracks reset');
      fetchPlaylist();

    }
  };

  const markTrackPlayed = async (songId, played, song_number) => {

    setLoading(true);
    setError(null);
    try {
      const response = await axios.put(globalState.url + '/playlist/songs/' + songId + '/' + played);
      await navigator.clipboard.writeText(song_number);
      
    } catch (error) {
      console.error('Error fetching playlist:', error);
      setError(error.response?.status === 404
        ? 'Playlist not found'
        : 'Error loading playlist');
    } finally {
      toast('Track marked as played');
      fetchPlaylist();

    }
  };

  const fetchPlaylist = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setLoading(true);
    }
    setError(null);
    try {
      const response = await axios.get(globalState.url + `/playlist/` + globalState.listId);
      setPlaylist(response.data);
      setListName(response.data.list_info.name)
    } catch (error) {
      console.error('Error fetching playlist:', error);
      setError(error.response?.status === 404
        ? 'Playlist not found'
        : 'Error loading playlist');
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  }, [globalState.listId, globalState.url]);

  useEffect(() => {
    if (globalState.listId == 0) {
      navigate('/search');
      return;
    }

    fetchPlaylist();
    const refreshInterval = window.setInterval(() => {
      fetchPlaylist(false);
    }, 60_000);

    return () => window.clearInterval(refreshInterval);
  }, [fetchPlaylist, globalState.listId, navigate]);

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading playlist...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger text-center" role="alert">
          <i className="bi bi-exclamation-triangle" style={{ fontSize: '2rem' }}></i>
          <h4 className="mt-3">{error}</h4>
        </div>
      </div>
    );
  }

  if (!playlist) {
    return null;
  }

  return (
    <div>
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="input-group mb-3">
              <input
                ref={inputRef}
                type="text"
                className="form-control form-control-lg pe-5"
                value={listName}
                disabled={!save}
                onChange={(e) => setListName(e.target.value)}
              />
              <Button className="me-2" onClick={() => processSave()} title="Edit PlayList Title"><PencilSquare /></Button>
            </div>
          </div>

          <div className="row align-items-center">
            <div className="col-md-12 mb-2">
              <strong>Created:</strong> <span className="text-muted">{new Date(playlist.list_info.creation_time).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="row align-items-center">
            <div className="col-md-12">
              <div className="text-start">
                <strong>System:</strong><span className="ms-2">{playlist.list_info.vendor || 'Any'}</span>
              </div>
              <div className="text-end">
                <DropdownButton className="align-right me-2" id="dropdown-basic-button" title="Actions" >
                  <Dropdown.Item onClick={(e) => setShowModal(true)}>Share</Dropdown.Item>
                  <Dropdown.Item onClick={() => resetAllTracks()}>Reset Played Tracks</Dropdown.Item>
                  <Dropdown.Item onClick={() => deleteAllTracks()}>Delete All Tracks</Dropdown.Item>
                </DropdownButton>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Songs List */}
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">
            <i className="bi bi-music-note-list me-2"></i>
            Playlist Songs
          </h5>
          <span className="badge bg-light text-dark">
            {playlist.songs?.length || 0} songs
          </span>
          <Button className="btn" onClick={() => fetchPlaylist()} title="Refresh list"><ArrowRepeat /></Button>
        </div>

        <div className="card-body p-0">
          {!playlist.songs || playlist.songs.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-music-note" style={{ fontSize: '3rem' }}></i>
              <p className="mt-3">No songs in this playlist yet.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th style={{ width: '100px' }}>Number</th>
                    <th>Title</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {playlist.songs.map((song, index) => (
                    <tr key={song.playlist_song_id || index} className={song.played ? 'disabled-row text-decoration-line-through' : ''}>
                      <td className="text-center">
                        <Button className="btn fixed-width-btn" onClick={() => markTrackPlayed(song.songid, !song.played, song.song_number)} title="Mark track">{song.song_number}</Button>
                      </td>
                      <td>
                        <strong>{song.title}</strong>
                      </td>
                      <td className="text-end">
                        <Button className="btn btn-danger" disabled={song.played} onClick={() => deleteTrack(song.title, song.songid)} title="Delete this track"> <TrashFill /> </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>


      <ToastContainer theme={globalState.theme ? "dark" : "light"} autoClose="1000" />
      <QRModal
        showModal={showModal}
        onClose={handleCloseModal}
        title={'Join ' + playlist.list_info.name + ' Playlist'}
        url={generateURL() + '/invite?playlist=' + globalState.listId}
      />
    </div>
  );
}

export default Playlist;