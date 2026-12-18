import { Link } from "react-router-dom";
import { Globe } from "../../components/Globe";
import { useNavyBody } from "../../components/useNavyBody";

export function Welcome() {
  useNavyBody();
  return (
    <main className="screen hero">
      <Globe />
      <p className="eyebrow">The Victor Olubodun’s Brand</p>
      <h1>
        My inner world is my <em>greatest project</em>, and I refuse to build on an <em>unstable foundation.</em>
      </h1>
      <p className="pill">Welcome to The Inner World Project.</p>
      <Link className="btn" to="/signin">Begin</Link>
      <p className="note">By invitation only. You will sign in with the email I invited.</p>
    </main>
  );
}
