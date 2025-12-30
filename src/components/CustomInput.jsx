import React from 'react'

function CustomInput({label, type, name, value, onChange}) {
  return (
    <div className='col-12 mb-3'>
        <label className='form-label'>{label}</label>
        <input name={name} value={value} onChange={onChange} type={type} className='form-control' />
    </div>
  )
}

export default CustomInput