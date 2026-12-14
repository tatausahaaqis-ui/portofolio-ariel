"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { FloatingContactWidget } from "@/components/floating-contact-widget"

type Language = "id" | "en"
type Theme = "light" | "dark"

interface PortfolioData {
  name: string
  title: {
    id: string
    en: string
  }
  status: {
    id: string
    en: string
  }
  profileImage: string
  cvLink: string
  certificatesLink: string
  contact: {
    email: string
    whatsapp: string
    address: {
      id: string
      en: string
    }
  }
  social: {
    instagram: string
    tiktok: string
  }
  timeline: Array<{
    id: string
    period: string
    title: {
      id: string
      en: string
    }
    description: {
      id: string
      en: string
    }
  }>
  techStack: string[]
  projects: Array<{
    id: string
    title: string
    url: string
    description?: {
      id: string
      en: string
    }
    tech: string[]
  }>
}

const defaultData: PortfolioData = {
  name: "MUHAMMAD KHAIRIL ZIBRAN",
  title: {
    id: "IT Professional & Full-Stack Developer",
    en: "IT Professional & Full-Stack Developer"
  },
  status: {
    id: "Software Developer & Guru Multimedia • Mahasiswa IT Aktif",
    en: "Software Developer & Multimedia Teacher • Active IT Student"
  },
  profileImage: "https://images.weserv.nl/?url=drive.google.com/uc?id=1us8k56NN_QOe-3q8RLN0NfvRysVISlJD",
  cvLink: "https://drive.google.com/file/d/15Tkh6t2Oqe-wNhfUVP3iuA4QAzNdVrRn/view?usp=drive_link",
  certificatesLink: "https://drive.google.com/file/d/128PqnhJaIRAQkA_SDHTIXx1fdRX5aMu6/view?usp=drive_link",
  contact: {
    email: "ariel160505@gmail.com",
    whatsapp: "0831-4748-1830",
    address: {
      id: "Bogor, Jawa Barat",
      en: "Bogor, West Java"
    }
  },
  social: {
    instagram: "https://www.instagram.com/mkz_khairi?igsh=MTZkYjhjcW94ejF3NQ==",
    tiktok: "https://www.tiktok.com/@khairi_mkz?_r=1&_t=ZS-9BwMQJIYnrt"
  },
  timeline: [
    {
      id: "0",
      period: "2026 - Present",
      title: {
        id: "Software Developer",
        en: "Software Developer"
      },
      description: {
        id: "Yayasan Am Badar (Masa Jabatan 26 Juni 2026 – 25 Juni 2028). Transformasi digital & pengembangan sistem.",
        en: "Yayasan Am Badar (Term: June 26, 2026 – June 25, 2028). Digital transformation & systems development."
      }
    },
    {
      id: "1",
      period: "2026 - Present",
      title: {
        id: "SMP Al-AqSyar Islamic School Bogor",
        en: "SMP Al-AqSyar Islamic School Bogor"
      },
      description: {
        id: "Guru Multimedia",
        en: "Multimedia Teacher"
      }
    },
    {
      id: "2",
      period: "2024 - Present",
      title: {
        id: "Universitas Pamulang",
        en: "Pamulang University"
      },
      description: {
        id: "S1 Teknik Informatika. Ketua Kelas Aktif.",
        en: "Bachelor of Informatics Engineering. Active Class Chairman."
      }
    },
    {
      id: "3",
      period: "2024 - 2025",
      title: {
        id: "SMK Al-AqSyar Islamic School Bogor",
        en: "SMK Al-AqSyar Islamic School Bogor"
      },
      description: {
        id: "Staf Tata Usaha (Full-time)",
        en: "Administration Staff (Full-time)"
      }
    },
    {
      id: "4",
      period: "2020 - 2023",
      title: {
        id: "SMK Al-Aqsyar",
        en: "SMK Al-Aqsyar"
      },
      description: {
        id: "Jurusan TKJ. Ketua OSIS (2021-2022). Pemain Futsal & Basket.",
        en: "Computer Network Engineering. Student Council President (2021-2022). Futsal & Basketball player."
      }
    },
    {
      id: "5",
      period: "2022",
      title: {
        id: "PT Ciomas Adisatwa (Japfa Group)",
        en: "PT Ciomas Adisatwa (Japfa Group)"
      },
      description: {
        id: "Marketing Intern / PKL (2 Bulan)",
        en: "Marketing Intern (2 Months)"
      }
    }
  ],
  techStack: [
    "JavaScript",
    "React/Next.js",
    "Tailwind CSS",
    "RFID & IoT Systems",
    "ESP32",
    "Network Architecture",
    "Systems Automation",
    "Public Speaking",
    "Leadership"
  ],
  projects: [
    {
      id: "1",
      title: "Absen RFID Guru Karyawan AQIS",
      url: "https://v0-attendance-and-card-system.vercel.app/",
      tech: ["RFID", "Next.js", "IoT"]
    },
    {
      id: "2",
      title: "Portal Keuangan AQIS",
      url: "https://vercel.com/ariels-projects-69c30b97/v0-financial-management-portal",
      tech: ["React", "Finance", "Dashboard"]
    },
    {
      id: "3",
      title: "Solo Learn Belajar Siswa",
      url: "https://projek-app-sololearn.vercel.app/",
      tech: ["Education", "Next.js", "Learning"]
    },
    {
      id: "4",
      title: "Manajemen Keuangan Warung Masa Lalu",
      url: "https://v0-474515.vercel.app/",
      tech: ["Finance", "Management", "React"]
    },
    {
      id: "5",
      title: "PORTAL PKL SISWA AQIS",
      url: "https://smk-al-aqsyar.my.canva.site/pkl-smk-alaqsyar-2025",
      description: {
        id: "Portal panduan dan informasi Pelaksanaan Praktik Kerja Lapangan (PKL) siswa SMK Al-Aqsyar.",
        en: "Information and guidance portal for student internship programs at SMK Al-Aqsyar."
      },
      tech: ["Canva Web", "Management System"]
    },
    {
      id: "6",
      title: "WEB RUANG SISWA BY TATA USAHA AQIS",
      url: "https://sites.google.com/view/ruang-kelas-smkaqis/beranda?authuser=0",
      description: {
        id: "Platform digital Ruang Siswa yang dikelola oleh Tata Usaha untuk integrasi kelas dan informasi akademik.",
        en: "Student Portal digital platform managed by Administration Staff for classroom integration and academic info."
      },
      tech: ["Google Sites", "Academic Management"]
    }
  ]
}

const translations = {
  id: {
    downloadCV: "Download CV",
    allCertificates: "Lihat Sertifikat",
    about: "Tentang",
    experience: "Pengalaman",
    services: "Layanan",
    showcase: "Showcase",
    projects: "Karya",
    blog: "Blog",
    tools: "Tools Gratis",
    contact: "Kontak",
    techStack: "Tech Stack",
    timeline: "Timeline",
    liveProjects: "Karya Pilihan",
    visitProject: "Lihat Karya",
    email: "Email",
    whatsapp: "WhatsApp",
    address: "Alamat",
    socialMedia: "Media Sosial",
    adminLogin: "[ sudo login ]",
    password: "Password",
    login: "Login",
    cancel: "Batal",
    adminPanel: "Panel Admin",
    logout: "Logout",
    editProfile: "Edit Profil",
    addProject: "Tambah Proyek",
    editProjects: "Edit Proyek",
    save: "Simpan",
    delete: "Hapus",
    projectTitle: "Judul Proyek",
    projectUrl: "URL Proyek",
    projectTech: "Teknologi (pisahkan dengan koma)",
    lightMode: "Mode Terang",
    darkMode: "Mode Gelap",
    indonesian: "Indonesia",
    english: "English"
  },
  en: {
    downloadCV: "Download CV",
    allCertificates: "All Certificates",
    about: "About",
    experience: "Experience",
    services: "Services",
    showcase: "Showcase",
    projects: "Works",
    blog: "Blog",
    tools: "Free Tools",
    contact: "Contact",
    techStack: "Tech Stack",
    timeline: "Timeline",
    liveProjects: "Featured Works",
    visitProject: "View Work",
    email: "Email",
    whatsapp: "WhatsApp",
    address: "Address",
    socialMedia: "Social Media",
    adminLogin: "[ sudo login ]",
    password: "Password",
    login: "Login",
    cancel: "Cancel",
    adminPanel: "Admin Panel",
    logout: "Logout",
    editProfile: "Edit Profile",
    addProject: "Add Project",
    editProjects: "Edit Projects",
    save: "Save",
    delete: "Delete",
    projectTitle: "Project Title",
    projectUrl: "Project URL",
    projectTech: "Technologies (comma separated)",
    lightMode: "Light Mode",
    darkMode: "Dark Mode",
    indonesian: "Indonesian",
    english: "English"
  }
}

interface PortfolioContextType {
  language: Language
  setLanguage: (lang: Language) => void
  theme: Theme
  setTheme: (theme: Theme) => void
  data: PortfolioData
  updateData: (newData: Partial<PortfolioData>) => void
  t: (key: keyof typeof translations.en) => string
  isAdmin: boolean
  login: (password: string) => boolean
  logout: () => void
}

const PortfolioContext = createContext<PortfolioContextType | null>(null)

const ADMIN_PASSWORD = "adminzibran"

// Bump this whenever defaultData changes so stale browser copies are replaced.
const DATA_STORAGE_KEY = "portfolio-data-v3"
const LEGACY_DATA_KEYS = ["portfolio-data", "portfolio-data-v2"]

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("id")
  const [theme, setTheme] = useState<Theme>("light")
  const [data, setData] = useState<PortfolioData>(defaultData)
  const [isAdmin, setIsAdmin] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load from localStorage
    const savedLang = localStorage.getItem("portfolio-language") as Language
    const savedTheme = localStorage.getItem("portfolio-theme") as Theme
    LEGACY_DATA_KEYS.forEach((key) => localStorage.removeItem(key))
    const savedData = localStorage.getItem(DATA_STORAGE_KEY)
    const savedAdmin = localStorage.getItem("portfolio-admin")

    if (savedLang) setLanguage(savedLang)
    if (savedTheme) setTheme(savedTheme)
    if (savedData) {
      try {
        setData({ ...defaultData, ...JSON.parse(savedData) })
      } catch {
        localStorage.removeItem(DATA_STORAGE_KEY)
      }
    }
    if (savedAdmin === "true") setIsAdmin(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    localStorage.setItem("portfolio-language", language)
  }, [language, mounted])

  useEffect(() => {
    if (!mounted) return
    localStorage.setItem("portfolio-theme", theme)
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [theme, mounted])

  useEffect(() => {
    if (!mounted) return
    localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(data))
  }, [data, mounted])

  const updateData = (newData: Partial<PortfolioData>) => {
    setData(prev => ({ ...prev, ...newData }))
  }

  const t = (key: keyof typeof translations.en) => {
    return translations[language][key]
  }

  const login = (password: string) => {
    if (password === ADMIN_PASSWORD) {
      setIsAdmin(true)
      localStorage.setItem("portfolio-admin", "true")
      return true
    }
    return false
  }

  const logout = () => {
    setIsAdmin(false)
    localStorage.removeItem("portfolio-admin")
  }

  // Set initial theme on mount
  useEffect(() => {
    if (!mounted) return
    if (theme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [mounted, theme])

  return (
    <PortfolioContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        setTheme,
        data,
        updateData,
        t,
        isAdmin,
        login,
        logout
      }}
    >
      {children}
      <FloatingContactWidget />
    </PortfolioContext.Provider>
  )
}

export function usePortfolio() {
  const context = useContext(PortfolioContext)
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider")
  }
  return context
}
