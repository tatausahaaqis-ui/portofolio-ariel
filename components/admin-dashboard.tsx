"use client"

import { useState } from "react"
import { usePortfolio } from "@/lib/portfolio-context"
import { 
  Settings, 
  User, 
  FolderPlus, 
  Edit3, 
  Trash2, 
  Save, 
  X, 
  Plus,
  Terminal,
  ExternalLink
} from "lucide-react"

export function AdminDashboard() {
  const { isAdmin, data, updateData, t, language } = usePortfolio()
  const [activeTab, setActiveTab] = useState<"profile" | "projects">("profile")
  const [editingProject, setEditingProject] = useState<string | null>(null)
  const [newProject, setNewProject] = useState({ title: "", url: "", tech: "" })
  const [showAddProject, setShowAddProject] = useState(false)
  
  // Profile edit state
  const [profileForm, setProfileForm] = useState({
    name: data.name,
    titleId: data.title.id,
    titleEn: data.title.en,
    statusId: data.status.id,
    statusEn: data.status.en,
    email: data.contact.email,
    whatsapp: data.contact.whatsapp,
    addressId: data.contact.address.id,
    addressEn: data.contact.address.en,
    instagram: data.social.instagram,
    tiktok: data.social.tiktok,
    cvLink: data.cvLink,
    certificatesLink: data.certificatesLink,
    profileImage: data.profileImage
  })

  if (!isAdmin) return null

  const handleSaveProfile = () => {
    updateData({
      name: profileForm.name,
      title: { id: profileForm.titleId, en: profileForm.titleEn },
      status: { id: profileForm.statusId, en: profileForm.statusEn },
      contact: {
        email: profileForm.email,
        whatsapp: profileForm.whatsapp,
        address: { id: profileForm.addressId, en: profileForm.addressEn }
      },
      social: {
        instagram: profileForm.instagram,
        tiktok: profileForm.tiktok
      },
      cvLink: profileForm.cvLink,
      certificatesLink: profileForm.certificatesLink,
      profileImage: profileForm.profileImage
    })
  }

  const handleAddProject = () => {
    if (!newProject.title || !newProject.url) return
    
    const project = {
      id: Date.now().toString(),
      title: newProject.title,
      url: newProject.url,
      tech: newProject.tech.split(",").map(t => t.trim()).filter(Boolean)
    }
    
    updateData({ projects: [...data.projects, project] })
    setNewProject({ title: "", url: "", tech: "" })
    setShowAddProject(false)
  }

  const handleDeleteProject = (id: string) => {
    updateData({ projects: data.projects.filter(p => p.id !== id) })
  }

  const handleUpdateProject = (id: string, updates: Partial<{ title: string; url: string; tech: string[] }>) => {
    updateData({
      projects: data.projects.map(p => p.id === id ? { ...p, ...updates } : p)
    })
    setEditingProject(null)
  }

  return (
    <div className="fixed inset-0 z-40 overflow-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-background/95 backdrop-blur-sm" />
      
      {/* Dashboard Content */}
      <div className="relative min-h-screen pt-20 pb-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{t("adminPanel")}</h1>
              <p className="text-sm text-muted-foreground font-mono">root@portfolio:~$</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "profile"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <User className="w-4 h-4" />
              {t("editProfile")}
            </button>
            <button
              onClick={() => setActiveTab("projects")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === "projects"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <Settings className="w-4 h-4" />
              {t("editProjects")}
            </button>
          </div>

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="bg-card border border-border rounded-xl p-6 space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {language === "id" ? "Nama" : "Name"}
                  </label>
                  <input
                    type="text"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {language === "id" ? "Judul (ID)" : "Title (ID)"}
                  </label>
                  <input
                    type="text"
                    value={profileForm.titleId}
                    onChange={(e) => setProfileForm({ ...profileForm, titleId: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Title (EN)</label>
                  <input
                    type="text"
                    value={profileForm.titleEn}
                    onChange={(e) => setProfileForm({ ...profileForm, titleEn: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Status (ID)</label>
                  <input
                    type="text"
                    value={profileForm.statusId}
                    onChange={(e) => setProfileForm({ ...profileForm, statusId: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Status (EN)</label>
                  <input
                    type="text"
                    value={profileForm.statusEn}
                    onChange={(e) => setProfileForm({ ...profileForm, statusEn: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">WhatsApp</label>
                  <input
                    type="text"
                    value={profileForm.whatsapp}
                    onChange={(e) => setProfileForm({ ...profileForm, whatsapp: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {language === "id" ? "Alamat (ID)" : "Address (ID)"}
                  </label>
                  <input
                    type="text"
                    value={profileForm.addressId}
                    onChange={(e) => setProfileForm({ ...profileForm, addressId: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Instagram URL</label>
                  <input
                    type="url"
                    value={profileForm.instagram}
                    onChange={(e) => setProfileForm({ ...profileForm, instagram: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">TikTok URL</label>
                  <input
                    type="url"
                    value={profileForm.tiktok}
                    onChange={(e) => setProfileForm({ ...profileForm, tiktok: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">CV Link</label>
                  <input
                    type="url"
                    value={profileForm.cvLink}
                    onChange={(e) => setProfileForm({ ...profileForm, cvLink: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    {language === "id" ? "Link Sertifikat" : "Certificates Link"}
                  </label>
                  <input
                    type="url"
                    value={profileForm.certificatesLink}
                    onChange={(e) => setProfileForm({ ...profileForm, certificatesLink: e.target.value })}
                    className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  {language === "id" ? "Link Foto Profil" : "Profile Image Link"}
                </label>
                <input
                  type="url"
                  value={profileForm.profileImage}
                  onChange={(e) => setProfileForm({ ...profileForm, profileImage: e.target.value })}
                  className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              <button
                onClick={handleSaveProfile}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                <Save className="w-4 h-4" />
                {t("save")}
              </button>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === "projects" && (
            <div className="space-y-4">
              {/* Add Project Button */}
              <button
                onClick={() => setShowAddProject(true)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <FolderPlus className="w-4 h-4" />
                {t("addProject")}
              </button>

              {/* Add Project Form */}
              {showAddProject && (
                <div className="bg-card border border-primary/50 rounded-xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium">{t("addProject")}</h3>
                    <button
                      onClick={() => setShowAddProject(false)}
                      className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid gap-4">
                    <input
                      type="text"
                      placeholder={t("projectTitle")}
                      value={newProject.title}
                      onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <input
                      type="url"
                      placeholder={t("projectUrl")}
                      value={newProject.url}
                      onChange={(e) => setNewProject({ ...newProject, url: e.target.value })}
                      className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <input
                      type="text"
                      placeholder={t("projectTech")}
                      value={newProject.tech}
                      onChange={(e) => setNewProject({ ...newProject, tech: e.target.value })}
                      className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  <button
                    onClick={handleAddProject}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    <Plus className="w-4 h-4" />
                    {t("save")}
                  </button>
                </div>
              )}

              {/* Projects List */}
              {data.projects.map((project) => (
                <div key={project.id} className="bg-card border border-border rounded-xl p-4">
                  {editingProject === project.id ? (
                    <EditProjectForm
                      project={project}
                      onSave={(updates) => handleUpdateProject(project.id, updates)}
                      onCancel={() => setEditingProject(null)}
                      t={t}
                    />
                  ) : (
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-foreground truncate">{project.title}</h3>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-primary hover:underline flex items-center gap-1 mt-1"
                        >
                          {project.url.slice(0, 50)}...
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {project.tech.map((tech) => (
                            <span key={tech} className="px-2 py-0.5 rounded text-xs bg-secondary text-muted-foreground">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setEditingProject(project.id)}
                          className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(project.id)}
                          className="p-2 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function EditProjectForm({
  project,
  onSave,
  onCancel,
  t
}: {
  project: { title: string; url: string; tech: string[] }
  onSave: (updates: { title: string; url: string; tech: string[] }) => void
  onCancel: () => void
  t: (key: string) => string
}) {
  const [form, setForm] = useState({
    title: project.title,
    url: project.url,
    tech: project.tech.join(", ")
  })

  return (
    <div className="space-y-4">
      <input
        type="text"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <input
        type="url"
        value={form.url}
        onChange={(e) => setForm({ ...form, url: e.target.value })}
        className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <input
        type="text"
        value={form.tech}
        onChange={(e) => setForm({ ...form, tech: e.target.value })}
        className="w-full px-3 py-2 rounded-md bg-background border border-input text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <div className="flex gap-2">
        <button
          onClick={() => onSave({
            title: form.title,
            url: form.url,
            tech: form.tech.split(",").map(t => t.trim()).filter(Boolean)
          })}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Save className="w-4 h-4" />
          {t("save")}
        </button>
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium hover:bg-secondary/80 transition-colors"
        >
          <X className="w-4 h-4" />
          {t("cancel")}
        </button>
      </div>
    </div>
  )
}
