
import React, { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CFormInput,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CBadge,
} from '@coreui/react'

import { pharmacyModules } from './pharmacyConfig'

const CrudList = () => {



  const { module } = useParams()
  const navigate = useNavigate()

  const config = pharmacyModules[module]
  const [search, setSearch] = useState('')
  const [records, setRecords] = useState(config?.data || [])

  const filteredRecords = useMemo(() => {
    return records.filter((record) =>
      Object.values(record).some((value) =>
        String(value).toLowerCase().includes(search.toLowerCase()),
      ),
    )
  }, [records, search])

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      setRecords((previous) =>
        previous.filter((record) => record.id !== id),
      )
    }
  }

  if (!config) {
    return <h4>Module not found</h4>
  }

  const columns = config.fields.map((field) => field.name)

  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader className="d-flex justify-content-between align-items-center">
            <strong>{config.title}</strong>

            <CButton
              color="primary"
              onClick={() => navigate(`/pharmacy/${module}/add`)}
            >
              + Add {config.singular}
            </CButton>
          </CCardHeader>

          <CCardBody>
            <CRow className="mb-3">
              <CCol md={4}>
                <CFormInput
                  placeholder={`Search ${config.title}...`}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </CCol>
            </CRow>

            <CTable responsive hover striped>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>#</CTableHeaderCell>

                  {columns.map((column) => (
                    <CTableHeaderCell key={column}>
                      {config.fields.find((f) => f.name === column)?.label}
                    </CTableHeaderCell>
                  ))}

                  <CTableHeaderCell>Status</CTableHeaderCell>
                  <CTableHeaderCell>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>

              <CTableBody>
                {filteredRecords.map((record, index) => (
                  <CTableRow key={record.id}>
                    <CTableDataCell>{index + 1}</CTableDataCell>

                    {columns.map((column) => (
                      <CTableDataCell key={column}>
                        {record[column] ?? '-'}
                      </CTableDataCell>
                    ))}

                    <CTableDataCell>
                      <CBadge color="success">
                        {record.status || 'Active'}
                      </CBadge>
                    </CTableDataCell>

                    <CTableDataCell>
                      <div className="d-flex gap-2">
                        <CButton
                          size="sm"
                          color="info"
                          variant="outline"
                          onClick={() =>
                            navigate(`/pharmacy/${module}/edit/${record.id}`)
                          }
                        >
                          Edit
                        </CButton>

                        <CButton
                          size="sm"
                          color="danger"
                          variant="outline"
                          onClick={() => handleDelete(record.id)}
                        >
                          Delete
                        </CButton>
                      </div>
                    </CTableDataCell>
                  </CTableRow>
                ))}

                {filteredRecords.length === 0 && (
                  <CTableRow>
                    <CTableDataCell
                      colSpan={columns.length + 3}
                      className="text-center"
                    >
                      No records found
                    </CTableDataCell>
                  </CTableRow>
                )}
              </CTableBody>
            </CTable>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default CrudList
