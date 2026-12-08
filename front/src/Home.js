import { useAuth } from "./AuthContext";
import { usePosts } from "./PostsContext";
import PostForm from "./PostForm";
import PostItem from "./PostItem";

export default function Home() {
  const { user, logout } = useAuth();
  const { posts } = usePosts();

  return (
    <div className="home">
      <div className="home-header">
        <h1>Bienvenue {user?.nom}</h1>
        <button className="btn-logout" onClick={logout}>
          Déconnexion
        </button>
      </div>

      <PostForm />

      {posts.map((p) => (
        <PostItem key={p.id} post={p} />
      ))}
    </div>
  );
}