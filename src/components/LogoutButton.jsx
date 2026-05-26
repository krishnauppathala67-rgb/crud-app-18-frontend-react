import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function LogoutButton({ onLogout }) {

  const logout = async () => {
    await signOut(auth);

    alert("Logged out");

    onLogout();
  };

  return (
    <button onClick={logout}>
      Logout
    </button>
  );
}

export default LogoutButton;