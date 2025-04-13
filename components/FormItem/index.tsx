/* eslint-disable @typescript-eslint/no-unused-vars */
import { memo, FC, Fragment, useEffect, useState, forwardRef } from 'react';
import { Field, ErrorMessage, FieldInputProps, FieldConfig, FormikProps } from 'formik';
import { Input, Select, Checkbox, Switch, Radio, Space, Tooltip, DatePicker, Image } from 'antd';
import cx from 'classnames';
import { useTranslation } from 'react-i18next';
import { i18n } from 'next-i18next';
import copy from 'copy-to-clipboard';
import SearchIcon from 'public/svg/search.svg';

import { MAX_LENGTH_INPUT, DATE_FORMAT_LIST, MAX_LENGTH_SEARCH_INPUT } from 'common//constant';
import NumberFormat from 'components/NumberFormat';
import InfinityScrollSelect from 'components/InfinityScrollSelect';
import { passwordStrength } from 'utils';
import UploadComponent from '../Upload';

import NoDataIconComponent from 'public/svg/no-data';
import DownIcon from 'public/svg/icon_down_select';
import Copied from 'public/svg/copied';
import CopyAddress from 'public/svg/copy_address';
import HelpIcon from 'public/svg/help_icon';
import EyeInvisibleIcon from 'public/svg/eye_invisible.svg';
import EyeIcon from 'public/svg/eye.svg';

const { Password, Search, TextArea } = Input;
const { Option } = Select;

const levelPassword = [
  { level: 0, text: 'common.low' },
  { level: 1, text: 'common.low' },
  { level: 2, text: 'common.medium' },
  { level: 3, text: 'common.high' },
  { level: 4, text: 'common.high' },
];

export const TYPE_INPUT = {
  TEXT: 'TEXT',
  PASSWORD: 'PASSWORD',
  SELECT: 'SELECT',
  CHECKBOX: 'CHECKBOX',
  NUMBER: 'NUMBER',
  SEARCH: 'SEARCH',
  SELECT_INFINITY_SCROLL: 'SELECT_INFINITY_SCROLL',
  SWITCH: 'SWITCH',
  OTHER: 'OTHER',
  UPLOAD: 'UPLOAD',
  COPY: 'COPY',
  TEXTAREA: 'TEXTAREA',
  RADIO: 'RADIO',
  DATE_PICKER: 'DATE_PICKER',
  CHECKBOX_GROUP: 'CHECKBOX_GROUP',
  RADIO_GROUP: 'RADIO_GROUP',
};

export const TextInput: FC<{
  field: FieldInputProps<any>;
  form: FormikProps<any>;
  props: any;
  innerRef?: any;
}> = ({ field, form, innerRef, ...props }) => {
  return <Input ref={innerRef} maxLength={MAX_LENGTH_INPUT} {...field} {...props} />;
};

export const TextareaComponent: FC<{
  field: FieldInputProps<any>;
  form: FormikProps<any>;
  showMaxLength: boolean;
  maxLength?: number;
  props: any;
}> = ({ field, form, showMaxLength, maxLength, ...props }) => {
  const currentLength = field?.value?.length || 0;
  const maxLengthTextarea = maxLength || MAX_LENGTH_INPUT;
  return (
    <div className="text-area">
      <TextArea rows={5} maxLength={maxLengthTextarea} {...field} {...props} />
      {showMaxLength ? (
        <div className="current-length">
          {currentLength}/{maxLengthTextarea}
        </div>
      ) : null}
    </div>
  );
};

export const NumberInput: FC<{
  field: FieldInputProps<any>;
  props: any;
  form: FormikProps<any>;
  unit: string;
  thousandSeparator?: boolean;
  onChange?: any;
  onValueChange?: any;
  innerRef?: any;
}> = ({ field, form, unit, thousandSeparator, onChange, onValueChange, innerRef, ...props }) => {
  const handleChange = (e: React.ChangeEvent<any>) => {
    if (thousandSeparator) {
      return;
    } else {
      field.onChange(e);
    }
  };

  const handleValueChange = (values: any) => {
    if (thousandSeparator) {
      form.setFieldValue(field.name, values?.value);
    }
  };

  return (
    <Fragment>
      <NumberFormat
        allowNegative={false}
        customInput={Input}
        thousandSeparator={thousandSeparator}
        onValueChange={onValueChange ?? handleValueChange}
        {...field}
        {...props}
        onChange={onChange ?? handleChange}
        ref={innerRef}
      />
      {unit && <span className="unit">{unit}</span>}
    </Fragment>
  );
};

export const SearchInput: FC<{
  field: FieldInputProps<any>;
  form: FormikProps<any>;
  enterButton: any;
  innerRef: any;
  props: any;
}> = ({ field, form, enterButton, innerRef, ...props }) => {
  return (
    <Search ref={innerRef} enterButton={enterButton ? enterButton : i18n?.t('common.search')} {...field} {...props} />
  );
};

export const DatePickerInput: FC<{
  field: FieldInputProps<any>;
  form: FormikProps<any>;
  props: any;
  disabledDate?: any;
}> = ({ field, form, disabledDate, ...props }) => {
  return (
    <DatePicker
      disabledDate={disabledDate}
      format={DATE_FORMAT_LIST}
      inputReadOnly={true}
      value={field.value}
      {...props}
    />
  );
};

export const PasswordInput: FC<{
  field: FieldInputProps<any>;
  props: any;
  showLevelPassword?: boolean;
  label?: any;
  labelClassName?: string;
  form: FormikProps<any>;
}> = ({ field, showLevelPassword, label, labelClassName, form, ...props }) => {
  const fieldVal = field.value;
  const addClassLevel =
    passwordStrength(fieldVal) < 2
      ? 'input__label--low'
      : passwordStrength(fieldVal) < 3
      ? 'input__label--medium'
      : passwordStrength(fieldVal) < 5
      ? 'input__label--high'
      : '';
  const { t } = useTranslation('common');
  return (
    <>
      {label && (
        <div className={cx('form-item__label', labelClassName)}>
          {label}
          {!!fieldVal && !!showLevelPassword && (
            <div className="input__label--level">
              {levelPassword.map((item) => (
                <span
                  className={`input__label--level-item ${item.level <= passwordStrength(fieldVal) && addClassLevel}`}
                  key={item.level}
                />
              ))}
              <span className={`input__label--level-title ${addClassLevel}`}>
                {t(levelPassword.filter((item) => item.level === passwordStrength(fieldVal))[0]?.text)}
              </span>
            </div>
          )}
        </div>
      )}
      <Password
        iconRender={(visible) => (!visible ? <img src={EyeInvisibleIcon} /> : <img src={EyeIcon} />)}
        {...field}
        {...props}
      />
    </>
  );
};

const ALL_OPTIONS = 'all-options';

export const SelectInput: FC<{
  field: FieldInputProps<any>;
  props: FieldConfig;
  form: FormikProps<any>;
  options: {
    value: any;
    name: any;
  }[];
  prefix?: any;
  className?: string;
  onChange?: any;
  mode?: any;
  values?: any;
  optionsType?: any;
  enableAllOption?: any;
  hasAllOption: boolean;
  optionRender?: any;
  getPopupContainer?: any;
  innerRef?: any;
}> = ({
  field,
  form,
  options,
  prefix,
  className,
  onChange,
  optionsType,
  enableAllOption,
  hasAllOption,
  optionRender: optionRenderProps,
  getPopupContainer,
  innerRef,
  ...props
}) => {
  const [indeterminate, setIndeterminate] = useState(true);
  const [checkAll, setCheckAll] = useState(false);
  const [currentValue, setCurrentValue] = useState([]);
  const { value } = field;

  useEffect(() => {
    setIndeterminate(!!value && !!value.length && value.length < options.length);
    setCheckAll(!!value && !!value.length && value.length === options.length);
    setCurrentValue(value);
  }, [value]);

  const tagRender = (props: any) => {
    const { label, value } = props;
    const isLastValue = value === currentValue[currentValue.length - 1];
    return isLastValue ? (
      <div className="search-form__select-item--multiple">{label} &nbsp;</div>
    ) : (
      <div className="search-form__select-item--multiple">{label}, &nbsp;</div>
    );
  };

  const onCheckAllOptions = (event: any) => {
    const { checked } = event.target;
    let values = [];
    if (checked) {
      values = options.map((option) => option.value);
    } else {
      values = [];
    }
    setIndeterminate(false);
    setCheckAll(checked);
    onChangeSelect(values);
  };

  const optionsSelectAllRender = () => {
    switch (optionsType) {
      case TYPE_INPUT.CHECKBOX: {
        return (
          <div className="search-form__all-options">
            <Checkbox onChange={onCheckAllOptions} id={ALL_OPTIONS} indeterminate={indeterminate} checked={checkAll}>
              {i18n?.t('common.all')}
            </Checkbox>
          </div>
        );
      }
      default: {
        return null;
      }
    }
  };

  const optionsRender = (item: any) => {
    if (optionRenderProps) {
      return optionRenderProps(item);
    }
    switch (optionsType) {
      case TYPE_INPUT.CHECKBOX: {
        return (
          <Checkbox id={item.value} checked={value && value.indexOf(item.value) >= 0}>
            <div onClick={onPreventMouseDown}>{item.name}</div>
          </Checkbox>
        );
      }
      default: {
        return item.name;
      }
    }
  };

  const onPreventMouseDown = (event: any) => {
    event.stopPropagation();
  };

  const onChangeSelect = (val: any) => {
    setCurrentValue(val);
    if (onChange) {
      onChange({ form, field, val });
    } else {
      form.setFieldValue(field.name, val);
    }
  };

  return (
    <div className={className}>
      {prefix}
      <Select
        {...field}
        suffixIcon={<DownIcon />}
        ref={innerRef}
        {...props}
        getPopupContainer={(trigger: any) => trigger.parentElement}
        onChange={onChangeSelect}
        tagRender={tagRender}
        notFoundContent={
          <div className="ant-empty-text">
            <NoDataIconComponent className="image-no-data" />
            <p>{i18n?.t('common.noData')}</p>
          </div>
        }
        dropdownRender={(menu) => {
          return (
            <Fragment>
              {enableAllOption && options.length > 1 && optionsSelectAllRender()}
              {menu}
            </Fragment>
          );
        }}
      >
        {hasAllOption ? (
          <Option value="" key="" label="">
            {'All'}
          </Option>
        ) : null}
        {options.map((item) => (
          <Option value={item.value} key={item.value} label={item.name}>
            {optionsRender(item)}
          </Option>
        ))}
      </Select>
    </div>
  );
};

export const CheckboxInput: FC<{
  field: FieldInputProps<any>;
  props: any;
  form: FormikProps<any>;
  content: any;
}> = ({ field, content, form, ...props }) => (
  <Checkbox {...field} {...props} checked={field.value}>
    {content}
  </Checkbox>
);

export const SwitchInput: FC<{
  field: FieldInputProps<any>;
  props: any;
  form: FormikProps<any>;
}> = ({ field, form, ...props }) => {
  const onChange = (checked: boolean) => {
    form.setFieldValue(field.name, checked);
  };
  return <Switch {...field} {...props} checked={!!field.value} onChange={onChange} />;
};

export const CopyInput: FC<{
  field: FieldInputProps<any>;
  form: FormikProps<any>;
  props: any;
}> = ({ field, form, ...props }) => {
  const [justCopy, setJustCopy] = useState(false);

  const onCopyAddress = () => {
    copy(field.value);
    setJustCopy(true);
    setTimeout(() => {
      setJustCopy(false);
    }, 3000);
  };
  return (
    <Input
      readOnly
      maxLength={MAX_LENGTH_INPUT}
      {...field}
      {...props}
      suffix={
        !justCopy ? (
          <div className="copy" onClick={onCopyAddress}>
            <CopyAddress width={16} height={18} />
          </div>
        ) : (
          <Copied width={16} height={18} />
        )
      }
    />
  );
};

export const RadioInput: FC<{
  field: FieldInputProps<any>;
  props: any;
  form: FormikProps<any>;
  options: {
    value: any;
    name: any;
  }[];
  defaultValue: any;
}> = ({ field, form, options, defaultValue, ...props }) => {
  return (
    <Radio.Group {...field} {...props} defaultValue={defaultValue}>
      <Space direction="vertical">
        {(options || []).map((item: any) => (
          <Radio key={item.value} value={item.value}>
            {item.name}
          </Radio>
        ))}
      </Space>
    </Radio.Group>
  );

  //  <Switch {...field} {...props} checked={!!field.value} onChange={onChange} />;
};

export const CheckboxGroupInput: FC<any> = ({
  field,
  form,
  options,
  defaultValue,
  innerRef,
  showSearch,
  searchPlaceholder,
  customLabel,
  ...props
}) => {
  const [searchValue, setSearchValue] = useState('');
  const { t } = useTranslation('common');
  const onChange = (checkedValue: any) => {
    form.setFieldValue(field.name, checkedValue);
  };
  const optionsRender = (options || [])
    .filter((item: any) => item.name?.toLowerCase().includes(searchValue.trim().toLowerCase()))
    .map((item: any) => ({
      ...item,
      label: customLabel ? customLabel(item) : item.label || item.name,
    }));
  return (
    <>
      {showSearch && (
        <Search
          onChange={(e) => setSearchValue(e.target.value?.trim())}
          placeholder={searchPlaceholder || t('common.search')}
          enterButton={<Image preview={false} src={SearchIcon} alt="Search" />}
          value={searchValue}
          maxLength={MAX_LENGTH_SEARCH_INPUT}
          className="checkbox-group-search"
        />
      )}
      <Checkbox.Group {...field} {...props} options={optionsRender} onChange={onChange} />
    </>
  );
};

export const RadioGroupInput: FC<any> = ({
  field,
  form,
  options,
  defaultValue,
  innerRef,
  showSearch,
  searchPlaceholder,
  customLabel,
  ...props
}) => {
  const [searchValue, setSearchValue] = useState('');
  const { t } = useTranslation('common');
  const onChange = (e: any) => {
    form.setFieldValue(field.name, e.target.value);
  };
  const optionsRender = (options || [])
    .filter((item: any) => item.name?.toLowerCase().includes(searchValue.trim().toLowerCase()))
    .map((item: any) => ({
      ...item,
      label: customLabel ? customLabel(item) : item.label || item.name,
    }));
  return (
    <>
      {showSearch && (
        <Search
          onChange={(e) => setSearchValue(e.target.value?.trim())}
          placeholder={searchPlaceholder || t('common.search')}
          enterButton={<Image preview={false} src={SearchIcon} alt="Search" />}
          value={searchValue}
          maxLength={MAX_LENGTH_SEARCH_INPUT}
          className="checkbox-group-search"
        />
      )}
      <Radio.Group {...field} {...props} options={optionsRender} onChange={onChange} />
    </>
  );
};

type FormItemType = {
  component?: any;
  type?: string;
  name: string;
  typeInput?: string | null;
  prefix?: any;
  placeholder?: any;
  options?: {
    value: any;
    name: any;
  }[];
  dropdownClassName?: string;
  className?: string;
  content?: any;
  label?: any;
  showLevelPassword?: boolean;
  maxLength?: number;
  onChange?: any;
  showSearch?: boolean;
  filterOption?: any;
  dropdownMatchSelectWidth?: any;
  labelClassName?: string;
  containerClassName?: string;
  errorClassName?: string;
  decimalScale?: number;
  autoFocus?: boolean;
  required?: boolean;
  children?: any;
  inputProps?: any;
  mode?: any;
  showArrow?: any;
  maxTagCount?: any;
  maxTagTextLength?: any;
  onSearch?: any;
  tagRender?: any;
  optionLabelProp?: any;
  values?: any;
  optionsType?: any;
  enableAllOption?: any;
  errorField?: string;
  description?: any;
  fetchData?: any;
  renderOption?: any;
  limit?: string | number;
  defaultItem?: any;
  keepDataWhenSearch?: any;
  listHeight?: number;
  onBlur?: any;
  isAllowed?: any;
  hasAllOption?: any;
  thousandSeparator?: boolean;
  onValueChange?: any;
  unit?: string;
  id?: string;
  toolbar?: any;
  showWordCount?: boolean;
  notShowErrorMsg?: boolean;
  listCategory?: any;
  checkedChildren?: any;
  unCheckedChildren?: any;
  maxSize?: any;
  maxSizeMB?: any;
  previewImgClassName?: any;
  listFileTypeSupport?: any;
  disabled?: boolean;
  optionRender?: any;
  toolbarContainer?: any;
  setLoading?: any;
  showMaxLength?: boolean;
  helpText?: any;
  suffix?: any;
  disabledDate?: any;
  value?: any;
  enterButton?: any;
  getPopupContainer?: any;
  format?: any;
  allowClear?: boolean;
  suffixIcon?: any;
  min?: any;
  max?: any;
  virtual?: boolean;
  autoFocusRef?: any;
  searchValue?: string;
  onSelect?: any;
  onClear?: any;
  learnMoreLink?: string;
  customLabel?: any;
};

const FormItem = ({
  component,
  placeholder,
  type,
  name,
  typeInput = TYPE_INPUT.TEXT,
  prefix,
  options,
  dropdownClassName,
  className,
  content,
  label,
  labelClassName,
  containerClassName,
  errorClassName,
  required,
  children,
  errorField,
  description,
  notShowErrorMsg,
  helpText,
  getPopupContainer,
  autoFocusRef,
  learnMoreLink,
  ...props
}: FormItemType) => {
  const { t } = useTranslation('common');
  let componentRender: any = component || TextInput;
  switch (typeInput) {
    case TYPE_INPUT.TEXT:
      componentRender = TextInput;
      break;
    case TYPE_INPUT.PASSWORD:
      componentRender = PasswordInput;
      break;
    case TYPE_INPUT.SELECT:
      componentRender = SelectInput;
      break;
    case TYPE_INPUT.CHECKBOX:
      componentRender = CheckboxInput;
      break;
    case TYPE_INPUT.NUMBER:
      componentRender = NumberInput;
      break;
    case TYPE_INPUT.SEARCH:
      componentRender = SearchInput;
      break;
    case TYPE_INPUT.SELECT_INFINITY_SCROLL:
      componentRender = InfinityScrollSelect;
      break;
    case TYPE_INPUT.SWITCH:
      componentRender = SwitchInput;
      break;
    case TYPE_INPUT.UPLOAD:
      componentRender = UploadComponent;
      break;
    case TYPE_INPUT.COPY:
      componentRender = CopyInput;
      break;
    case TYPE_INPUT.TEXTAREA:
      componentRender = TextareaComponent;
      break;
    case TYPE_INPUT.RADIO:
      componentRender = RadioInput;
      break;
    case TYPE_INPUT.DATE_PICKER:
      componentRender = DatePickerInput;
      break;
    case TYPE_INPUT.CHECKBOX_GROUP:
      componentRender = CheckboxGroupInput;
      break;
    case TYPE_INPUT.RADIO_GROUP:
      componentRender = RadioGroupInput;
      break;
  }
  const propsField: any = {
    prefix,
    placeholder,
    options,
    className,
    content,
    ...props,
  };
  if (typeInput === TYPE_INPUT.SELECT || typeInput === TYPE_INPUT.SELECT_INFINITY_SCROLL) {
    propsField.dropdownClassName = dropdownClassName;
    propsField.getPopupContainer = getPopupContainer;
  }
  if (typeInput === TYPE_INPUT.PASSWORD) {
    propsField.labelClassName = labelClassName;
  }

  return (
    <div className={cx(containerClassName, 'form-item')}>
      {label && typeInput !== TYPE_INPUT.PASSWORD && (
        <div className={cx(labelClassName, 'form-item__label')}>
          <div>
            {label} {required ? '*' : ''}
            {helpText && (
              <Tooltip trigger="click" title={helpText} overlayClassName="tooltip-detail">
                <span className="form-item__label__help-icon">
                  <HelpIcon />
                </span>
              </Tooltip>
            )}
          </div>
        </div>
      )}
      {description && (
        <div className={cx(labelClassName, 'form-item__description')}>
          {description}
          {learnMoreLink ? (
            <a href={learnMoreLink} target="_blank" rel="noreferrer" className="form-item__description__link">
              &nbsp;{t('common.discover')}
            </a>
          ) : (
            ''
          )}
        </div>
      )}
      <Field
        type={type}
        name={name}
        placeholder={placeholder}
        label={label}
        component={componentRender}
        innerRef={(input: any) => {
          if (autoFocusRef) {
            autoFocusRef.current = input;
          }
        }}
        {...propsField}
      />
      {!notShowErrorMsg && (
        <ErrorMessage name={errorField || name} component="div" className={cx('error-text', errorClassName)} />
      )}
      {children}
    </div>
  );
};

export default memo(FormItem);
