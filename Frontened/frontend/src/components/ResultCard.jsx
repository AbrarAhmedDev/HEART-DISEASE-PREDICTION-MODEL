
import { Activity, AlertTriangle, CheckCircle } from 'lucide-react'

export default function ResultCard({ result }) {
  if (!result) return null

  const prediction = Number(result.prediction)
  const probability = Number(result.probability)

  const isPositive = prediction === 1
  const percent = probability <= 1
    ? probability * 100
    : probability

  return (
    <section className={`result-card ${isPositive ? 'danger' : 'success'}`}>
      <div className="result-heading">
        <div className="result-icon">
          {isPositive
            ? <AlertTriangle size={26} />
            : <CheckCircle size={26} />
          }
        </div>

        <div>
          <span className="eyebrow">ANN MODEL RESULT</span>
          <h2>
            {isPositive
              ? 'Possible Cardiovascular Disease'
              : 'No Cardiovascular Disease Detected'}
          </h2>
        </div>
      </div>

      <div className="probability-section">
        <div className="probability-label">
          <span>Model probability</span>
          <strong>{percent.toFixed(2)}%</strong>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${Math.min(100, Math.max(0, percent))}%` }}
          />
        </div>
      </div>

      <div className="result-note">
        <Activity size={18} />
        <p>
          {isPositive
            ? 'The model identified a possible cardiovascular disease risk. Please consult a qualified healthcare professional.'
            : 'The model did not identify cardiovascular disease in this assessment. This does not rule out disease.'}
        </p>
      </div>

      <p className="disclaimer">
        This is an educational AI prediction, not a medical diagnosis.
      </p>
    </section>
  )
}
