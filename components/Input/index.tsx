import { Fragment, FC } from 'react';
import { Input } from 'antd';

const { Search } = Input;

const InputComponent: FC<{
  field?: any;
  form?: any;
  wrapperClass?: string;
  isSearchInput?: boolean;
  errorMessage?: string;
  successMessage?: string;
  props?: any;
  onSearch?: any;
}> = ({
  field,
  form: { touched, errors },
  wrapperClass = '',
  isSearchInput = false,
  errorMessage = '',
  successMessage,
  ...props
}) => {
  return (
    <div className="input">
      <div className={wrapperClass}>
        {!isSearchInput ? <Input {...field} {...props} /> : <Search {...field} {...props} />}
      </div>
      {errors[field.name] && touched[field.name] && <span className="required">{errors[field.name]}</span>}
      {<div className="success">{successMessage}</div>}
    </div>
  );
};

export default InputComponent;
