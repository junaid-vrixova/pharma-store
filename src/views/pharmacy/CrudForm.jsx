
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CFormLabel,
  CFormSelect,
  CRow,
  CFormTextarea,
} from '@coreui/react'

import { pharmacyModules } from './pharmacyConfig'

const CrudForm = () => {
  const { module, id } = useParams()
  const navigate = useNavigate()

  const config = pharmacyModules[module]

  const storageKey = `pharmacy_${module}`

  const [formData, setFormData] = useState({})

  useEffect(() => {
    if (!config) return

    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null')
    const records = saved || config.data

    if (id) {
      const record = records.find((item) => String(item.id) === id)
      setFormData(record || {})
    } else {
      setFormData({})
    }
  }, [module, id])

  if (!config) {
    return <h4>Module not found</h4>
  }

  const handleChange = (name, value) => {
    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null')
    const records = saved || config.data

    let updatedRecords

    if (id) {
      updatedRecords = records.map((record) =>
        String(record.id) === id
          ? { ...record, ...formData }
          : record,
      )
    } else {
      updatedRecords = [
        ...records,
        {
          ...formData,
          id: Date.now(),
          status: 'Active',
        },
      ]
    }

    localStorage.setItem(storageKey, JSON.stringify(updatedRecords))

    alert(`${config.singular} saved successfully!`)

    navigate(`/pharmacy/${module}`)
  }

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>
              {id ? 'Edit' : 'Add'} {config.singular}
            </strong>
          </CCardHeader>

          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              <CRow>
                {config.fields.map((field) => (
                  <CCol md={6} key={field.name} className="mb-3">
                    <CFormLabel>
                      {field.label}
                      {field.required && (
                        <span className="text-danger"> *</span>
                      )}
                    </CFormLabel>

                    {field.type === 'textarea' ? (
                      <CFormTextarea
                        rows={3}
                        value={formData[field.name] || ''}
                        onChange={(e) =>
                          handleChange(field.name, e.target.value)
                        }
                        required={field.required}
                      />
                    ) : field.type === 'select' ? (
                      <CFormSelect
                        value={formData[field.name] || ''}
                        onChange={(e) =>
                          handleChange(field.name, e.target.value)
                        }
                        required={field.required}
                      >
                        <option value="">Select {field.label}</option>

                        {field.options?.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </CFormSelect>
                    ) : (
                      <CFormInput
                        type={field.type || 'text'}
                        value={formData[field.name] ?? ''}
                        onChange={(e) =>
                          handleChange(field.name, e.target.value)
                        }
                        required={field.required}
                      />
                    )}
                  </CCol>
                ))}
              </CRow>

              <div className="d-flex gap-2 mt-3">
                <CButton type="submit" color="primary">
                  Save {config.singular}
                </CButton>

                <CButton
                  type="button"
                  color="secondary"
                  variant="outline"
                  onClick={() => navigate(`/pharmacy/${module}`)}
                >
                  Cancel
                </CButton>
              </div>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default CrudForm
