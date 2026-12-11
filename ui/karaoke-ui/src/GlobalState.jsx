import { useState, createContext, useContext } from "react"

// The initial state, you can setup any properties initilal values here.
const listId = (localStorage.getItem('listId')!=null? JSON.parse(localStorage.getItem('listId')): 0);
const selectedSystem = (localStorage.getItem('selectedSystem')!=null? JSON.parse(localStorage.getItem('selectedSystem')): '');
const theme = (localStorage.getItem('theme')!=null? JSON.parse(localStorage.getItem('theme')): true);
const initialState = {
    listId: listId,
    selectedSystem: selectedSystem,
    theme: theme,
    url: '/api'
}

// create the context object for delivering your state across your app.
const GlobalContext = createContext(null)

// custom component to provide the state to your app
export const GlobalState = props => {
  // declare the GlobalState
  const [globalState, setGlobalState] = useState(initialState);

  // create a function that'll make it easy to update one state property at a time
  const updateGlobalState = (key, newValue) => {
    setGlobalState(oldState => {
      if (oldState[key] !== newValue) {
        const newState = { ...oldState }
        newState[key] = newValue
        localStorage.setItem(key, JSON.stringify(newValue));
        return newState
      } else {
        return oldState
      }
    })
  }

  return (
    <GlobalContext.Provider value={[globalState, updateGlobalState]}>{props.children}</GlobalContext.Provider>
  )
}

// custom hook for retrieving the provided state
export const useGlobalState = () => useContext(GlobalContext)
