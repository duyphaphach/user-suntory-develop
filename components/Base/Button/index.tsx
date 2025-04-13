import styled from 'styled-components';
import { Button } from 'antd';
import cx from 'classnames';
import { debounceSubmit } from 'utils';

const StyledNfityButton = styled(Button)<any>`
  color: ${({ color }: any) => color || ''};
  background: ${({ background, buttontype }: any) =>
    background && buttontype === 'primary' ? background : 'transparent'};
  border: 2px solid
    ${({ background, color, buttontype, border_color }: any) =>
      background && color && buttontype === 'primary' ? background : border_color || 'var(--color_line-stroke)'};
  min-width: ${(props: any) => props['min-width'] || '96px'};
  height: auto;
  min-height: ${(props: any) => props['min-height'] + ' !important' || ''};
  width: fit-content;
  font-weight: ${({ fontWeight }: any) => (fontWeight ? fontWeight : '500')};
  font-size: ${({ fontSize }: any) => (fontSize ? `${fontSize}px` : '14px')};
  line-height: ${(props: any) => `${props['line-height'] || 21}px`};
  text-align: center;
  letter-spacing: 0.4px;

  &:hover,
  &:active,
  &:focus {
    background: ${({ background, buttontype }: any) =>
      background && buttontype === 'primary' ? background : 'transparent'};
    color: ${({ color }: any) => color || ''};
    border-color: ${({ background, color, buttontype, border_color }: any) =>
      background && color && buttontype === 'primary' ? background : border_color || 'var(--color_line-stroke)'};
    opacity: 0.8;
  }

  &[disabled],
  &[disabled]:hover,
  &[disabled]:active,
  &[disabled]:focus {
    color: var(--color_disable_text);
    background-color: var(--color_btn_disable);
    border-color: var(--color_disable);
  }
`;

type StyleProps = {
  text?: any;
  type?: string;
  background?: string;
  color?: string;
  buttonType?: 'primary' | 'secondary';
  fontSize?: any;
  fontWeight?: string;
  lineHeight?: number;
  minWidth?: string | number;
  minHeight?: string | number;
  borderColor?: string;
};
interface NfityButtonProps {
  data: StyleProps;
  handleOnClick?: any;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  href?: string;
  target?: '_blank' | '_self' | '_parent' | '_top' | 'framename';
  loading?: boolean;
}

const NfityButtonComponent: React.FC<NfityButtonProps> = ({
  data,
  handleOnClick = () => {},
  type = 'button',
  children,
  className,
  ...props
}) => {
  const onClick = debounceSubmit(() => handleOnClick(data.type));

  return (
    <StyledNfityButton
      buttontype={data.buttonType}
      color={data.color}
      background={data.background}
      fontSize={data.fontSize}
      fontWeight={data.fontWeight}
      line-height={data.lineHeight}
      min-width={data.minWidth}
      min-height={data.minHeight}
      border_color={data.borderColor}
      onClick={onClick}
      htmlType={type}
      className={cx('theme-btn', className)}
      {...props}
    >
      {children}
    </StyledNfityButton>
  );
};

export default NfityButtonComponent;
