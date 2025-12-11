import { LoginPage } from "../LoginPage";

export default function LoginPageExample() {
  const handleLogin = (email: string, password: string) => {
    console.log("Login triggered:", { email, password });
  };

  const handleRegister = (name: string, email: string, password: string) => {
    console.log("Register triggered:", { name, email, password });
  };

  return <LoginPage onLogin={handleLogin} onRegister={handleRegister} />;
}
