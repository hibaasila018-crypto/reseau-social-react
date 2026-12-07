import { useAuth } from "./AuthContext";
import { usePosts } from "./PostsContext";
import PostForm from "./PostForm";

export default function Home() {
  const { user, logout } = useAuth();
  const { posts } = usePosts();

  rreturn (
  <div className="home">
    <div className="home-header">
      <h1>Bienvenue {user.nom}</h1>
      <button className="btn-logout" onClick={logout}>Déconnexion</button>
    </div>

    <PostForm />

    {posts.map((p) => (
      <div className="post" key={p.id}>
        <div className="post-auteur">
          <div className="avatar">{p.auteur?.charAt(0).toUpperCase()}</div>
          {p.auteur}
        </div>
        {p.image && <img className="post-image" src={p.image} alt="post" />}
        <p className="post-texte">{p.texte}</p>
      </div>
    ))}
  </div>
);
}