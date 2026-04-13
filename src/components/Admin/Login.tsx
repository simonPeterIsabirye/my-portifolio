import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const { token } = await login(password);
      localStorage.setItem("admin_token", token);
      navigate("/admin");
    } catch (err) {
      setError("Invalid password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6">
      <Card className="w-full max-w-md glass border-white/10">
        <CardHeader>
          <CardTitle className="text-2xl font-display font-bold text-center">Admin Access</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Input
                type="password"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white/5 border-white/10 text-white"
              />
              {error && <p className="text-red-500 text-xs">{error}</p>}
            </div>
            <Button type="submit" className="w-full bg-white text-black hover:bg-white/90">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
