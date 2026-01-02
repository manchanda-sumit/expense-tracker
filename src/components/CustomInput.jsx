import React from 'react'
import Register from '../app/auth/Register'

function CustomInput({label, type, name, register, error}) {
  return (
    <div className='col-12 mb-3'>
        <label className='form-label'>{label}</label>
        <input name={name} type={type}  {...register(name)} className='form-control' />
        {
            error && <p className='text-danger'>{error.message}</p>
        }
    </div>
  )
}

export default CustomInput