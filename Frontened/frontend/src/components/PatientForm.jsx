
import { useState } from 'react'
import { predictDisease } from '../services/api'
import { Activity, LoaderCircle, RotateCcw } from 'lucide-react'
import ResultCard from './ResultCard'

const initialValues = {
  age: '',
  gender: '1',
  height: '',
  weight: '',
  ap_hi: '',
  ap_lo: '',
  cholesterol: '1',
  gluc: '1',
  smoke: '0',
  alco: '0',
  active: '1',
}

const fields = [
  { name: 'age', label: 'Age', type: 'number', placeholder: 'e.g. 45', min: 1, max: 120, unit: 'years' },
  { name: 'height', label: 'Height', type: 'number', placeholder: 'e.g. 170', min: 50, max: 250, unit: 'cm' },
  { name: 'weight', label: 'Weight', type: 'number', placeholder: 'e.g. 75', min: 10, max: 500, unit: 'kg' },
  { name: 'ap_hi', label: 'Systolic Blood Pressure', type: 'number', placeholder: 'e.g. 120', min: 50, max: 300, unit: 'mmHg' },
  { name: 'ap_lo', label: 'Diastolic Blood Pressure', type: 'number', placeholder: 'e.g. 80', min: 30, max: 200, unit: 'mmHg' },
]

function SelectField({ label, name, value, onChange, options }) {
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <select id={name} name={name} value={value} onChange={onChange}>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default function PatientForm() {
  const [values, setValues] = useState(initialValues)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setResult(null)

    const systolic = Number(values.ap_hi)
    const diastolic = Number(values.ap_lo)

    if (systolic <= diastolic) {
      setError('Systolic pressure should be greater than diastolic pressure.')
      return
    }

    const data = {}

    Object.entries(values).forEach(([key, value]) => {
      data[key] = Number(value)
    })

    setLoading(true)

    try {
      const response = await predictDisease(data)

      if (response.prediction === undefined ||
          response.probability === undefined) {
        throw new Error('Unexpected response received from the backend.')
      }

      setResult(response)
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        err.message ||
        'Unable to connect to the prediction server.'
      )
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setValues(initialValues)
    setResult(null)
    setError('')
  }

  return (
    <div className="assessment-container">
      <div className="section-intro">
        <div>
          <h2>Patient Information</h2>
          <p>Enter the patient's health parameters for ANN analysis.</p>
        </div>

        <span className="required-label">* Required fields</span>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-section">
          <h3>01. Personal Information</h3>

          <div className="form-grid">
            {fields.slice(0, 3).map(field => (
              <div className="form-group" key={field.name}>
                <label htmlFor={field.name}>{field.label} *</label>
                <div className="input-with-unit">
                  <input
                    id={field.name}
                    name={field.name}
                    type="number"
                    placeholder={field.placeholder}
                    min={field.min}
                    max={field.max}
                    step="any"
                    value={values[field.name]}
                    onChange={handleChange}
                    required
                  />
                  <span>{field.unit}</span>
                </div>
              </div>
            ))}

            <SelectField
              label="Gender *"
              name="gender"
              value={values.gender}
              onChange={handleChange}
              options={[
                { value: '1', label: 'Female' },
                { value: '2', label: 'Male' },
              ]}
            />
          </div>
        </div>

        <div className="form-section">
          <h3>02. Blood Pressure</h3>

          <div className="form-grid">
            {fields.slice(3).map(field => (
              <div className="form-group" key={field.name}>
                <label htmlFor={field.name}>{field.label} *</label>
                <div className="input-with-unit">
                  <input
                    id={field.name}
                    name={field.name}
                    type="number"
                    placeholder={field.placeholder}
                    min={field.min}
                    max={field.max}
                    value={values[field.name]}
                    onChange={handleChange}
                    required
                  />
                  <span>{field.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-section">
          <h3>03. Health Indicators</h3>

          <div className="form-grid">
            <SelectField
              label="Cholesterol *"
              name="cholesterol"
              value={values.cholesterol}
              onChange={handleChange}
              options={[
                { value: '1', label: 'Normal' },
                { value: '2', label: 'Above Normal' },
                { value: '3', label: 'Well Above Normal' },
              ]}
            />

            <SelectField
              label="Glucose *"
              name="gluc"
              value={values.gluc}
              onChange={handleChange}
              options={[
                { value: '1', label: 'Normal' },
                { value: '2', label: 'Above Normal' },
                { value: '3', label: 'Well Above Normal' },
              ]}
            />
          </div>
        </div>

        <div className="form-section">
          <h3>04. Lifestyle Information</h3>

          <div className="form-grid">
            <SelectField
              label="Smoking"
              name="smoke"
              value={values.smoke}
              onChange={handleChange}
              options={[
                { value: '0', label: 'No' },
                { value: '1', label: 'Yes' },
              ]}
            />

            <SelectField
              label="Alcohol Consumption"
              name="alco"
              value={values.alco}
              onChange={handleChange}
              options={[
                { value: '0', label: 'No' },
                { value: '1', label: 'Yes' },
              ]}
            />

            <SelectField
              label="Physical Activity"
              name="active"
              value={values.active}
              onChange={handleChange}
              options={[
                { value: '1', label: 'Active' },
                { value: '0', label: 'Inactive' },
              ]}
            />
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="form-actions">
          <button type="button" className="secondary-button" onClick={resetForm}>
            <RotateCcw size={17} />
            Reset
          </button>

          <button type="submit" className="primary-button" disabled={loading}>
            {loading
              ? <><LoaderCircle className="spin" size={19} /> Analyzing...</>
              : <><Activity size={19} /> Generate Prediction</>
            }
          </button>
        </div>
      </form>

      {result && <ResultCard result={result} />}
    </div>
  )
}
