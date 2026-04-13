import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchPortfolioData, updateSettings, uploadFile, addProject, updateProject, deleteProject } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, Save, LogOut, Upload } from "lucide-react";

export function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const token = localStorage.getItem("admin_token") || "";

  useEffect(() => {
    fetchPortfolioData().then(setData).finally(() => setLoading(false));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    navigate("/admin/login");
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(data.settings, token);
    alert("Settings saved!");
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: "image" | "video", projectId?: number) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const { url } = await uploadFile(file, token);
    
    if (projectId !== undefined) {
      const updatedProjects = data.projects.map((p: any) => 
        p.id === projectId ? { ...p, image: url } : p
      );
      setData({ ...data, projects: updatedProjects });
    } else {
      setData({ ...data, settings: { ...data.settings, [type === "video" ? "hero_video" : "image"]: url } });
    }
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-display font-bold">Dashboard</h1>
          <Button variant="ghost" onClick={handleLogout} className="text-white/40 hover:text-white">
            <LogOut className="mr-2 w-4 h-4" /> Logout
          </Button>
        </div>

        <Tabs defaultValue="settings" className="space-y-8">
          <TabsList className="bg-white/5 border-white/10">
            <TabsTrigger value="settings">Settings</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
          </TabsList>

          <TabsContent value="settings">
            <Card className="glass border-white/10">
              <CardHeader><CardTitle>General Settings</CardTitle></CardHeader>
              <CardContent>
                <form onSubmit={handleSaveSettings} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/40">Name</label>
                      <Input 
                        value={data.settings.name} 
                        onChange={e => setData({...data, settings: {...data.settings, name: e.target.value}})}
                        className="bg-white/5 border-white/10"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/40">Role</label>
                      <Input 
                        value={data.settings.role} 
                        onChange={e => setData({...data, settings: {...data.settings, role: e.target.value}})}
                        className="bg-white/5 border-white/10"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40">Bio</label>
                    <Textarea 
                      value={data.settings.bio} 
                      onChange={e => setData({...data, settings: {...data.settings, bio: e.target.value}})}
                      className="bg-white/5 border-white/10 min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/40">Hero Video URL</label>
                    <div className="flex gap-4">
                      <Input 
                        value={data.settings.hero_video} 
                        onChange={e => setData({...data, settings: {...data.settings, hero_video: e.target.value}})}
                        className="bg-white/5 border-white/10"
                      />
                      <Button type="button" variant="outline" className="relative cursor-pointer">
                        <Upload className="w-4 h-4" />
                        <input 
                          type="file" 
                          className="absolute inset-0 opacity-0 cursor-pointer" 
                          onChange={e => handleFileUpload(e, "video")}
                        />
                      </Button>
                    </div>
                  </div>
                  <Button type="submit" className="bg-white text-black hover:bg-white/90">
                    <Save className="mr-2 w-4 h-4" /> Save Settings
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-display font-bold">Manage Projects</h2>
                <Button onClick={async () => {
                  const newProject = { title: "New Project", category: "Web", image: "", description: "", tags: [], github: "", link: "" };
                  await addProject(newProject, token);
                  const updated = await fetchPortfolioData();
                  setData(updated);
                }} className="bg-white text-black">
                  <Plus className="mr-2 w-4 h-4" /> Add Project
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-6">
                {data.projects.map((project: any) => (
                  <Card key={project.id} className="glass border-white/10">
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-4">
                          <div className="aspect-video rounded-xl overflow-hidden bg-white/5 relative group">
                            {project.image ? (
                              <img src={project.image} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-white/20">No Image</div>
                            )}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                              <Button variant="outline" className="relative">
                                <Upload className="mr-2 w-4 h-4" /> Change Image
                                <input 
                                  type="file" 
                                  className="absolute inset-0 opacity-0 cursor-pointer" 
                                  onChange={e => handleFileUpload(e, "image", project.id)}
                                />
                              </Button>
                            </div>
                          </div>
                        </div>
                        
                        <div className="md:col-span-2 space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <Input 
                              placeholder="Title"
                              value={project.title}
                              onChange={e => {
                                const updated = data.projects.map((p: any) => p.id === project.id ? {...p, title: e.target.value} : p);
                                setData({...data, projects: updated});
                              }}
                              className="bg-white/5 border-white/10"
                            />
                            <Input 
                              placeholder="Category"
                              value={project.category}
                              onChange={e => {
                                const updated = data.projects.map((p: any) => p.id === project.id ? {...p, category: e.target.value} : p);
                                setData({...data, projects: updated});
                              }}
                              className="bg-white/5 border-white/10"
                            />
                          </div>
                          <Textarea 
                            placeholder="Description"
                            value={project.description}
                            onChange={e => {
                              const updated = data.projects.map((p: any) => p.id === project.id ? {...p, description: e.target.value} : p);
                              setData({...data, projects: updated});
                            }}
                            className="bg-white/5 border-white/10"
                          />
                          <div className="flex justify-between items-center">
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm" onClick={() => updateProject(project.id, project, token)}>
                                <Save className="mr-2 w-4 h-4" /> Update
                              </Button>
                              <Button variant="destructive" size="sm" onClick={async () => {
                                if (confirm("Delete project?")) {
                                  await deleteProject(project.id, token);
                                  const updated = await fetchPortfolioData();
                                  setData(updated);
                                }
                              }}>
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
