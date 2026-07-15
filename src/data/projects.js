import smarthelmet from "../assets/images/projects/smarthelmet.png";
import shadowsos from "../assets/images/projects/shadowsos.png";
import signbridge from "../assets/images/projects/signbridge.png";
import facerecognition from "../assets/images/projects/facerecognition.png";
import breastcancer from "../assets/images/projects/breastcancer.png";
import iplmatchprediction from "../assets/images/projects/iplmatchprediction.png";
import carprice from "../assets/images/projects/carprice.png";
import diabetes from "../assets/images/projects/diabetes.png";

const projects = [
  {
    title: "AI-IoT Smart Helmet",
    image: smarthelmet,
    description:
      "An AI and IoT-based smart helmet for two-wheeler safety featuring accident detection, rider safety monitoring, rider authentication, and intelligent emergency response.",
    tech: ["Python", "AI", "IoT"],
    category: "AI & IoT",
    github: "https://github.com/Saritha416/AI-IoT-Smart-Helmet.git",
    demo: "",
    featured: true,
  },

  {
    title: "Shadow SOS",
    image: shadowsos,
    description:
      "An AI-powered silent emergency detection system designed to enhance personal safety by enabling discreet emergency alerts and instant emergency communication.",
    tech: ["React", "JavaScript", "AI"],
    category: "AI Application",
    github: "https://github.com/Saritha416/Shadow-SOS.git",
    demo: "https://shadow-sos.lovable.app",
    featured: true,
  },

  {
    title: "AI SignBridge",
    image: signbridge,
    description:
      "An AI-powered sign language translation system that bridges communication between hearing and speech-impaired individuals using computer vision.",
    tech: ["Python", "OpenCV", "Deep Learning"],
    category: "Computer Vision",
    github: "https://github.com/Saritha416/AI-SignBridge.git",
    demo: "",
    featured: true,
  },

  {
    title: "Face Recognition System",
    image: facerecognition,
    description:
      "A computer vision application that detects and recognizes human faces using image processing and machine learning techniques.",
    tech: ["Python", "OpenCV"],
    category: "Computer Vision",
    github: "https://github.com/Saritha416/face-recognition-system.git",
    demo: "",
    featured: false,
  },

  {
    title: "Breast Cancer Prediction",
    image: breastcancer,
    description:
      "A machine learning application that predicts breast cancer using classification algorithms trained on medical datasets.",
    tech: ["Python", "Scikit-learn"],
    category: "Machine Learning",
    github: "https://github.com/Saritha416/Breast-Cancer-Prediction.git",
    demo: "",
    featured: false,
  },

  {
    title: "IPL Match Winner Prediction",
    image: iplmatchprediction,
    description:
      "A predictive machine learning model that forecasts IPL match winners using historical cricket match statistics.",
    tech: ["Python", "Machine Learning"],
    category: "Machine Learning",
    github: "https://github.com/Saritha416/ipl-match-prediction.git",
    demo: "",
    featured: false,
  },

  {
    title: "Car Price Prediction",
    image: carprice,
    description:
      "A regression-based machine learning model that estimates car prices using multiple vehicle specifications and features.",
    tech: ["Python", "Scikit-learn"],
    category: "Regression",
    github: "https://github.com/Saritha416/car-price-prediction.git",
    demo: "",
    featured: false,
  },

  {
    title: "Diabetes Prediction",
    image: diabetes,
    description:
      "A predictive machine learning application that estimates diabetes risk using patient health parameters and classification models.",
    tech: ["Python", "Scikit-learn"],
    category: "Machine Learning",
    github: "https://github.com/Saritha416/diabetes-prediction.git",
    demo: "",
    featured: false,
  },
];

export default projects;