
import { BrainCircuit, Database, Activity, Cpu } from 'lucide-react'

export default function About() {
  const details = [
    {
      icon: Database,
      title: 'Dataset',
      description: 'Cardiovascular disease dataset containing patient health indicators.'
    },
    {
      icon: BrainCircuit,
      title: 'Artificial Neural Network',
      description: 'MLPClassifier with two hidden layers containing 64 and 32 neurons.'
    },
    {
      icon: Activity,
      title: 'Preprocessing',
      description: 'StandardScaler is used to normalize input features before ANN prediction.'
    },
    {
      icon: Cpu,
      title: 'Backend',
      description: 'Python FastAPI serves the trained machine learning pipeline.'
    }
  ]

  return (
    <div className="about-page">
      <div className="page-heading">
        <h2>About CardioAI</h2>
        <p>Understanding the technology behind the prediction system.</p>
      </div>

      <div className="about-hero">
        <BrainCircuit size={42} />
        <h2>Artificial Intelligence in Healthcare</h2>
        <p>
          CardioAI is an academic machine learning application designed
          to demonstrate cardiovascular disease classification using
          an Artificial Neural Network.
        </p>
      </div>

      <div className="about-grid">
        {details.map(({ icon: Icon, title, description }) => (
          <div className="about-card" key={title}>
            <div className="stat-icon blue"><Icon size={24} /></div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>

      <div className="info-card">
        <h3>Model Architecture</h3>
        <div className="architecture">
          <span>11 Inputs</span>
          <span>64 Neurons</span>
          <span>32 Neurons</span>
          <span>1 Output</span>
        </div>
        <p className="architecture-note">
          StandardScaler → MLPClassifier → Binary Classification
        </p>
      </div>

      <p className="footer-note">
        This application is intended for educational and research purposes.
        It does not provide a clinical diagnosis.
      </p>
    </div>
  )
}
