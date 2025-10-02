import { useState } from 'react';
import { ExternalLink, Github, X } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  url?: string;
  date: string;
  role: string;
  description?: string;
  fullDescription: string;
  githubUrl?: string; // <-- GitHub link added
}

const projects = [
  {
    id: 1,
    title: "Media Control Using Gesture Recognition",
    url: undefined,
    date: "2024",
    role: "Software Development/ ML",
    description: "Developed a gesture recognition system to control music playback using hand gestures detected via webcam, achieving a 95% accuracy rate.",
    fullDescription: "Created an interactive system to control music playback using only hand gestures, recognized via webcam in real time. Combined OpenCV, Mediapipe, and PyAutoGUI in Python to support intuitive controls like play, pause, next, and previous. Achieved over 95% recognition accuracy and significantly improved user experience by removing the need for physical input devices.",
    githubUrl: "https://github.com/Bellatrix24/Gesture-Recognition-based-media-control",
  },
  {
    id: 2,
    title: "Insights For 2024 Lok Sabha Elections Using Web-Scraping",
    url: undefined,
    date: "2024",
    role: "Software Development/Data Analysis",
    description: "Engineered a Python-based web scraping pipeline to extract and analyze real-time constituency-wise data from the 2024 Lok Sabha Election Results website.",
    fullDescription: "Developed a Python-based web scraping pipeline to extract and analyze real-time constituency-wise data from the 2024 Lok Sabha Election Results website. The project leveraged BeautifulSoup and Requests to structure large-scale electoral datasets, enabling dynamic insights into regional voting trends and candidate performance.",
    githubUrl: "https://github.com/Bellatrix24/Insights-For-2024-Lok-Sabha-Elections-Using-Web-Scraping",
  },
  {
    id: 3,
    title: "Handwritten Digit Recognizer",
    url: undefined,
    date: "2024",
    role: "ML",
    description: "Developed a tool to recognize handwritten digits using neural networks with TensorFlow, achieving a 98% accuracy rate.",
    fullDescription: "Developed a tool to recognize handwritten digits using neural networks with TensorFlow, achieving a 98% accuracy rate. The tool can train new models or load existing ones and predict digits from custom images. It leverages OpenCV, NumPy, and Matplotlib for processing and visualization, enhancing model flexibility by 70%.",
    githubUrl: "https://github.com/Bellatrix24/InkInference-A-Handwriting-Digits-Classifier",
  },
  {
    id: 4,
    title: "Intelli Health",
    url: undefined,
    date: "2023",
    role: "Research/ML",
    description: "Developed an AI-based diagnostic system that predicts potential medical conditions from structured input data using machine learning.",
    fullDescription: "Currently developing an AI-based diagnostic system as part of a research initiative focused on generating personalized health assessments using NLP and machine learning. The project utilizes Random Forest and K-Nearest Neighbors (KNN) models to predict potential medical conditions from structured input data, enabling early and non-invasive diagnosis.",
    githubUrl: "https://github.com/Bellatrix24/Intelli-Health",
  },
  {
    id: 5,
    title: "Neuron Building and Implementation",
    url: undefined,
    date: "2023",
    role: "ML",
    description: "Developed an Artificial Neural Network model to classify benign and malignant skin cancer types, achieving a classification accuracy of 92%.",
    fullDescription: "Designed and implemented an Artificial Neural Network model from the ground up to classify benign and malignant skin cancer cells. The project achieved 92% classification accuracy without using pre-built ML libraries like Scikit-learn, PyTorch, or TensorFlow. It relied solely on imported libraries for preprocessing and visualization, enhancing model transparency by 80%.",
    githubUrl: "https://github.com/SaumyaSingh/Neuron-Building-and-Implementation",
  },
];
interface ProjectsListProps {
  onSectionChange: (section: string) => void;
}

const ProjectsList = ({ onSectionChange }: ProjectsListProps) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <div className="fade-in p-6">
        <div className="flex items-center mb-8">
          <button
            onClick={() => onSectionChange('home')}
            className="mr-4 p-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
            aria-label="Back to home"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <h2 className="text-3xl font-light text-foreground stagger-in">Projects</h2>
        </div>
        
        <div className="space-y-12">{projects.map((project, index) => (
          <div 
            key={project.id} 
            className="group"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <button
              onClick={() => setSelectedProject(project)}
              className="project-link block text-left w-full"
            >
              <h3 className="text-lg font-medium text-foreground mb-2 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
            </button>
            
            <div className="mb-3">
              <p className="text-sm text-muted-foreground font-mono">
                {project.date} / {project.role}
              </p>
            </div>
            
            {project.description && (
              <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                {project.description}
              </p>
            )}
          </div>
        ))}
        </div>
      </div>

      {/* Project Detail Popup */}
      {selectedProject && (
        <div className="fixed inset-0 bg-background/95 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className="bg-surface border border-border rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto project-popup">
            <div className="p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-medium text-foreground mb-2">
                    {selectedProject.title}
                  </h2>
                  <p className="text-sm text-muted-foreground font-mono">
                    {selectedProject.date} / {selectedProject.role}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Full Description */}
              <div className="mb-8">
                <p className="text-base text-foreground leading-relaxed">
                  {selectedProject.fullDescription}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                )}
                {selectedProject.githubUrl && selectedProject.githubUrl.length > 0 && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-muted text-muted-foreground rounded-md text-sm font-medium hover:text-foreground transition-colors"
                  >
                    <Github size={16} />
                    View Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectsList;
