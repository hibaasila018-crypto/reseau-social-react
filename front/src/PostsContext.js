import { createContext, useContext, useReducer, useEffect } from "react";
import axios from "axios";

const PostsContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "SET_POSTS":
      return action.payload;
    case "ADD_POST":
      return [action.payload, ...state];
    default:
      return state;
  }
}

export function PostsProvider({ children }) {
  const [posts, dispatch] = useReducer(reducer, []);

  useEffect(() => {
    axios.get("http://localhost:5000/posts").then((res) =>
      dispatch({ type: "SET_POSTS", payload: [...res.data].reverse() })
    );
  }, []);

  const addPost = async (post) => {
    const res = await axios.post("http://localhost:5000/posts", post);
    dispatch({ type: "ADD_POST", payload: res.data });
  };

  return (
    <PostsContext.Provider value={{ posts, addPost }}>
      {children}
    </PostsContext.Provider>
  );
}

export const usePosts = () => useContext(PostsContext);