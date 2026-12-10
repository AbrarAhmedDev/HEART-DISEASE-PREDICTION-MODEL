
import { Link } from 'react-router-dom'
import {
  Activity,
  BrainCircuit,
  HeartPulse,
  ShieldCheck,
  ArrowRight,
  Users,
  Stethoscope,
  ChartNoAxesCombined
} from 'lucide-react'

function Dashboard() {
  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div>
          <span className="hero-tag">
            <HeartPulse size={16} /> AI POWERED HEALTHCARE
          </span>

          <h1>
            Cardiovascular Disease
            <span> Prediction System</span>
          </h1>

          <p>
            Analyze patient health information using an Artificial Neural
            Network (ANN) to estimate the possibility of cardiovascular disease.
          </p>

          <Link to="/prediction" className="primary-btn">
            Start New Prediction <ArrowRight size={18} />
          </Link>
        </div>

        <div className="hero-icon">
          <HeartPulse size={110} strokeWidth={1.2} />
        </div>
      </section>

      <section className="dashboard-stats">
        <div className="stat-card">
          <div className="stat-icon blue">
            <BrainCircuit size={24} />
          </div>
          <div>
            <h3>ANN</h3>
            <p>Machine Learning Model</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <Activity size={24} />
          </div>
          <div>
            <h3>11</h3>
            <p>Patient Input Features</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h3>AI Based</h3>
            <p>Prediction Support</p>
          </div>
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>System Overview</h2>
            <p>Explore the main features of the prediction system.</p>
          </div>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <Stethoscope size={25} />
            </div>
            <h3>Patient Assessment</h3>
            <p>
              Enter patient information including age, blood pressure,
              cholesterol, glucose and lifestyle details.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <BrainCircuit size={25} />
            </div>
            <h3>ANN Analysis</h3>
            <p>
              The trained Artificial Neural Network processes the provided
              patient features to generate a prediction.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <ChartNoAxesCombined size={25} />
            </div>
            <h3>Prediction Results</h3>
            <p>
              View the model's predicted class and probability returned by
              the backend.
            </p>
          </div>
        </div>
      </section>

      <section className="dashboard-bottom">
        <div>
          <Users size={28} />
          <h2>Ready to assess a patient?</h2>
          <p>Start a new cardiovascular disease risk prediction.</p>
        </div>

        <Link to="/prediction" className="primary-btn">
          Go to Prediction <ArrowRight size={18} />
        </Link>
      </section>

      <p className="dashboard-disclaimer">
        Academic project for educational purposes only. Predictions are not
        a substitute for professional medical diagnosis.
      </p>
    </div>
  )
}

export default Dashboard
