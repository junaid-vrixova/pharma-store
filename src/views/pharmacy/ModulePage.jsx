
import React from 'react'
import { useLocation } from 'react-router-dom'

import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
} from '@coreui/react'



const ModulePage = () => {


  return (
    <CRow>
      <CCol xs={12}>
        <CCard className="mb-4">
          <CCardHeader>
            <strong>Pharmacy Management</strong>
          </CCardHeader>

          <CCardBody>
            <h4>Pharmacy Management</h4>

            <p className="text-body-secondary">
              Welcome to Pharmacy Management module.
            </p>

            <div className="border rounded p-4 text-center">
              <h5>Module UI Under Development</h5>
              <p className="mb-0">
                This module will be developed according
                to Pharmacy Management Software requirements.
              </p>
            </div>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}

export default ModulePage
