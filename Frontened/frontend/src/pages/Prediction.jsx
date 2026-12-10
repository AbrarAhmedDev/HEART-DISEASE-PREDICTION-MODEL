
import PatientForm from '../components/PatientForm'

export default function Prediction() {
  return (
    <div>
      <div className="page-heading">
        <h2>New Patient Assessment</h2>
        <p>
          Complete the health information below to generate an ANN prediction.
        </p>
      </div>

      <PatientForm />
    </div>
  )
}
