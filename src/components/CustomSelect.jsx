export const CustomSelect = ({label, error, register, name, placeholder, options}) => {
    return(
        <div className="col-12 mb-3">
            <label className="form-label">{label}</label>
            <select {...register(name)} name={name} className="form-select">
                <option value={""}>{placeholder}</option>
                {
                    options && options.map(option => (
                        <option key={option.value} value={option.value}>{option.label}</option>
                    ))
                }
            </select>
            {
                error && <p className="text-danger">{error.message}</p>
            }
        </div>
    )
}