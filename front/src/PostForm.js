import { useState } from "react";
import { useAuth } from "./AuthContext";
import { usePosts } from "./PostsContext";

export default function PostForm() {
  const [texte, setTexte] = useState("");
  const [image, setImage] = useState("");
  const { user } = useAuth();
  const { addPost } = usePosts();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!texte.trim()) return;
    await addPost({
      userId: user.id,
      auteur: user.nom,
      texte,
      image,
      likes: [],
      commentaires: [],
    });
    setTexte("");
    setImage("");
  };

  return (
  <form className="post-form" onSubmit={handleSubmit}>
    <textarea placeholder="Quoi de neuf ?" value={texte} onChange={(e) => setTexte(e.target.value)} />
    <input placeholder="URL de l'image (optionnel)" value={image} onChange={(e) => setImage(e.target.value)} />
    <button type="submit">Publier</button>
  </form>
);
}