type ButtonType = {
  background?: string;
  color?: string;
  buttonType?: 'secondary' | 'primary' | undefined;
  fontSize?: number;
  minWidth?: string;
  minHeight?: string;
  fontWeight?: string;
};

export const defaultButton: ButtonType = {
  background: 'var(--color_button_main_bg)',
  color: 'var(--color_button_main_text)',
  buttonType: 'primary',
};

export const darkButton: ButtonType = {
  background: '#23262F',
  color: '#ffffff',
  buttonType: 'primary',
};

export const buttonResell: ButtonType = {
  color: 'var(--color_button_main_text)',
  buttonType: 'primary',
  fontSize: 15,
  minWidth: '112px',
  minHeight: '36px',
};

export const buttonBuyResell: ButtonType = {
  background: 'var(--color_button_main_bg)',
  color: 'var(--color_button_main_text)',
  buttonType: 'primary',
  fontSize: 12,
  minWidth: '68px',
  minHeight: '32px',
};

export const buttonDisabledSmall: ButtonType = {
  background: 'var(--color_btn_disable) !important',
  color: 'var(--color_btn_text_disable) !important',
  buttonType: 'primary',
  fontSize: 12,
  minWidth: '68px',
  minHeight: '32px',
};

export const buttonSecondary: ButtonType = {
  background: 'var(--color_button_line_stroke)',
  color: 'var(--color_button_line_text)',
  buttonType: 'secondary',
  fontSize: 16,
};
