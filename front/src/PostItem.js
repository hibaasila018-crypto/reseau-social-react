import { useState } from "react";
import { useAuth } from "./AuthContext";
import { usePosts } from "./PostsContext";

export default function PostItem({ post }) {
  const [texte, setTexte] = useState("");
  const { user } = useAuth();
  const { toggleLike, addComment } = usePosts();

  const likes = post.likes || [];
  const commentaires = post.commentaires || [];
  const dejaAime = likes.includes(user.id);

  const handleComment = async (e) => {
    e.preventDefault();
    if (!texte.trim()) return;
    await addComment(post, {
      id: Date.now(),
      userId: user.id,
      auteur: user.nom,
      texte,
    });
    setTexte("");
  };

  return (
    <div className="post">
      <div className="post-auteur">
        <div className="avatar">{post.auteur?.charAt(0).toUpperCase()}</div>
        {post.auteur}
      </div>

      {post.image && <img className="post-image" src={post.image} alt="post" />}

      <div className="post-actions">
        <button
          className="btn-like"
          onClick={() => toggleLike(post, user.id)}
        >
          {dejaAime ? "❤️" : "🤍"} {likes.length}
        </button>
        <span>💬 {commentaires.length}</span>
      </div>

      <p className="post-texte">{post.texte}</p>

      <div className="commentaires">
        {commentaires.map((c) => (
          <p key={c.id}>
            <strong>{c.auteur}</strong> {c.texte}
          </p>
        ))}
      </div>

      <form className="comment-form" onSubmit={handleComment}>
        <input
          placeholder="Ajouter un commentaire..."
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
        />
        <button type="submit">Publier</button>
      </form>
    </div>
  );
}